import { createHash, createHmac, randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { siteContent } from '@/lib/schema';
import { getAdminSessionSecret, isAdminSessionValid } from '@/lib/adminAuth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const sha256 = (value: Buffer | string) => createHash('sha256').update(value).digest('hex');
const hmac = (key: Buffer | string, value: string) => createHmac('sha256', key).update(value).digest();

function safeFileName(value: string) {
  const clean = value.normalize('NFKD').replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(-90);
  return clean || 'portfolio-asset';
}

export async function POST(request: Request) {
  if (!isAdminSessionValid((await cookies()).get('portfolio-admin')?.value, getAdminSessionSecret())) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const endpointValue = process.env.SUPABASE_S3_ENDPOINT || process.env.AWS_ENDPOINT_URL_S3;
  const accessKey = process.env.SUPABASE_S3_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID;
  const secretKey = process.env.SUPABASE_S3_SECRET_ACCESS_KEY || process.env.AWS_SECRET_ACCESS_KEY;
  const bucket = process.env.SUPABASE_S3_BUCKET || process.env.S3_BUCKET || 'portfolio';
  const region = process.env.SUPABASE_S3_REGION || process.env.AWS_REGION || 'ap-northeast-1';
  if (!endpointValue || !accessKey || !secretKey) {
    return NextResponse.json({ error: 'Media storage is not configured. Add the S3 endpoint, access key, and secret key to the server environment.' }, { status: 503 });
  }

  try {
    const form = await request.formData();
    const file = form.get('file');
    const alt = String(form.get('alt') ?? '').trim().slice(0, 240);
    if (!(file instanceof File)) return NextResponse.json({ error: 'Choose a file to upload.' }, { status: 400 });
    if (!['image/jpeg', 'image/png', 'image/webp', 'application/pdf', 'video/mp4', 'video/webm'].includes(file.type)) return NextResponse.json({ error: 'Use a JPEG, PNG, WebP, PDF, MP4 or WebM file.' }, { status: 415 });
    const maxSize = (file.type.startsWith('video/') ? 4 : file.type === 'application/pdf' ? 20 : 8) * 1024 * 1024;
    if (file.size > maxSize) return NextResponse.json({ error: 'This file exceeds the upload limit. Use a hosted HTTPS URL for larger media.' }, { status: 413 });
    const bytes = Buffer.from(await file.arrayBuffer());
    const signature = bytes.subarray(0, 12);
    const validSignature = file.type === 'video/mp4' ? signature.subarray(4, 8).toString() === 'ftyp'
      : file.type === 'video/webm' ? signature.subarray(0, 4).toString('hex') === '1a45dfa3'
      : file.type === 'application/pdf' ? signature.subarray(0, 5).toString() === '%PDF-'
      : file.type === 'image/png' ? signature.subarray(0, 8).toString('hex') === '89504e470d0a1a0a'
      : file.type === 'image/jpeg' ? signature[0] === 0xff && signature[1] === 0xd8 && signature[2] === 0xff
        : signature.subarray(0, 4).toString() === 'RIFF' && signature.subarray(8, 12).toString() === 'WEBP';
    if (!validSignature) return NextResponse.json({ error: 'That file does not match its declared file type.' }, { status: 415 });

    const endpoint = new URL(endpointValue);
    const key = `${Date.now()}-${randomUUID().slice(0, 8)}-${safeFileName(file.name)}`;
    const objectPath = `${endpoint.pathname.replace(/\/$/, '')}/${bucket}/${key}`;
    const url = new URL(`${endpoint.origin}${objectPath}`);
    const now = new Date();
    const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
    const date = amzDate.slice(0, 8);
    const scope = `${date}/${region}/s3/aws4_request`;
    const payloadHash = sha256(bytes);
    const headers = `host:${url.host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}`;
    const signedHeaders = 'host;x-amz-content-sha256;x-amz-date';
    const canonicalRequest = `PUT\n${url.pathname}\n\n${headers}\n${signedHeaders}\n${payloadHash}`;
    const stringToSign = `AWS4-HMAC-SHA256\n${amzDate}\n${scope}\n${sha256(canonicalRequest)}`;
    const dateKey = hmac(`AWS4${secretKey}`, date);
    const regionKey = hmac(dateKey, region);
    const serviceKey = hmac(regionKey, 's3');
    const signingKey = hmac(serviceKey, 'aws4_request');
    const signatureHex = createHmac('sha256', signingKey).update(stringToSign).digest('hex');
    const authorization = `AWS4-HMAC-SHA256 Credential=${accessKey}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signatureHex}`;

    const stored = await fetch(url, { method: 'PUT', headers: {
      Authorization: authorization,
      'Content-Type': file.type,
      'x-amz-content-sha256': payloadHash,
      'x-amz-date': amzDate,
    }, body: new Uint8Array(bytes) });
    if (!stored.ok) return NextResponse.json({ error: `Storage upload failed (${stored.status}). Check the bucket and S3 credentials.` }, { status: 502 });

    const publicHost = endpoint.host.replace('.storage.supabase.co', '.supabase.co');
    const publicUrl = `https://${publicHost}/storage/v1/object/public/${bucket}/${key.split('/').map(encodeURIComponent).join('/')}`;
    const asset = { key, url: publicUrl, alt, type: file.type, size: file.size, uploadedAt: now.toISOString() };
    const [existing] = await db.select({ value: siteContent.value }).from(siteContent).where(eq(siteContent.key, 'mediaAssets')).limit(1);
    const assets = Array.isArray(existing?.value) ? existing.value : [];
    await db.insert(siteContent).values({ key: 'mediaAssets', value: [asset, ...assets] }).onConflictDoUpdate({ target: siteContent.key, set: { value: [asset, ...assets], updatedAt: now } });
    return NextResponse.json({ asset }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Could not upload the file. Confirm the storage endpoint and database connection.' }, { status: 500 });
  }
}
