import React from "react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-[#0a0a0a] pt-20">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
          اكتشف <span className="gradient-text">فن</span>
          <br />
          التصوير الفوتوغرافي
        </h1>
        <p className="text-xl md:text-2xl text-neutral-400 mb-10 max-w-2xl mx-auto">
          انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
        </p>
        <div className="flex justify-center gap-4">
          <a
            className="px-6 py-3 bg-orange-500 text-white rounded-full"
            href="/blog"
          >
            استكشف المقالات
          </a>
          <a
            className="px-6 py-3 border border-orange-500 text-orange-500 rounded-full"
            href="/about"
          >
            اعرف المزيد
          </a>
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  return (
    <div className=" overflow-hidden bg-black py-50">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          استكشف <span className=" text-orange-500">مقالاتنا</span>
        </h1>

        <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
          اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
        </p>
      </div>
    </div>
  );
}
