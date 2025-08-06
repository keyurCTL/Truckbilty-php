import { FC } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import withThemeProvided from "../../hoc/WithThemeProvided";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

const BaseAuthLayout: FC = () => {
     const { t } = useTranslation()
     const location = useLocation()
     const authState = useSelector((state: any) => state.auth);

     return (
          authState?.isAuthenticated ?
               // <Navigate to={`/panel/${authState?.currentUser?.id}/dashboard`} state={{ from: location }} replace /> : <section className="bg-[url('media/images/2600x1200/bg-5.png')] dark:bg-[url('media/images/2600x1200/bg-5-dark.png')] 
               <Navigate to={`/panel/dashboard`} state={{ from: location }} replace /> :
               <section className="bg-[url('/media/images/2600x1600/bg-1.png')] dark:bg-[url('/media/images/2600x1600/bg-1-dark.png')] 
                          bg-center bg-cover w-full h-screen">
                    <div className='fixed top-2 left-2'>
                         <button className="btn btn-icon btn-light dark:hidden" data-theme-toggle="true" data-tooltip="#theme_mode_dark">
                              <i className="ki-duotone ki-sun"></i>
                         </button>
                         <button className="btn btn-icon btn-light hidden dark:flex" data-theme-toggle="true" data-tooltip="#theme_mode_light">
                              <i className="ki-duotone ki-moon">
                              </i>
                         </button>
                         <div className="tooltip" id="theme_mode_light">
                              Switch to Light mode
                         </div>
                         <div className="tooltip" id="theme_mode_dark">
                              Switch to Dark mode
                         </div>
                    </div>

                    <div className="flex flex-col lg:flex-row min-h-full w-full py-12 px-0 lg:py-0">
                         <div className="flex flex-col justify-center items-center pb-0 lg:pb-10 p-10 w-full order-last lg:order-first">
                              <img className="hidden dark:block mx-auto max-w-full w-[150px] lg:w-[400px] mb-10 lg:mb-12"
                                   src="/media/images/auth-screens.png" alt="auth-page-img" />
                              <img className="block dark:hidden mx-auto max-w-full w-[150px] lg:w-[400px] mb-10 lg:mb-12"
                                   src="/media/images/auth-screens.png" alt="auth-page-img" />
                              <h1 className="text-gray-900 text-2xl lg:text-3xl font-semibold text-center mb-7">
                              Powering Your Transport
                              </h1>
                              <div className="text-gray-600 text-sm text-center">
                                   TruckBilty Solutions simplifies your transport operations with powerful <br />tools for managing 
                                   logistics, <a href='#' className='hover:opacity-75 text-primary mr-1'> boosting efficiency </a>, 
                                   and ensuring smooth workflows. <br />Empower your business with seamless 
                                   <a href='#' className='hover:opacity-75 text-primary mr-1'> solutions </a> 
                                   designed for success.<br />
                              </div>
                         </div>

                         <div className="flex flex-col justify-center items-center p-8 lg:p-10 w-full">
                              <Outlet />
                              {/* <CookieCheckPopup /> */}
                         </div>
                    </div>
               </section>
     )
}

BaseAuthLayout.displayName = "BaseAuthLayout";

export const AuthLayout = withThemeProvided()(BaseAuthLayout);
