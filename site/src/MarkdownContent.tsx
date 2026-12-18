import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { ReactNode } from 'react';

export default function MarkdownContent({ children, link }: {
  children: string;
  link?: (href: string, children: ReactNode) => ReactNode;
}) {
  return <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
    a: ({ href, children }) => <>{link && href ? link(href, children) : <a href={href}>{children}</a>}</>,
  }}>{children}</ReactMarkdown>;
}
