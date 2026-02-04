import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./assets/pages/Home/Home";
import Blog from "./assets/pages/Blog/Blog";
import NotFound from "./assets/pages/NotFound/NotFound";
import Layout from "./assets/components/Layout/Layout";

const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "blog", element: <Blog /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
export default function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}
