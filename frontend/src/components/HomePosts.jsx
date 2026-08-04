/* eslint-disable react/prop-types */
import { IF } from "../url";

const HomePosts = ({ post }) => {
  return (
    <div className="h-full rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md overflow-hidden">
      <div className="h-64 w-full overflow-hidden sm:h-72">
        <img
          className="w-full h-full object-cover transition duration-300 hover:scale-105"
          src={IF + post.photo}
          alt={post.title}
        />
      </div>
      <div className="p-5">
        <h5 className="text-xl font-semibold text-gray-900 line-clamp-2">{post.title}</h5>
        <p className="mt-3 text-sm text-gray-600 line-clamp-3">
          {post.desc?.slice(0, 120) || ""}{post.desc?.length > 120 ? "..." : ""}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
          <span>By {post.username}</span>
          <span>{post.updatedAt ? new Date(post.updatedAt).toLocaleDateString() : ""}</span>
        </div>
      </div>
    </div>
  );
};

export default HomePosts;