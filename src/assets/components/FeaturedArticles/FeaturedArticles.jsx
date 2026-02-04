import React from "react";
import featuredArticles from "../../data/blogs.json";

export default function FeaturedArticles() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {featuredArticles.posts.map((article) => (
        <article key={article.id} className="group card overflow-hidden">
          <a href={`/blog/${article.id}`}>
            <div className="relative h-52 overflow-hidden">
              <img
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                src={article.image}
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-3">
                {article.title}
              </h3>
              <p className="text-neutral-400 mb-5">{article.category}</p>
            </div>
          </a>
        </article>
      ))}
    </div>
  );
}
