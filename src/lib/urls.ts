import { OptionsType, PageTypes } from "../hooks/useAppPaths";

const getPagePath = (page: PageTypes, options: OptionsType = {}) => {

  const landingBase = `/`;
  // const userBase = `/panel`;

  switch (page) {
    case "sign-in":
      return `${landingBase}/signin`;
    case "forgot-password":
      return `${landingBase}/forgot-password`;
    case "otp-signin":
      return `${landingBase}/otp-signin`;

    // case "roles":
    //   return `${userBase}/roles`;
    // case "create-role":
    //   return `${userBase}/roles/create`;
    // case "edit-role":
    //   return `${userBase}/roles/${options.roleId}/edit`;

    default:
      return "";
  }
};

const getPagePathName = (page: PageTypes) => {
  switch (page) {

    case "sign-in":
      return "Sign in";
    case "forgot-password":
      return "Add Roles List";
    // case "edit-role":
    //   return "Edit Roles List";

    default:
      return "";
  }
};

const URLS = {
  dashboardUrl: "/panel/dashboard",
  loginUrl: window.location.origin,
  logoutUrl: window.location.origin,
  redirectUrl: "/panel/dashboard",
  getPagePath,
  getPagePathName,
};

export default URLS;
