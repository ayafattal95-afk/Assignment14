import React from "react";
import blogsData from "../../data/blogs.json";

export default function BlogCard2() {
  return (
    <>
      <div className="flex flex-col gap-6 p-6 bg-amber-950">
        {blogsData.posts.slice(0, 3).map((post) => (
          <div
            key={post.id}
            className="flex flex-col md:flex-row w-full bg-black rounded-lg overflow-hidden shadow-lg group"
          >
            {/*&&&&&&&&&&&&&& Image &&&&&&&&&&&&&&*/}
            <div className="w-full md:w-1/3 h-40 md:h-auto overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out transform group-hover:scale-110"
              />
            </div>

            {/*&&&&&&&&&&&&&& Content &&&&&&&&&&&&&&*/}
            <div className="p-4 flex flex-col justify-center w-full md:w-2/3">
              <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-xs rounded-full w-fit">
                {post.category}
              </span>

              <span className="text-sm text-gray-400">{post.readTime}</span>

              <h2 className="text-xl font-bold text-white mb-2 group-hover:text-orange-500 transition-colors duration-300">
                {post.title}
              </h2>

              <p className="text-gray-300 mb-2">{post.excerpt}</p>
              <div className="flex items-center gap-3 mt-auto">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-12 h-12 rounded-full object-cover"
                />

                <div>
                  <p className="text-white text-sm font-semibold">
                    {post.author.name}
                  </p>
                  <p className="text-gray-500 text-xs">{post.date}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
