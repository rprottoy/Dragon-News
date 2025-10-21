import React from "react";

import { FaEye, FaStar, FaShareAlt } from "react-icons/fa";
import { IoBookmarksOutline } from "react-icons/io5";

const NewsCard = ({ news }) => {
  const { title, author, rating, total_view, thumbnail_url, details } = news;

  return (
    <div className="card bg-base-100 shadow-xl rounded-md my-4">
      {/* Author Section */}
      <div className="flex items-center justify-between p-4 bg-base-200 rounded-md">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">
              {new Date(author.published_date).toDateString()}
            </p>
          </div>
        </div>
        <button className="btn btn-ghost btn-xs text-gray-500 hover:text-primary">
          <IoBookmarksOutline />
          <FaShareAlt />
        </button>
      </div>
      <div>
        <h2 className="card-title text-primary font-bold py-3.5 px-5">
          {title}
        </h2>
      </div>

      {/* Thumbnail */}
      <figure>
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-60 object-cover px-5 rounded-md"
        />
      </figure>

      {/* Content */}
      <div className="card-body">
        <p className="text-sm text-gray-600">
          {details.slice(0, 150)}...
          <span className=" font-semibold cursor-pointer text-[#F75B5F]">
            Read More
          </span>
        </p>

        {/* Footer */}
        <div className="flex justify-between items-center mt-4 border-t-1 border-gray-300 pt-3">
          <div className="flex items-center gap-1 text-yellow-500">
            <FaStar />
            <span className="font-medium">{rating.number}</span>
            <span className="ml-1 text-xs text-gray-500 uppercase">
              {rating.badge}
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <FaEye />
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
