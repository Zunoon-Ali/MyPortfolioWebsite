import { FiLayers, FiTarget, FiZap } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';

const PRINCIPLES = [
  { icon: FiTarget, title: 'Business first', description: 'Start with the workflow and the people who use it.' },
  { icon: FiLayers, title: 'Built to last', description: 'Connect clear interfaces with reliable data and APIs.' },
  { icon: FiZap, title: 'Less friction', description: 'Automate repetitive work and make the product easier to operate.' },
];

export function Intro() {
  const { personalInfo } = usePortfolioContent();
  return (
    <section className="section studio-intro" id="philosophy">
      <div className="container">
        <div className="studio-intro-heading">
          <div><p className="label">The approach</p><h2>Useful software, thoughtfully made.</h2></div>
          <p>{personalInfo.statement}</p>
        </div>
        <div className="studio-principles">
          {PRINCIPLES.map(({icon: Icon, title, description}, index) => (
            <article key={title} tabIndex={0}>
              <div><Icon /><span>0{index + 1}</span></div>
              <h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Intro;
