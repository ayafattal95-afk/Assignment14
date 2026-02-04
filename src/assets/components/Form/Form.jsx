import React from "react";

export default function Form() {
  return (
    <>
      <section className="py-24 relative overflow-hidden bg-black">
        <div className=" max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-black rounded-3xl p-8 md:p-12 lg:p-16 text-center">
            <div className="w-16 h-16 bg-orange-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i class="fa-regular fa-envelope text-amber-50 "></i>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              اشترك في{" "}
              <span className="bg-clip-text text-transparent bg-amber-800">
                نشرتنا الإخبارية
              </span>
            </h2>
            <p className="text-neutral-400 text-lg mb-8 max-w-xl mx-auto">
              احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك
              الإلكتروني
            </p>

            <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-6">
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="flex-1 px-5 py-4 rounded-xl bg-black focus:outline-none focus:border-orange text-white"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-amber-800 text-white "
              >
                اشترك الآن
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
