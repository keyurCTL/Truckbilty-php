import { useTranslation } from "react-i18next";
import { CustomLink, WrapperComponent } from "../../../../components/ui/main"
import useAppPaths from "../../../../hooks/useAppPaths"
import Branding from "./Branding";
import GenralInfo from "./GenralInfo"
import BankInfo from "./BankInfo";
import AddressInfo from "./AddressInfo";
import ContactInfo from "./ContactInfo";
import AccountInfo from "./AccountInfo";
import CompanySettings from "./CompanySettings";
import WatermarkImage from "./WatermarkImage";
import { useGetCompanyLicenceQuery, useGetCompanyProfileQuery } from "../../../../store/features/admin/company-profile/companyProfileApiSlice";
import ErrorElement from "./ErrorElement";
import { useState } from "react";
import StatusBadge from "./StatusBadge";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import BiltySettings from "./bilty-settings/BiltySettings";

const CompanyProfile = () => {
     const { t } = useTranslation();
     const { getPagePath } = useAppPaths();
     // Manage active tab state
     const [activeTab, setActiveTab] = useState("general_info");

     type APIError = {
          statusCode: number;
          statusMessage: string;
     };

     const { error: companyProfileError } = useGetCompanyProfileQuery("");
     const { data: companyLicenceData } = useGetCompanyLicenceQuery("");
     console.log("companyLicence", companyLicenceData);
     const companyLicence = companyLicenceData?.data;

     const isFetchBaseQueryError = (error: any): error is FetchBaseQueryError => {
          return error && typeof error === 'object' && 'data' in error;
     };

     return (
          <WrapperComponent title={t("company_profile")}>
               <main className="grow content pt-5" id="content" role="content">
                    {/* begin: container */}
                    <div className="container-fixed" id="content_container">
                    </div>
                    {/* end: container */}
                    <div className="flex flex-nowrap items-center lg:items-end justify-between border-b border-b-gray-200 dark:border-b-coal-100 gap-6 mb-5 lg:mb-8">
                         {/* begin: container */}
                         <div className="container-fixed">
                              <div className="grid">
                                   <div className="scrollable-x-auto">
                                        <div className="menu gap-3" data-menu="true">
                                             <div className="menu-item border-b-2 border-b-transparent menu-item-active:border-b-primary menu-item-here:border-b-primary">
                                                  <CustomLink to={getPagePath("my-profile")} className="menu-link gap-1.5 pb-2 lg:pb-4 px-2" >
                                                       <span className="menu-title text-nowrap font-medium text-sm text-gray-700 menu-item-active:text-primary menu-item-active:font-semibold menu-item-here:text-primary menu-item-here:font-semibold menu-item-show:text-primary menu-link-hover:text-primary">
                                                            {t("title_my_profile")}
                                                       </span>
                                                  </CustomLink>
                                             </div>
                                             <div className="menu-item border-b-2 border-b-transparent menu-item-active:border-b-primary menu-item-here:border-b-primary active">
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
                    {isFetchBaseQueryError(companyProfileError) && companyProfileError.data ? (
                         <ErrorElement
                              statusCode={(companyProfileError.data as APIError).statusCode}
                              errorMessage={(companyProfileError.data as APIError).statusMessage}
                         />
                    ) :
                         (
                              <>
                                   <div className="container-fixed">
                                        <div className="flex flex-wrap items-center  justify-between gap-5 pb-2">
                                             <div className="flex flex-col justify-center gap-2">
                                                  <h1 className="text-xl font-semibold leading-none text-gray-900">
                                                       {t("company_profile")}
                                                  </h1>
                                                  <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
                                                       Central Hub for Personal Customization
                                                  </div>
                                             </div>
                                             <div className="flex items-center gap-2.5">
                                                  {/* <StatusBadge /> */}
                                                  <div className="card p-3 lg:p-5 lg:pt-5 border border-gray-400 rounded-lg shadow-sm w-full">
                                                       <div className="flex flex-col gap-4">
                                                            <div className="flex flex-col gap-3">
                                                                 <span className="text-base font-medium text-center leading-none text-gray-900">
                                                                      {t("company_licence_info")}
                                                                 </span>
                                                                 <div className="flex flex-row gap-10 items-center">
                                                                      <div className="flex items-center gap-1">
                                                                           <span className="text-sm font-medium text-gray-500">{t("validity")}:</span>
                                                                           <span className="text-sm font-medium text-gray-700">{companyLicence?.validity}</span>
                                                                      </div>
                                                                      <div className="flex items-center gap-1">
                                                                           <span className="text-sm font-medium text-gray-500">{t("licence_message")}:</span>
                                                                           <span className="text-sm font-medium text-gray-700">{companyLicence?.message}</span>
                                                                      </div>
                                                                 </div>
                                                            </div>
                                                       </div>
                                                  </div>
                                             </div>
                                        </div>
                                   </div>
                                   <div className="container-fixed">
                                        {/* Tab Navigation */}
                                        <div className="tabs mb-5">
                                             <button
                                                  className={`tab ${activeTab === "general_info" ? "active" : ""}`}
                                                  onClick={() => setActiveTab("general_info")}
                                             >
                                                  {t("general_info")}
                                             </button>
                                             <button
                                                  className={`tab ${activeTab === "communication_details" ? "active" : ""}`}
                                                  onClick={() => setActiveTab("communication_details")}
                                             >
                                                  {t("communication_details")}
                                             </button>
                                             <button
                                                  className={`tab ${activeTab === "account_info" ? "active" : ""}`}
                                                  onClick={() => setActiveTab("account_info")}
                                             >
                                                  {t("account_info")}
                                             </button>
                                             <button
                                                  className={`tab ${activeTab === "logo_watermark" ? "active" : ""}`}
                                                  onClick={() => setActiveTab("logo_watermark")}
                                             >
                                                  {t("logo_watermark")}
                                             </button>
                                             <button
                                                  className={`tab ${activeTab === "bilty_settings" ? "active" : ""}`}
                                                  onClick={() => setActiveTab("bilty_settings")}
                                             >
                                                  {t("bilty_settings")}
                                             </button>
                                             <button
                                                  className={`tab ${activeTab === "invoice_settings" ? "active" : ""}`}
                                                  onClick={() => setActiveTab("invoice_settings")}
                                             >
                                                  {t("invoice_settings")}
                                             </button>
                                        </div>

                                        {/* Tab Content */}
                                        {activeTab === "general_info" && (
                                             <div>
                                                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 lg:gap-7.5">
                                                       <div className="col-span-3">
                                                            <GenralInfo />
                                                       </div>
                                                       {/* <div className="col-span-2">
                                                            <Branding />
                                                       </div> */}
                                                  </div>
                                             </div>
                                        )}

                                        {activeTab === "communication_details" && (
                                             <div>
                                                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 lg:gap-7.5">
                                                       <AddressInfo />
                                                       <ContactInfo />
                                                  </div>
                                             </div>
                                        )}

                                        {activeTab === "account_info" && (
                                             <div>
                                                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 lg:gap-7.5">
                                                       <AccountInfo />
                                                       <BankInfo />
                                                  </div>
                                             </div>
                                        )}

                                        {activeTab === "logo_watermark" && (
                                             <div>
                                                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 lg:gap-7.5">
                                                       <Branding />
                                                       <WatermarkImage />
                                                  </div>
                                             </div>
                                        )}

                                        {activeTab === "bilty_settings" && (
                                             <div>
                                                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 lg:gap-7.5">
                                                       <div className="col-span-3">
                                                            <BiltySettings />
                                                       </div>
                                                  </div>
                                             </div>
                                        )}

                                        {activeTab === "invoice_settings" && (
                                             <div>
                                                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 lg:gap-7.5">
                                                       
                                                  </div>
                                             </div>
                                        )}
                                   </div>
                              </>
                         )}
                    {/* end: container */}
               </main>
          </WrapperComponent>
     )
}

export default CompanyProfile
