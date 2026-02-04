import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black backdrop-blur-xl border-b border-transparent transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
        <Link className="flex items-center gap-3" to="/">
          <div className="w-12 h-12 rounded-xl overflow-hidden">
            <img
              src="logo-GdqARQRt.png"
              alt="Logo"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col">
            <span className="text-xl text-amber-50 font-bold gradient-text">
              عدسة
            </span>
            <span className="text-xs text-orange-400/80 hidden sm:block">
              عالم التصوير الفوتوغرافي
            </span>
          </div>
        </Link>
        <div className="hidden md:flex items-center gap-4">
          <Link
            className="px-5 py-2.5 bg-orange-500 text-white rounded-full"
            to="/"
          >
            الرئيسية
          </Link>
          <Link
            className="px-5 py-2.5 text-neutral-400 hover:text-white rounded-full"
            to="/blog"
          >
            المدونة
          </Link>
          <Link
            className="px-5 py-2.5 text-neutral-400 hover:text-white rounded-full"
            to="/blogDetails"
          >
            من نحن
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-3 text-neutral-500 hover:text-orange-500 hover:bg-black rounded-xl transition-all duration-300 border border-transparent hover:border-[#262626]">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>
          {/* زرار القراءة يظهر من md وطالع */}
          <Link
            className="px-5 py-2.5 bg-orange-500 text-white rounded-full"
            to="/"
          >
            ابدأ القراءة
          </Link>
        </div>
      </div>
    </nav>
  );
}
