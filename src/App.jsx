import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./pages/layout";
import Category from "./pages/category";
import Todo from "./pages/todo";
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Category />,
        },
        {
          path: "todo",
          element: <Todo />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default App;
