import { AuthProvider } from "../../../login_system/frontend/src/context/AuthContext";
import { HomePage } from "./pages/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Shop } from "./pages/Shop";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomePage />,
    },
    {
      path: "/shop",
      element: <Shop />,
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
