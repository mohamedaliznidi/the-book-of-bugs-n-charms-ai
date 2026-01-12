import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';

export default function Layout({ children }: LayoutProps<'/grimoire'>) {
  return (
    <DocsLayout
      tree={source.pageTree}
      {...baseOptions()}
      githubUrl="https://github.com/fuma-nama/the-book-of-bugs-n-charms-fuma"
      links={[
        {
          type: 'button',
          url: 'https://github.com/fuma-nama/the-book-of-bugs-n-charms-fuma',
          text: 'GitHub',
        },
      ]}
    >
      {children}
    </DocsLayout>
  );
}
