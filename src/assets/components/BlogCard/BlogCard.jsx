import React from "react";
import blogsData from "../../data/blogs.json";

export default function BlogCard() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-30 bg-amber-950">
        {blogsData.posts.map((post) => (
          <div
            key={post.id}
            className="border rounded-lg overflow-hidden shadow-lg bg-black"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-bold mb-2">{post.title}</h2>
              <p className="text-gray-700 mb-2">{post.excerpt}</p>
              <p className="text-sm text-gray-500">
                {post.readTime} • {post.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
