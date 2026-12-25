import type { Metadata } from 'next';
import ProjectsArchiveClient from './projects-archive-client';

export const metadata: Metadata = {
  title: 'Selected projects',
  description: 'A closer look at software systems, interfaces, and experiments by Zunoon Ali.',
};

export default function ProjectsPage() {
  return <ProjectsArchiveClient />;
}
