import { useState, useEffect } from "react";
import postsData from "../../data/blogs.json";

export default function BlogListPageTwo() {
  const posts = postsData.posts;

  // &&&&&&&&&&&&&& STATES &&&&&&&&&&&&&&
  const [view, setView] = useState("grid");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [selectedPost, setSelectedPost] = useState(null);
  const [content, setContent] = useState("");

  const categories = [
    "all",
    "إضاءة",
    "بورتريه",
    "مناظر طبيعية",
    "تقنيات",
    "معدات",
  ];

  // &&&&&&&&&&&&&& filteredPosts &&&&&&&&&&&&&&
  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = category === "all" || post.category === category;
    return matchesSearch && matchesCategory;
  });
  // &&&&&&&&&&&&&& useEffect &&&&&&&&&&&&&&
  useEffect(() => {
    if (selectedPost) {
      setContent(selectedPost.content || "");
    }
  }, [selectedPost]);

  if (!selectedPost) {
    return (
      <div className="bg-black text-white min-h-screen">
        {/* &&&&&&& Search & Categories &&&&&&& */}
        <div className="bg-black sticky top-20 z-40 border-b border-b-amber-100-black">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              {/*&&&&&&& Search &&&&&&&*/}
              <div className="relative w-full md:w-80">
                <input
                  type="text"
                  placeholder="ابحث في المقالات..."
                  className="w-full px-5 py-3 rounded bg-black text-white"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* &&&&&&&&&&&&& Categories &&&&&&&&&&&&& */}
              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                      category === cat
                        ? "bg-blue-600 text-white"
                        : "bg-black text-neutral-400 border"
                    }`}
                  >
                    {cat === "all" ? "جميع المقالات" : cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* &&&&&&&&&&&&&&&&&& Count &&&&&&&&&&&&&& */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="mb-8 flex items-center justify-between">
            <p className="text-neutral-400">
              عرض{" "}
              <span className="font-bold text-white">
                {filteredPosts.length}
              </span>{" "}
              مقالات
            </p>

            {/* &&&&&&&&&&&&&&&&&& Grid / List Toggle &&&&&&&&&&&&&&&&&&  */}
            <div className="flex items-center bg-black border border-black rounded-xl p-1">
              <button
                onClick={() => setView("grid")}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  view === "grid"
                    ? "bg-orange-500 text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                Grid
              </button>

              <button
                onClick={() => setView("list")}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  view === "list"
                    ? "bg-orange-500 text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                List
              </button>
            </div>
          </div>

          {/* &&&&&&&&&&&&&&&&&& Posts &&&&&&&&&&&&&&&&&& */}
          <div
            className={
              view === "grid"
                ? "grid md:grid-cols-3 gap-6"
                : "flex flex-col gap-6"
            }
          >
            {filteredPosts.map((post) =>
              view === "grid" ? (
                <div
                  key={post.id}
                  className="bg-black rounded-xl overflow-hidden hover:scale-105 transition cursor-pointer"
                  onClick={() => setSelectedPost(post)}
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-4">
                    <h2 className="text-xl font-bold">{post.title}</h2>
                    <p className="text-gray-400">{post.excerpt}</p>
                  </div>
                </div>
              ) : (
                <div
                  key={post.id}
                  className="flex flex-col md:flex-row gap-4 bg-[#1a1a1a] rounded-xl overflow-hidden hover:scale-105 transition cursor-pointer"
                  onClick={() => setSelectedPost(post)}
                >
                  <img
                    src={post.image}
                    className="md:w-1/3 w-full h-48 md:h-auto object-cover"
                    alt={post.title}
                  />
                  <div className="p-4 flex flex-col justify-between">
                    <div>
                      <h2 className="text-xl font-bold">{post.title}</h2>
                      <p className="text-gray-400 mt-2">{post.excerpt}</p>
                    </div>
                    <div className="mt-4 text-sm text-gray-500">
                      {post.category} | {post.readTime || "5 دقائق للقراءة"}
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    );
  }

  // &&&&&&&&&&&&&&&&&& selectedPost &&&&&&&&&&&&&&&&&&===
  return (
    <main className="pt-20 bg-[#0a0a0a] min-h-screen text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-4xl font-bold mb-4">{selectedPost.title}</h1>
        <p className="text-gray-400 mb-6">{selectedPost.category}</p>
        <img
          src={selectedPost.image}
          alt={selectedPost.title}
          className="w-full h-96 object-cover rounded mb-6"
        />
        <div className="prose-custom text-neutral-300">
          <p className="mb-4 text-lg leading-relaxed">{content}</p>
        </div>{" "}
      </div>
    </main>
  );
}
