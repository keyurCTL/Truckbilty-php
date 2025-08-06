import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthLayout, DashboardLayout } from "./components/layouts/main";
import Loader from "./components/ui/common/Loading/Loading";
import NotFound from "./screens/NotFound";
// import ErrorElement from "./screens/auth/reset-password/ErrorElement";

const SignIn = lazy(() => import("./screens/auth/SignIn/SignIn"));
const ForgetPassword = lazy(() => import("./screens/auth/forgot-password/ForgotPassword"));
// const ResetPassword = lazy(() => import("./screens/auth/reset-password/ResetPassword"));
const OtpSignin = lazy(() => import("./screens/auth/otp-signin/OtpSignin"));

const Dashboard = lazy(() => import("./screens/admin/dashboard/Dashboard"));

import useAppPaths from "./hooks/useAppPaths";
import AuthenticatorSignin from "./screens/auth/authenticator-signin/AuthenticatorSignin";

// MASTERS
import Login from "./screens/auth/login/Login";

const RoutesProvider = () => {
  const { getPageRoute } = useAppPaths()

  const router = createBrowserRouter([{
    path: "/",
    element: <Suspense fallback={<Loader />}><AuthLayout /></Suspense>,
    children: [{
      index: true,
      element: <SignIn />
    },
    {
      path: getPageRoute("sign-in"),
      element: <Login />,
    },
    {
      path: getPageRoute("forgot-password"),
      element: <ForgetPassword />
    },
    {
      path: getPageRoute("otp-signin"),
      element: <OtpSignin />
    },
    {
      // path: "reset-password?token=:token",
      path: getPageRoute("reset-password"),
      // element: <ResetPassword />,
      // errorElement: <ErrorElement />
    },
    {
      path: getPageRoute("authenticator-signin"),
      element: <AuthenticatorSignin />,
    },
      // {
      //   path: getPageRoute("verify-authenticator-code"),
      //   element: <OtpProtectedRoute><VerifyAuthenticatorCode /></OtpProtectedRoute>
      // },
      // {
      //   path: "*",
      //   element: <NotFound />
      // }
    ]
  },
  {
    // path: "/panel/:userId/*",
    path: getPageRoute("user-panel-base"),
    element: <Suspense fallback={<Loader />}><DashboardLayout /></Suspense>,
    children: [
      {
        index: true,
        path: getPageRoute("dashboard"),
        element: <Dashboard />,
      },  
      {
        path: "*",
        element: <NotFound />
      }
    ],
    // errorElement: <ErrorElement />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
  ])

  return (
    <RouterProvider router={router} />
  )
}

export default RoutesProvider