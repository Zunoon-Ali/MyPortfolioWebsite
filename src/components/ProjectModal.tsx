import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePortfolioStore } from '../store/portfolioStore';
import { ProjectMedia } from './ProjectMedia';

function publicImageUrl(value: string) {
  if (value.startsWith('//')) return undefined;
  if (value.startsWith('/') && !value.startsWith('/\\')) return value;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export const ProjectModal: React.FC = () => {
  const { selectedProject, closeProject, quickInquireService } = usePortfolioStore();

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProject();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, closeProject]);

  const handleInquireAboutSimilar = () => {
    if (!selectedProject) return;
    closeProject();
    quickInquireService(selectedProject.title);
  };

  return (
    <AnimatePresence>
      {selectedProject ? <motion.div
        key={selectedProject.id}
        className="modal-overlay"
        onClick={closeProject}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
      <motion.div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 22, scale: 0.985, filter: 'blur(4px)' }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: 12, scale: 0.99, filter: 'blur(3px)' }}
        transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {/* Header */}
        <div className="modal-header">
          <div>
            <div className="flex items-center gap-sm mb-xs">
              <span className="badge badge-accent">{selectedProject.badge}</span>
              <span className="mono text-xs text-muted">{selectedProject.category}</span>
            </div>
            <h2 className="heading-md" id="project-modal-title">{selectedProject.title}</h2>
            <p className="body-sm text-[var(--clr-accent-2)] mt-xs">{selectedProject.subtitle}</p>
          </div>

          <button onClick={closeProject} className="modal-close" aria-label="Close modal">
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {(selectedProject.coverImage || selectedProject.coverVideo) && <ProjectMedia image={selectedProject.coverImage} video={selectedProject.coverVideo} title={selectedProject.title} controls />}
          {/* Problem & Solution */}
          <div className="grid-2">
            <div className="card card-inner">
              <h3 className="modal-section-label text-rose-400">The Problem</h3>
              <p className="body-sm">{selectedProject.clientProblem}</p>
            </div>

            <div className="card card-inner">
              <h3 className="modal-section-label text-emerald-400">The Solution Delivered</h3>
              <p className="body-sm">{selectedProject.solutionDelivered}</p>
            </div>
          </div>

          {/* Optional portfolio-managed gallery */}
          {selectedProject.gallery?.length ? <div className="project-modal-gallery" aria-label={`${selectedProject.title} project gallery`}>
            {selectedProject.gallery.map((image, index) => {
              const imageUrl = publicImageUrl(image);
              return imageUrl ? <div key={`${image}-${index}`} role="img" aria-label={`${selectedProject.title} project image ${index + 1}`} style={{ backgroundImage: `url(${JSON.stringify(imageUrl)})` }} /> : null;
            })}
          </div> : null}

          {/* Architecture Highlight */}
          <div className="modal-arch-block">
            <h3 className="modal-section-label">Architecture & Engineering Highlight</h3>
            <p className="modal-section-text">{selectedProject.architectureHighlight}</p>
          </div>

          {/* Key Deliverables */}
          <div>
            <h3 className="modal-section-label">Key Deliverables & Features</h3>
            <ul className="modal-feature-list">
              {selectedProject.keyFeatures.map((feat, idx) => (
                <li key={idx} className="modal-feature-item">
                  <span className="modal-feature-icon" aria-hidden="true">
                    ✓
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="modal-section-label">Technology Stack</h3>
            <div className="flex flex-wrap gap-xs">
              {selectedProject.techStack.map((tech) => (
                <span key={tech} className="project-tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="modal-actions">
            <button onClick={handleInquireAboutSimilar} className="btn btn-primary btn-sm">
              Inquire About a Similar Project →
            </button>
            {selectedProject.githubUrl && (
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                GitHub Profile ↗
              </a>
            )}
            <button onClick={closeProject} className="btn btn-secondary btn-sm">
              Close
            </button>
          </div>
        </div>
      </motion.div>
      </motion.div> : null}
    </AnimatePresence>
  );
};

export default ProjectModal;
