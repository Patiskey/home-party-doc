import { basePath } from '@/lib/shared';
import { source } from '@/lib/source';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import type { Metadata } from 'next';

type Props = PageProps<'/[lang]/docs/[[...slug]]'>;

async function getDoc(params: Props['params']) {
  const { slug, lang } = await params;
  const page = source.getPage(slug, lang);
  if (!page) notFound();
  return page;
}

export default async function Page({ params }: Props) {
  const page = await getDoc(params);
  const { body: MDX, toc } = await page.data.load();
  return (
    <DocsPage toc={toc} full={page.data.full}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <DocsTitle className="text-balance max-sm:text-2xl">{page.data.title}</DocsTitle>
        <span className="rounded border border-fd-border px-2 py-0.5 text-xs font-medium text-fd-muted-foreground">
          agent-lowlevel-v2
        </span>
      </div>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={getMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getDoc(params);
  return {
    title: page.data.title,
    description: page.data.description,
    alternates: {
      languages: {
        zh: basePath + page.url.replace(/^\/en\//, '/zh/'),
        en: basePath + page.url.replace(/^\/zh\//, '/en/'),
      },
    },
  };
}
