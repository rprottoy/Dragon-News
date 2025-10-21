import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import CategoryNews from "../Pages/CategoryNews";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
      },
      {
        path: "/category/:id",
        Component: CategoryNews,
        loader: () => fetch("/news.json"),
      },
    ],
  },
  {
    path: "/auth",
    Element: <h2 className="text-white">Authentication Layout</h2>,
  },
  {
    path: "/news",
    Element: <h2>News Layout</h2>,
  },
  {
    path: "/*",
    Element: <h2>Error 404</h2>,
  },
]);

export default router;
