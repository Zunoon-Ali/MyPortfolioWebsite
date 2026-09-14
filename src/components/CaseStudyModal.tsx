import React, { useEffect } from 'react';
import type { FeaturedProject } from '../types/portfolio';

export interface CaseStudyModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-[#0B0B0D]/85 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-[#14141A] border border-white/10 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-10 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Case Study"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary hover:bg-white/10 transition-colors cursor-pointer"
        >
          ✕
        </button>

        {/* Header Badges */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-[var(--accent)] bg-[var(--accent)]/10 border border-[var(--accent)]/20 px-3 py-0.5 rounded-full">
            {project.badge}
          </span>
          <span className="font-mono text-xs text-secondary">{project.category}</span>
        </div>

        {/* Title */}
        <h3 className="text-2xl sm:text-4xl font-bold text-primary mb-1 tracking-tight">
          {project.title}
        </h3>
        <p className="text-sm sm:text-base font-mono text-[var(--accent)] mb-8">
          {project.subtitle}
        </p>

        {/* Problem & Solution Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-7">
          <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl">
            <h4 className="font-mono text-xs text-rose-400 uppercase tracking-wider mb-2">
              The Business Problem
            </h4>
            <p className="text-xs sm:text-sm text-secondary leading-relaxed">
              {project.clientProblem}
            </p>
          </div>

          <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl">
            <h4 className="font-mono text-xs text-emerald-400 uppercase tracking-wider mb-2">
              The Technical Solution
            </h4>
            <p className="text-xs sm:text-sm text-secondary leading-relaxed">
              {project.solutionDelivered}
            </p>
          </div>
        </div>

        {/* Architecture Highlight */}
        <div className="bg-[var(--accent)]/5 border border-[var(--accent)]/20 p-5 rounded-2xl mb-7">
          <h4 className="font-mono text-xs text-[var(--accent)] uppercase tracking-wider mb-1.5">
            Engineering & Architecture Highlight
          </h4>
          <p className="text-xs sm:text-sm text-primary leading-relaxed">
            {project.architectureHighlight}
          </p>
        </div>

        {/* Key Features List */}
        <div className="mb-7">
          <h4 className="font-mono text-xs text-primary uppercase tracking-wider mb-3">
            Core Capabilities Delivered
          </h4>
          <ul className="space-y-2">
            {project.keyFeatures.map((feat, idx) => (
              <li key={idx} className="flex items-baseline gap-2.5 text-xs sm:text-sm text-secondary">
                <span className="text-[var(--accent)] text-xs">▹</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Pills */}
        <div className="mb-8">
          <span className="block font-mono text-xs text-muted uppercase tracking-wider mb-2">
            Technologies Used
          </span>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-5 border-t border-white/10">
          <span className="font-mono text-xs text-secondary">
            Role: <strong className="text-primary font-semibold">{project.role}</strong>
          </span>

          <div className="flex gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs px-4 py-2"
              >
                GitHub Profile
              </a>
            )}
            <button onClick={onClose} className="btn-primary text-xs px-5 py-2 cursor-pointer">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyModal;
