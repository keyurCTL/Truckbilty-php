import { useEffect, useState } from "react";
import { FloatingLabelInput } from "../../../../components/ui/main";
import FloatingLabelTextarea from "../../../../components/ui/formElements/FloatingLabelTextarea/FloatingLabelTextarea";
import {
     useGetCompanyProfileQuery,
     useUpdateCompanyProfileMutation,
} from "../../../../store/features/admin/company-profile/companyProfileApiSlice";
import { useTranslation } from "react-i18next";
import { capitalize } from "../../../../lib/utils";
import StatusBadge from "./StatusBadge";

const GenralInfo = () => {
     const { t } = useTranslation();
     const [editMode, setEditMode] = useState(false);
     const [info, setInfo] = useState({
          company_name: "",
          member_id: "",
          tagline: "",
          riskline: "",
          letterhead: "",
          letterfoot: "",
     });
     const [errors, setErrors] = useState<{ [key: string]: string }>({});
     const [updateCompanyProfile] = useUpdateCompanyProfileMutation();
     const { data: companyProfile } = useGetCompanyProfileQuery("");

     useEffect(() => {
          if (companyProfile?.data) {
               const company = companyProfile.data;
               setInfo({
                    company_name: company.name || "",
                    member_id: company.member_id || "",
                    tagline: company.tagline || "",
                    riskline: company.riskline || "",
                    letterhead: company.letterhead || "",
                    letterfoot: company.letterfoot || "",
               });
          }
     }, [companyProfile]);

     const handleSave = async () => {
          setErrors({}); // Reset errors before submission
          try {
               await updateCompanyProfile({
                    name: info.company_name,
                    member_id: info.member_id,
                    tagline: info.tagline,
                    riskline: info.riskline,
                    letterhead: info.letterhead,
                    letterfoot: info.letterfoot,
               });
          } catch (error) {
               console.log("error", error);
               if (error?.data?.statusCode === 422 && error?.data?.data?.length) {
                    const fieldErrors: { [key: string]: string } = {};
                    error.data.data.forEach((err: { field: string; message: string }) => {
                         fieldErrors[err.field] = err.message;
                    });
                    setErrors(fieldErrors);
               }
          }
          setEditMode(false);
     };

     const handleUpdate = () => setEditMode(true);
     const handleCancel = () => setEditMode(false);

     return (
          <>
               <div className="card min-w-full">
                    <div className="card-header">
                         <h3 className="card-title">{t("general_info")}</h3>
                         <StatusBadge />
                    </div>

                    <div className="card-table scrollable-x-auto pb-3">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-1 p-4">
                              {Object.entries(info).map(([field, value]) => {
                                   const isTextarea = field === "letterhead" || field === "letterfoot";
                                   const label = field.replace("_", " ");

                                   return (
                                        <div key={field}>
                                             <div className="flex flex-row items-start justify-between gap-4 border-b border-gray-200 py-2">
                                                  <label className="text-gray-500 capitalize ps-3.5 text-sm font-medium min-w-[150px]">
                                                       {label}
                                                  </label>
                                                  <div className="flex-1">
                                                       {editMode ? (
                                                            <>
                                                                 {isTextarea ? (
                                                                      <FloatingLabelTextarea
                                                                           name={label}
                                                                           label={capitalize(field.replace(/_/g, " "))}
                                                                           value={value}
                                                                           onChange={(e) => setInfo({ ...info, [field]: e.target.value })}
                                                                      />
                                                                 ) : (
                                                                      <FloatingLabelInput
                                                                           label={capitalize(field.replace(/_/g, " "))}
                                                                           type="text"
                                                                           value={value}
                                                                           onChange={(e) => setInfo({ ...info, [field]: e.target.value })}
                                                                      />
                                                                 )}
                                                                 {errors[field] && (
                                                                      <p className="text-red-500 text-xs mt-1">{errors[field]}</p>
                                                                 )}
                                                            </>
                                                       ) : (
                                                            <p className="text-gray-800 text-sm whitespace-pre-wrap">{(value === "") ? "-" : value}</p>
                                                       )}
                                                  </div>
                                             </div>

                                        </div>
                                   );
                              })}
                         </div>

                         <div className="card-footer text-right justify-end px-4">
                              {editMode ? (
                                   <>
                                        <button className="btn btn-sm btn-light mr-2" onClick={handleCancel}>
                                             <i className="ki-filled ki-cross-square"></i> <span>{t("cancel")}</span>
                                        </button>
                                        <button className="btn btn-sm btn-primary" onClick={handleSave}>
                                             <i className="ki-filled ki-update-folder"></i> <span>{t("update")}</span>
                                        </button>
                                   </>
                              ) : (
                                   <button className="btn btn-sm btn-primary" onClick={handleUpdate}>
                                        <i className="ki-filled ki-notepad-edit"></i> <span>{t("edit")}</span>
                                   </button>
                              )}
                         </div>
                    </div>
               </div>
          </>
     );
};

export default GenralInfo;
