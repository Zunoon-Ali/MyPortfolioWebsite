import { useEffect, useState } from 'react';

export function Loader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('portfolio-intro-seen')) {
      setVisible(false);
      return;
    }
    sessionStorage.setItem('portfolio-intro-seen', '1');
    const timer = window.setTimeout(() => setVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, []);
  return visible ? <div className="portfolio-intro-loader" aria-hidden="true">
    <div className="intro-loader-content"><span>Portfolio / Zunoon Ali</span><strong>ZUNOON ALI</strong><i /></div>
  </div> : null;
}
export default Loader;
