import Image from 'next/image';

export function BrandMark() {
  return <Image src="/assets/zunoon-logo.webp" alt="" width={44} height={44} className="brand-mark" unoptimized priority />;
}
