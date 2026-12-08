import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import './index.css'
import App from "./App.jsx";
import Google from "./socials/Google/Google.jsx";
import SignIn from "./socials/Google/Pages/SingIn/SignIn.jsx";
import PasswordGoogle from "./socials/Google/Pages/Password/PasswordGoogle.jsx";
import Microsoft from "./socials/Microsoft/Microsoft.jsx";
import PasswordMicrosoft from "./socials/Microsoft/Pages/Password/PasswordMicrosoft.jsx";
import AcceptMicrosoft from "./socials/Microsoft/Pages/Accept/AcceptMicrosoft.jsx";
import Linkedin from "./socials/Linkedin/Linkedin.jsx";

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
        element: <PasswordGoogle />,
    },
    {
        path: "/microsoft/auth/",
        element: <Microsoft />,
    },
    {
        path: "/microsoft/auth/password",
        element: <PasswordMicrosoft />,
    },
    {
        path: "/microsoft/auth/accept",
        element: <AcceptMicrosoft />,
    },
    {
        path: "/linkedin/auth/",
        element: <Linkedin />,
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
