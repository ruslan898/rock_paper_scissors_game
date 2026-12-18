import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layout/RootLayout";
import Main from "../pages/Main";
import Settings from "../pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    id: "root-route",
    children: [
      {
        index: true,
        element: <Main />,
      },
      {
        path: "settings",
        element: <Settings />,
      },
    ],
  },
]);
