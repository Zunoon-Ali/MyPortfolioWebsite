import type { ReactNode } from 'react';
import { BlogShell } from './BlogShell';

export default function BlogsLayout({ children }: { children: ReactNode }) {
  return <BlogShell>{children}</BlogShell>;
}
