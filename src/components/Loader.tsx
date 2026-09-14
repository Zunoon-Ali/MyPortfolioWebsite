import React, { useEffect, useState } from 'react';

export interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const [bootStep, setBootStep] = useState<string>('INIT_KERNEL');

  useEffect(() => {
    const steps = [
      { p: 25, msg: 'INITIALIZING ARCHITECTURE CORE' },
      { p: 55, msg: 'LOADING ENTERPRISE MODULES' },
      { p: 85, msg: 'ESTABLISHING SECURE PROTOCOLS' },
      { p: 100, msg: 'SYSTEM ACTIVE // READY' },
    ];

    const timeouts = steps.map((step, idx) =>
      setTimeout(() => {
        setProgress(step.p);
        setBootStep(step.msg);
        if (step.p === 100) {
          setTimeout(() => {
            setVisible(false);
            onComplete();
          }, 450);
        }
      }, (idx + 1) * 320)
    );

    return () => timeouts.forEach((t) => clearTimeout(t));
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      className="loader-wrap-3d"
      style={{
        opacity: progress === 100 ? 0 : 1,
        transition: 'opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: progress === 100 ? 'none' : 'auto',
      }}
    >
      {/* Ambient background glow */}
      <div className="loader-ambient-glow" aria-hidden="true" />

      {/* 3D Holographic Brand Card */}
      <div className="loader-card-3d">
        {/* Holographic scanning line */}
        <div className="loader-scan-line" />

        {/* Circular Logo Badge with Neon Orbit Rings */}
        <div className="loader-logo-ring-wrap">
          <div className="loader-orbit-ring" />
          <div className="loader-orbit-ring-reverse" />
          <img
            src="/assets/logo.png"
            alt="Zunoon Ali Logo"
            className="loader-logo-img"
          />
        </div>

        {/* Brand Name & Designation in 3D Typography */}
        <div className="loader-text-block">
          <h1 className="loader-brand-name">ZUNOON ALI</h1>
          <p className="loader-designation">
            SOFTWARE DEVELOPER // ENTERPRISE SYSTEMS
          </p>
        </div>

        {/* High-Tech Progress Track */}
        <div className="loader-progress-track">
          <div
            className="loader-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Boot Status String */}
        <div className="loader-status-row">
          <span className="mono text-xs text-[var(--clr-accent-2)]">
            [SYS_STATUS]: {bootStep}
          </span>
          <span className="mono text-xs font-bold text-white">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default Loader;
