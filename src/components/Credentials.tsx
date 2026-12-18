'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FiDownload, FiArrowUpRight, FiFileText, FiX } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';
import type { CredentialRecord } from '../types/portfolio';

const isPdf = (path: string) => /\.pdf(?:$|[?#])/i.test(path);

export function Credentials() {
  const { credentials = [] } = usePortfolioContent();
  const [category, setCategory] = useState('All documents');
  const [preview, setPreview] = useState<CredentialRecord | null>(null);
  const [showBack, setShowBack] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const categories = useMemo(() => ['All documents', ...new Set(credentials.filter((item) => item.status !== 'draft').map((item) => item.category))], [credentials]);
  const visibleItems = useMemo(() => credentials
    .filter((item) => item.status !== 'draft')
    .filter((item) => category === 'All documents' || item.category === category)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)), [credentials, category]);

  useEffect(() => {
    if (preview && !dialogRef.current?.open) dialogRef.current?.showModal();
    if (!preview && dialogRef.current?.open) dialogRef.current.close();
  }, [preview]);

  const openPreview = (item: CredentialRecord) => { setShowBack(false); setPreview(item); };
  const activeFile = preview ? (showBack && preview.backFile ? preview.backFile : preview.file) : '';
  const activeImage = preview ? (showBack && preview.backFile ? preview.backFile : (preview.previewImage || preview.file)) : '';

  return (
    <section id="credentials" className="section credentials-section">
      <div className="container">
        <div className="credentials-heading">
          <div>
            <p className="label">Verified milestones &amp; records</p>
            <h2 className="heading-lg">Credentials &amp; Documents</h2>
          </div>
          <p className="body-md">A considered archive of certificates, academic records, and professional documents.</p>
        </div>

        <div className="credential-filters" role="group" aria-label="Filter documents by category">
          {categories.map((item) => <button type="button" key={item} className={`credential-filter ${category === item ? 'active' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}
        </div>

        <div className="credential-grid">
          {visibleItems.map((item) => {
            const imagePath = item.previewImage || (!isPdf(item.file) ? item.file : '');
            return <article className="credential-card" key={item.id}>
              <button type="button" className="credential-preview" onClick={() => openPreview(item)} aria-label={`Preview ${item.title}`}>
                {imagePath ? <img src={imagePath} alt={`${item.title} document preview`} loading="lazy" /> : <span className="credential-pdf-mark"><FiFileText /><small>PDF DOCUMENT</small></span>}
                <span className="credential-preview-action">Preview <FiArrowUpRight /></span>
              </button>
              <div className="credential-card-copy">
                <div className="credential-meta"><span>{item.category}</span>{item.date && <span>{item.date}</span>}</div>
                <h3>{item.title}</h3>
                {item.issuer && <p className="credential-issuer">{item.issuer}</p>}
                {item.description && <p className="credential-description">{item.description}</p>}
                <div className="credential-actions">
                  <button type="button" onClick={() => openPreview(item)}>Open preview <FiArrowUpRight /></button>
                  <a href={item.file} download aria-label={`Download ${item.title}`}>Download <FiDownload /></a>
                </div>
              </div>
            </article>;
          })}
        </div>

        <dialog ref={dialogRef} className="credential-dialog" onClose={() => setPreview(null)} onClick={(event) => { if (event.target === dialogRef.current) setPreview(null); }}>
          {preview && <>
            <div className="credential-dialog-head"><div><p className="label">{preview.category}</p><h3>{preview.title}</h3></div><button type="button" onClick={() => setPreview(null)} aria-label="Close document preview"><FiX /></button></div>
            {preview.backFile && <div className="credential-face-switch"><button type="button" className={!showBack ? 'active' : ''} onClick={() => setShowBack(false)}>Front</button><button type="button" className={showBack ? 'active' : ''} onClick={() => setShowBack(true)}>Reverse side</button></div>}
            <div className="credential-viewer">
              {isPdf(activeFile) ? <iframe src={`${activeFile}#toolbar=1&navpanes=0`} title={`${preview.title} PDF preview`} /> : <img src={activeImage} alt={`${preview.title}${showBack ? ' reverse side' : ''}`} />}
            </div>
            <div className="credential-dialog-actions"><a href={activeFile} download>Download document <FiDownload /></a><a href={activeFile} target="_blank" rel="noreferrer">Open in new tab <FiArrowUpRight /></a></div>
          </>}
        </dialog>
      </div>
    </section>
  );
}

export default Credentials;
