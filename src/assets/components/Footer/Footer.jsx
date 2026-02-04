import React from "react";

export default function Footer() {
  return (
    <>
      <footer className="relative bg-black text-neutral-300 overflow-hidden border-t border-[#262626]">
        {/* Blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow rounded-full "></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Logo + desc */}
            <div className="lg:col-span-1">
              <a className="flex items-center gap-3 mb-6 group" href="/">
                <div className="w-11 h-11 bg-amber-900 rounded-xl flex items-center justify-center group-hover:scale-105 transition-all duration-300">
                  <span className="text-white font-bold text-xl">ع</span>
                </div>
                <span className="text-xl font-bold text-white">عدسة</span>
              </a>

              <p className="text-sm text-neutral-500 mb-6">
                مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار
                المحترفين ونصائح عملية لتطوير مهاراتكم.
              </p>

              {/* Social */}
              <div className="flex gap-2">
                {["twitter", "github", "linkedin", "youtube"].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="w-10 h-10 bg-black border  hover:bg-orange-700 hover:border-transparent rounded-xl flex items-center justify-center text-neutral-500 hover:text-white transition-all duration-300 hover:scale-110"
                  >
                    <i className={`fa-brands fa-${item}`}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Explore */}
            <div>
              <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-amber-800"></span>
                استكشف
              </h3>
              <ul className="space-y-4">
                {["الرئيسية", "المدونة", "من نحن"].map((t) => (
                  <li key={t}>
                    <a className="text-sm text-neutral-500 hover:text-orange-500 transition">
                      {t}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-orange-500 to-yellow-500"></span>
                التصنيفات
              </h3>
              <ul className="space-y-4">
                {["إضاءة", "بورتريه", "مناظر طبيعية", "تقنيات"].map((c) => (
                  <li key={c}>
                    <a className="text-sm text-neutral-500 hover:text-orange-500 transition">
                      {c}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subscribe */}
            <div>
              <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-orange-500 to-yellow-500"></span>
                ابقى على اطلاع
              </h3>
              <p className="text-sm text-neutral-500 mb-4">
                اشترك للحصول على أحدث المقالات والتحديثات.
              </p>

              <form className="space-y-3">
                <input
                  type="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  className="w-full px-4 py-3 bg-[#161616] border border-[#262626] rounded-xl text-sm text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 placeholder-neutral-600"
                />
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-xl text-sm text-white transition"
                >
                  اشترك
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-[#262626]">
          <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-neutral-600">
              © 2026 عدسة. صنع بكل{" "}
              <i className="fa-solid fa-heart text-orange-500"></i> جميع الحقوق
              محفوظة.
            </p>

            <div className="flex gap-6">
              <a className="text-sm text-neutral-600 hover:text-orange-500">
                سياسة الخصوصية
              </a>
              <a className="text-sm text-neutral-600 hover:text-orange-500">
                شروط الخدمة
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
