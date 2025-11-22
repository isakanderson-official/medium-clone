import Link from 'next/link';
import { format } from 'date-fns';
import { PostData } from '@/lib/posts';
import { Bookmark, MoreHorizontal } from 'lucide-react';

interface PostCardProps {
  post: Omit<PostData, 'content'>;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="py-8 border-b border-gray-100 last:border-0 group">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">
          {post.author[0]}
        </div>
        <span className="text-sm font-medium text-gray-900">{post.author}</span>
        <span className="text-gray-400 text-xs">•</span>
        <span className="text-sm text-gray-500">{format(new Date(post.date), 'MMM d, yyyy')}</span>
      </div>

      <Link href={`/blog/${post.slug}`} className="block group-hover:opacity-90 transition-opacity">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 font-serif leading-tight">
          {post.title}
        </h2>
        <p className="text-gray-500 font-serif text-base line-clamp-2 mb-4">
          {post.excerpt}
        </p>
      </Link>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-600 font-medium">
            Productivity
          </span>
          <span className="text-xs text-gray-500">4 min read</span>
        </div>
        <div className="flex items-center gap-3 text-gray-400">
          <button className="hover:text-gray-900 transition-colors">
            <Bookmark className="w-5 h-5" />
          </button>
          <button className="hover:text-gray-900 transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
