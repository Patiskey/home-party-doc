import { basePath } from '@/lib/shared';
import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';

export default async function Layout({ children, params }: LayoutProps<'/[lang]/docs'>) {
  const { lang } = await params;
  return (
    <DocsLayout
      tree={source.getPageTree(lang)}
      nav={{
        title: (
          <span className="wordmark">
            <img width={26} height={26} src={basePath + '/mark.svg'} alt="" />
            Home Party <span>Doc</span>
          </span>
        ),
        url: '/' + lang + '/docs/homeparty',
      }}
      githubUrl="https://github.com/Roboparty/HomeParty"
    >
      {children}
    </DocsLayout>
  );
}
