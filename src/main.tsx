import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.tsx";

// Only import this one CSS file, just like your original project
import "./index.css"; 

// Import your new pages
import HomePage from "./pages/HomePage.tsx";
import SignUpPage from "./pages/SignUpPage.tsx";

// 1. Create your routes
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // Your main layout component
    children: [
      {
        index: true, // This is the default page for "/"
        element: <HomePage />,
      },
      {
        path: "/signup", // This is the new sign-up page
        element: <SignUpPage />,
      },
    ],
  },
]);

// 2. Render the app using the RouterProvider
createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
);