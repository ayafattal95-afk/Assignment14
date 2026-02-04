import { Link } from "react-router-dom";
import data from "../../data/blogs.json";

export default function CategoriesSection() {
  const categories = [
    { name: "إضاءة", count: 4, icon: "fa-sun" },
    { name: "بورتريه", count: 6, icon: "fa-user" },
    { name: "مناظر طبيعية", count: 4, icon: "fa-mountain-sun" },
    { name: "تقنيات", count: 9, icon: "fa-sliders" },
    { name: "معدات", count: 5, icon: "fa-camera" },
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="mb-4 inline-flex items-center text-sm text-neutral-400">
            <span className="relative flex h-2 w-2 ml-2">
              <span className="animate-ping absolute h-full w-full rounded-full bg-orange-500 opacity-75"></span>
              <span className="relative h-2 w-2 rounded-full bg-orange-500"></span>
            </span>
            التصنيفات
          </span>
          <h2 className="text-3xl font-bold text-white mb-3">
            استكشف حسب الموضوع
          </h2>
          <p className="text-neutral-500 max-w-lg mx-auto">
            اعثر على محتوى مصمم حسب اهتماماتك
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/blog?category=${cat.name}`}
              className="group relative block p-6 rounded-2xl bg-black  overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1"
            >
              {/*&&&&&&&&&&& Gradient hover &&&&&&&&&&&*/}
              <div className="absolute inset-0 bg-amber-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                {/*&&&&&&&&&&& Icon &&&&&&&&&&&*/}
                <div className="w-12 h-12 bg-orange rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition border border-orange ">
                  <i
                    className={`fa-solid ${cat.icon} text-xl text-orange-500 group-hover:text-white transition`}
                  ></i>
                </div>

                <h3 className="font-bold text-lg text-white mb-1">
                  {cat.name}
                </h3>
                <p className="text-sm text-neutral-500 ">{cat.count} مقالة</p>

                {/* &&&&&&&&&&& Arrow &&&&&&&&&&&*/}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
