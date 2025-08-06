import { useMemo } from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

// ROUTING RELATED RESOURCES
export type OptionsType = {
    userId?: string,
    roleId?: string,
    token?: string,
    unitId?: string,
}

export type PageTypes =
    | "landing"
    | "auth-base"
    | "user-panel-base"
    | "sign-in"
    | "sign-up"
    | "forgot-password"
    | "reset-password"
    | "otp-signin"
    | "authenticator-signin"
    | "verify-authenticator-code"
    | "dashboard"
    | "my-profile"
    | "company-profile"
    | "account-settings"
    | "branch"
    | "subscriptions"
    | "payment-history"
    | "settings"
    | "units"


const useAppPaths = () => {
    const { t } = useTranslation()
    const { isAuthenticated } = useSelector((state: any) => state.auth)
    const landingBase = "/landing";
    const authBase = "/auth";
    const userBase = "/panel";
    const mastersBase = `${userBase}/masters`;

    const getPageRoute = useMemo(
        () => (page: PageTypes) => {
            switch (page) {
                case "landing":
                    return `/landing/`;
                case "auth-base":
                    return `/auth/`;
                case "sign-in":
                    return `/auth/signin`;
                case "sign-up":
                    return `/auth/signup`;
                case "forgot-password":
                    return `/auth/forgot-password`;
                case "otp-signin":
                    return `/auth/otp-signin`;
                case "authenticator-signin":
                    return `/auth/authenticator-signin`;
                case "reset-password":
                    return `/auth/reset-password/:token`;

                case "user-panel-base":
                    return `/panel/`;
                case "dashboard":
                    return `/panel/dashboard`;
                case "my-profile":
                    return `/panel/my-profile`;
                case "company-profile":
                    return `/panel/company-profile`;
                case "account-settings":
                    return `/panel/account-settings`;
                case "branch":
                    return `/panel/branch`;
                case "subscriptions":
                    return `/panel/subscriptions`;
                case "payment-history":
                    return `/panel/payment-history`;
                case "settings":
                    return `/panel/settings`;

                // MASTERS
                // UNITS
                case "units":
                    return `/panel/masters/units`;

                default:
                    return "";
            }
        },
        [landingBase, userBase, authBase]
    );

    const getPagePath = useMemo(
        () => (page: PageTypes, options: OptionsType = {}) => {
            switch (page) {
                case "landing":
                    return `${landingBase}/`;
                case "auth-base":
                    return `${authBase}/`;
                case "sign-in":
                    return `${authBase}/signin`;
                case "sign-up":
                    return `${authBase}/signup`;
                case "forgot-password":
                    return `${authBase}/forgot-password`;
                case "otp-signin":
                    return `${authBase}/otp-signin`;
                case "authenticator-signin":
                    return `${authBase}/authenticator-signin`;
                case "reset-password":
                    return `${authBase}/reset-password/${options.token}`;

                case "user-panel-base":
                    return `${userBase}/`;
                case "dashboard":
                    return `${userBase}/dashboard`;
                case "my-profile":
                    return `${userBase}/my-profile`;
                case "company-profile":
                    return `${userBase}/company-profile`;
                case "account-settings":
                    return `${userBase}/account-settings`;
                case "branch":
                    return `${userBase}/branch`;
                case "subscriptions":
                    return `${userBase}/subscriptions`;
                case "payment-history":
                    return `${userBase}/payment-history`;
                case "settings":
                    return `${userBase}/settings`;

                // UNITS
                case "units":
                    return `${mastersBase}/units`;

                default:
                    return "";
            }
        },
        [landingBase, userBase, authBase]
    );

    const getPagePathName = useMemo(
        () => (page: PageTypes) => {
            switch (page) {
                case "sign-in":
                    return "Sign in";
                case "forgot-password":
                    return "Forgot Password";

                default:
                    return "";
            }
        },
        []
    );

    return {
        dashboardUrl: `${userBase}/dashboard`,
        loginUrl: window.location.origin,
        logoutUrl: window.location.origin,
        redirectUrl: isAuthenticated ? getPagePath("dashboard") : getPagePath("sign-in"),
        getPageRoute,
        getPagePath,
        getPagePathName,
    };
};

export default useAppPaths;
