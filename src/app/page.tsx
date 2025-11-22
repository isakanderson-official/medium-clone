import Header from "@/components/Header";
import PostCard from "@/components/PostCard";
import { getSortedPostsData } from "@/lib/posts";

export default function Home() {
  const allPostsData = getSortedPostsData();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4 mb-8 border-b border-gray-200 pb-4 overflow-x-auto">
              <button className="text-sm font-medium text-gray-900 whitespace-nowrap">For you</button>
              <button className="text-sm font-medium text-gray-500 hover:text-gray-900 whitespace-nowrap">Following</button>
              <button className="text-sm font-medium text-gray-500 hover:text-gray-900 whitespace-nowrap">Design</button>
              <button className="text-sm font-medium text-gray-500 hover:text-gray-900 whitespace-nowrap">Productivity</button>
            </div>

            <div className="space-y-2">
              {allPostsData.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-4 pl-8 border-l border-gray-100">
            <div className="sticky top-24">
              <h3 className="font-bold text-gray-900 mb-4">Staff Picks</h3>
              <div className="space-y-4 mb-8">
                <div className="group cursor-pointer">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-5 h-5 rounded-full bg-gray-200"></div>
                    <span className="text-xs font-medium text-gray-900">Medium Staff</span>
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1 group-hover:underline">What We're Reading: The best of 2023</h4>
                </div>
                <div className="group cursor-pointer">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-5 h-5 rounded-full bg-gray-200"></div>
                    <span className="text-xs font-medium text-gray-900">Design Team</span>
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1 group-hover:underline">The Future of UI Design</h4>
                </div>
              </div>
              
              <h3 className="font-bold text-gray-900 mb-4">Recommended Topics</h3>
              <div className="flex flex-wrap gap-2">
                {['Technology', 'Money', 'Business', 'Productivity', 'Psychology', 'Art'].map((topic) => (
                  <span key={topic} className="px-3 py-2 bg-gray-100 rounded-full text-sm text-gray-900 cursor-pointer hover:bg-gray-200 transition-colors">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
