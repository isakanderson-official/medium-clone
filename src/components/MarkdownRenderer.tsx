import { MDXRemote } from 'next-mdx-remote/rsc';

const components = {
  h1: (props: any) => (
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-8 mb-4 font-serif" {...props} />
  ),
  h2: (props: any) => (
    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-8 mb-4 font-serif" {...props} />
  ),
  h3: (props: any) => (
    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-6 mb-3 font-serif" {...props} />
  ),
  p: (props: any) => (
    <p className="text-lg md:text-xl leading-relaxed text-gray-800 mb-6 font-serif" {...props} />
  ),
  ul: (props: any) => (
    <ul className="list-disc list-inside mb-6 text-lg text-gray-800 font-serif ml-4" {...props} />
  ),
  ol: (props: any) => (
    <ol className="list-decimal list-inside mb-6 text-lg text-gray-800 font-serif ml-4" {...props} />
  ),
  li: (props: any) => (
    <li className="mb-2" {...props} />
  ),
  blockquote: (props: any) => (
    <blockquote className="border-l-4 border-gray-900 pl-4 italic text-xl md:text-2xl text-gray-700 my-8 font-serif" {...props} />
  ),
  code: (props: any) => (
    <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono text-gray-800" {...props} />
  ),
  pre: (props: any) => (
    <pre className="bg-gray-50 p-4 rounded-lg overflow-x-auto mb-6 text-sm" {...props} />
  ),
};

export default function MarkdownRenderer({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} />;
}
