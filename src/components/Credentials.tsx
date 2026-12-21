'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FiDownload, FiArrowLeft, FiArrowRight, FiArrowUpRight, FiFileText, FiX } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';
import type { CredentialRecord } from '../types/portfolio';

const isPdf = (path: string) => /\.pdf(?:$|[?#])/i.test(path);

export function Credentials() {
  const { credentials = [] } = usePortfolioContent();
  const [preview, setPreview] = useState<CredentialRecord | null>(null);
  const [showBack, setShowBack] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const visibleItems = useMemo(() => credentials
    .filter((item) => item.status !== 'draft')
    .filter((item) => item.category.toLowerCase() === 'certificates')
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)), [credentials]);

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
            <p className="label">Selected milestones</p>
            <h2 className="heading-lg">Certificates</h2>
          </div>
          <div className="credentials-heading-tools">
            <p className="body-md">A small selection of learning and competition certificates.</p>
            <a className="credential-resume-download" href="/documents/credentials/muhammad-zunoon-ali-cv.pdf" download="Muhammad-Zunoon-Ali-Resume.pdf"><FiDownload aria-hidden="true" /> Download Resume</a>
            <div className="credential-slider-controls"><button type="button" aria-label="Previous certificates" onClick={() => railRef.current?.scrollBy({ left: -railRef.current.clientWidth, behavior: 'smooth' })}><FiArrowLeft /></button><button type="button" aria-label="Next certificates" onClick={() => railRef.current?.scrollBy({ left: railRef.current.clientWidth, behavior: 'smooth' })}><FiArrowRight /></button></div>
          </div>
        </div>

        <div className="credential-grid" ref={railRef} tabIndex={0} aria-label="Certificate slider">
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
        <p className="credential-rail-hint">Scroll or swipe to explore all certificates</p>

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
