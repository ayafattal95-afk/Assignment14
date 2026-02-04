import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div className="bg-neutral-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
      {/* Image */}
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-48 object-cover"
      />

      {/* Content */}
      <div className="p-4">
        <span className="text-orange-500 text-sm">{post.category}</span>

        <h3 className="text-white text-lg font-bold mt-2">{post.title}</h3>

        <p className="text-neutral-400 text-sm mt-2">{post.excerpt}</p>

        {/* Author */}
        <div className="flex items-center gap-2 mt-4">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-8 h-8 rounded-full"
          />
          <span className="text-neutral-300 text-sm">{post.author.name}</span>
        </div>

        {/* Read More */}
        <Link
          to={`/post/${post.slug}`}
          className="inline-block mt-4 text-orange-500 hover:underline"
        >
          اقرأ المزيد →
        </Link>
      </div>
    </div>
  );
}
