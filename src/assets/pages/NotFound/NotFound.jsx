import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <div className="flex items-center justify-center h-screen flex-col gap-4">
      <h1 className="text-4xl font-bold text-red-500">حدث خطأ!</h1>
      <p className="text-gray-300">عفوًا، حصل خطأ أثناء تحميل الصفحة.</p>
      <Link
        to="/"
        className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
      >
        العودة للصفحة الرئيسية
      </Link>
    </div>
  );
}
