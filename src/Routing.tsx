import { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Loader from "./components/ui/common/Loading/Loading";
import { AuthLayout, DashboardLayout } from "./components/layouts/main";
import useAppPaths from "./hooks/useAppPaths";
import ErrorElement from "./screens/ErrorElement";

// Lazy-loaded components
const Login = lazy(() => import("./screens/auth/login/Login"));
const Signup = lazy(() => import("./screens/auth/signup/Signup"));
const ForgotPassword = lazy(() => import("./screens/auth/forgot-password/ForgotPassword"));
const ResetPassword = lazy(() => import("./screens/auth/forgot-password/ResetPassword"));
const Dashboard = lazy(() => import("./screens/admin/dashboard/Dashboard"));
const UserProfile = lazy(() => import("./screens/admin/profile/user-profile/UserProfile"));
const CompanyProfile = lazy(() => import("./screens/admin/profile/company-profile/CompanyProfile"));
const NotFound = lazy(() => import("./screens/NotFound"));
const AccountSettings = lazy(() => import("./screens/admin/profile/account/AccountSettings"));
const Branch = lazy(() => import("./screens/admin/profile/branch/Branch"));
const SubscriptionPlans = lazy(() => import("./screens/admin/subscription/SubscriptionPlans"));
const PaymentHistory = lazy(() => import("./screens/admin/subscription/PaymentHistory"));
const Settings = lazy(() => import("./screens/admin/settings/Settings"));
const UnitsList = lazy(() => import("./screens/admin/masters/units/list/UnitsList"));

const Routing = () => {
  const { getPageRoute } = useAppPaths();

  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayout />,
      errorElement: <ErrorElement />, // Error handling applied
      children: [
        { index: true, element: <Login /> },
        { path: getPageRoute("sign-in"), element: <Login /> },
        { path: getPageRoute("sign-up"), element: <Signup /> },
        { path: getPageRoute("forgot-password"), element: <ForgotPassword /> },
        { path: getPageRoute("reset-password"), element: <ResetPassword /> },
      ],
    },
    {
      path: getPageRoute("user-panel-base"),
      element: <DashboardLayout />,
      errorElement: <ErrorElement />,
      children: [
        { index: true, element: <Dashboard /> },
        { path: getPageRoute("dashboard"), element: <Dashboard /> },
        { path: getPageRoute("my-profile"), element: <UserProfile /> },
        { path: getPageRoute("company-profile"), element: <CompanyProfile /> },
        { path: getPageRoute("account-settings"), element: <AccountSettings /> },
        { path: getPageRoute("branch"), element: <Branch /> },
        { path: getPageRoute("subscriptions"), element: <SubscriptionPlans /> },
        { path: getPageRoute("payment-history"), element: <PaymentHistory /> },
        { path: getPageRoute("settings"), element: <Settings /> },
        { path: getPageRoute("units"), element: <UnitsList /> },
        // { path: getPageRoute("subscription-plan") }
      ],
    },
    {
      path: "*",
      element: <NotFound />,
    },
  ]);

  return (
    <Suspense fallback={<Loader />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default Routing;
