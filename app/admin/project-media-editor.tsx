'use client';

import { useState } from 'react';
import { safeMediaUrl } from '../../src/components/ProjectMedia';

export function ProjectMediaEditor({ featured, item, busy, upload, onChange }: {
  featured: boolean; item: Record<string, any>; busy: boolean;
  upload: (file?: File, alt?: string) => Promise<Record<string, any> | undefined>;
  onChange: (key: string, value: string) => void;
}) {
  const [mode, setMode] = useState<'image' | 'video'>('image');
  const imageKey = featured ? 'coverImage' : 'image';
  const videoKey = featured ? 'coverVideo' : 'video';
  const image = safeMediaUrl(item[imageKey]);
  const video = safeMediaUrl(item[videoKey]);
  return <div className="admin-project-media">
    <div><p className="label">Project media</p><p>Upload a screenshot or video, or enter a hosted HTTPS URL in the fields above.</p></div>
    <div className="admin-project-media-actions">
      <button type="button" aria-pressed={mode === 'image'} onClick={() => setMode('image')}>Screenshot</button>
      <button type="button" aria-pressed={mode === 'video'} onClick={() => setMode('video')}>Video</button>
      <label className="btn btn-secondary">{busy ? 'Uploading…' : 'Upload ' + mode}
        <input hidden type="file" disabled={busy} accept={mode === 'image' ? 'image/jpeg,image/png,image/webp' : 'video/mp4,video/webm'}
          onChange={async (event) => {
            const file = event.target.files?.[0]; event.target.value = '';
            if (!file) return;
            const asset = await upload(file, String(item.title ?? 'Project'));
            if (asset?.url) onChange(mode === 'image' ? imageKey : videoKey, asset.url);
          }} />
      </label>
    </div>
    {video ? <video src={video} poster={image} controls playsInline preload="metadata" /> : image ? <img src={image} alt="Current project screenshot" /> : null}
    {(image || video) && <div className="admin-project-media-actions">
      {image && <button type="button" onClick={() => onChange(imageKey, '')}>Remove screenshot</button>}
      {video && <button type="button" onClick={() => onChange(videoKey, '')}>Remove video</button>}
    </div>}
  </div>;
}
