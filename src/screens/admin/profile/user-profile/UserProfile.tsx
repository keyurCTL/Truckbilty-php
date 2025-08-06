import { useTranslation } from "react-i18next"
import { CustomLink, WrapperComponent } from "../../../../components/ui/main"
import PersonalInfo from "./PersonalInfo"
import AuthMethod from "./AuthMethod"
import UserSignature from "./UserSignature"
import useAppPaths from "../../../../hooks/useAppPaths"
import MySubscription from "./MySubscription"

const UserProfile = () => {
     const { t } = useTranslation()
     const { getPagePath } = useAppPaths();

     return (
          <WrapperComponent title={t("title_my_profile")}>
               <main className="grow content pt-5" id="content" role="content">
                    {/* begin: container */}
                    <div className="container-fixed" id="content_container">
                    </div>
                    {/* end: container */}
                    <div className="flex flex-nowrap items-center lg:items-end justify-between border-b border-b-gray-200 dark:border-b-coal-100 gap-6 mb-5 lg:mb-10">
                         {/* begin: container */}
                         <div className="container-fixed">
                              <div className="grid">
                                   <div className="scrollable-x-auto">
                                        <div className="menu gap-3" data-menu="true">
                                             <div className="menu-item border-b-2 border-b-transparent menu-item-active:border-b-primary menu-item-here:border-b-primary active">
                                                  <CustomLink to={getPagePath("my-profile")} className="menu-link gap-1.5 pb-2 lg:pb-4 px-2">
                                                       <span className="menu-title text-nowrap font-medium text-sm text-gray-700 menu-item-active:text-primary menu-item-active:font-semibold menu-item-here:text-primary menu-item-here:font-semibold menu-item-show:text-primary menu-link-hover:text-primary">
                                                            {t("title_my_profile")}
                                                       </span>
                                                  </CustomLink>
                                             </div>
                                             <div className="menu-item border-b-2 border-b-transparent menu-item-active:border-b-primary menu-item-here:border-b-primary">
                                                  <CustomLink to={getPagePath("company-profile")} className="menu-link gap-1.5 pb-2 lg:pb-4 px-2">
                                                       <span className="menu-title text-nowrap font-medium text-sm text-gray-700 menu-item-active:text-primary menu-item-active:font-semibold menu-item-here:text-primary menu-item-here:font-semibold menu-item-show:text-primary menu-link-hover:text-primary">
                                                            {t("company_profile")}
                                                       </span>
                                                  </CustomLink>
                                             </div>
                                             <div className="menu-item border-b-2 border-b-transparent menu-item-active:border-b-primary menu-item-here:border-b-primary">
                                                  <CustomLink to={getPagePath("account-settings")} className="menu-link gap-1.5 pb-2 lg:pb-4 px-2">
                                                       <span className="menu-title text-nowrap font-medium text-sm text-gray-700 menu-item-active:text-primary menu-item-active:font-semibold menu-item-here:text-primary menu-item-here:font-semibold menu-item-show:text-primary menu-link-hover:text-primary">
                                                            {t("account_settings")}
                                                       </span>
                                                  </CustomLink>
                                             </div>
                                             <div className="menu-item border-b-2 border-b-transparent menu-item-active:border-b-primary menu-item-here:border-b-primary">
                                                  <CustomLink to={getPagePath("branch")} className="menu-link gap-1.5 pb-2 lg:pb-4 px-2">
                                                       <span className="menu-title text-nowrap font-medium text-sm text-gray-700 menu-item-active:text-primary menu-item-active:font-semibold menu-item-here:text-primary menu-item-here:font-semibold menu-item-show:text-primary menu-link-hover:text-primary">
                                                            {t("title_branch")}
                                                       </span>
                                                  </CustomLink>
                                             </div>
                                        </div>
                                   </div>
                              </div>
                         </div>
                         {/* end: container */}
                    </div>
                    {/* begin: container */}
                    <div className="container-fixed">
                         <div className="flex flex-wrap items-center lg:items-end justify-between gap-5 pb-7.5">
                              <div className="flex flex-col justify-center gap-2">
                                   <h1 className="text-xl font-semibold leading-none text-gray-900">
                                        User Profile
                                   </h1>
                                   <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
                                        Central Hub for Personal Customization
                                   </div>
                              </div>
                              <div className="flex items-center gap-2.5">
                                   
                              </div>
                         </div>
                    </div>
                    {/* end: container */}
                    {/* begin: container */}
                    <div className="container-fixed">
                         {/* begin: grid */}
                         <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 lg:gap-7.5">
                              <div className="col-span-1">
                                   <div className="grid gap-5 lg:gap-7.5">
                                        <PersonalInfo />
                                        <AuthMethod />
                                   </div>
                              </div>
                              <div className="col-span-1">
                                   <div className="grid gap-5 lg:gap-7.5">
                                        <MySubscription />
                                        <UserSignature />
                                   </div>
                              </div>
                         </div>
                         {/* end: grid */}
                    </div>
                    {/* end: container */}
               </main>
          </WrapperComponent>
     )
}

export default UserProfile
