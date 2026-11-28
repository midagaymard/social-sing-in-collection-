import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import './index.css'
import App from "./App.jsx";
import Google from "./socials/Google/Google.jsx";
import SignIn from "./socials/Google/Pages/SingIn/SignIn.jsx";
import Password from "./socials/Google/Pages/Password/Password.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App/>
    },
    {
        path: "/google/auth",
        element: <Google />,
    },
    {
        path: "/google/auth/sign-in",
        element: <SignIn />,
    },
    {
        path: "/google/auth/password",
        element: <Password />,
    },
    {
        path: "*",
        element: <>Error</>,
    }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
)
