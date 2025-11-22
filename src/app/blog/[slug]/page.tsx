import Header from "@/components/Header";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { getPostData, getSortedPostsData } from "@/lib/posts";
import { format } from "date-fns";
import { PlayCircle, Share, MoreHorizontal, BookmarkPlus } from "lucide-react";

export async function generateStaticParams() {
  const posts = getSortedPostsData();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const postData = getPostData(slug);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-serif leading-tight">
          {postData.title}
        </h1>

        <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600">
              {postData.author[0]}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900">{postData.author}</span>
                <span className="text-sm text-green-600 cursor-pointer hover:underline">Follow</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>4 min read</span>
                <span>•</span>
                <span>{format(new Date(postData.date), 'MMM d, yyyy')}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-gray-500">
            <button className="hover:text-gray-900 transition-colors">
              <Share className="w-5 h-5" />
            </button>
            <button className="hover:text-gray-900 transition-colors">
              <BookmarkPlus className="w-5 h-5" />
            </button>
            <button className="hover:text-gray-900 transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-10 text-gray-500 hover:text-gray-900 cursor-pointer transition-colors">
          <PlayCircle className="w-5 h-5" />
          <span className="text-sm font-medium">Listen</span>
        </div>

        <article className="prose prose-lg prose-slate max-w-none font-serif">
          <MarkdownRenderer source={postData.content} />
        </article>

        <div className="mt-16 pt-8 border-t border-gray-100 bg-gray-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-12">
           <div className="max-w-3xl mx-auto">
              <h3 className="font-bold text-gray-900 mb-4">Written by {postData.author}</h3>
              <p className="text-gray-600 mb-4">Software Engineer and Writer. Sharing thoughts on technology, design, and life.</p>
              <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
                Follow
              </button>
           </div>
        </div>
      </main>
    </div>
  );
}
