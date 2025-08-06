import { useEffect, useState } from "react";
import { FloatingLabelInput } from "../../../../components/ui/main";
import { useGetCompanyProfileQuery, useUpdateCompanyProfileMutation } from "../../../../store/features/admin/company-profile/companyProfileApiSlice";
import { useTranslation } from "react-i18next";

const AddressInfo = () => {
     const { t } = useTranslation();
     const [editMode, setEditMode] = useState(false);
     const [info, setInfo] = useState({
          address: "",
          landmark: "",
          city: "",
          district: "",
          state: "",
          pincode: "",
     });
     const [errors, setErrors] = useState<{ [key: string]: string }>({});
     const [updateCompanyProfile] = useUpdateCompanyProfileMutation();
     const { data: companyProfile } = useGetCompanyProfileQuery("");
     console.log("companyProfile", companyProfile);

     useEffect(() => {
          if (companyProfile?.data) {
               const comoany = companyProfile.data;
               setInfo({
                    address: comoany.address || "",
                    landmark: comoany.landmark || "",
                    city: comoany.city || "",
                    district: comoany.district || "",
                    state: comoany.statename || "",
                    pincode: comoany.pincode || "",
               });
          }
     }, [companyProfile]);

     const handleSave = async () => {
          setErrors({}); // Reset errors before submission
          try {
               await updateCompanyProfile({
                    address: info.address,
                    landmark: info.landmark,
                    city: info.city,
                    district: info.district,
                    statename: info.state,
                    pincode: info.pincode,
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
                         <h3 className="card-title">
                              {t("address_details")}
                         </h3>
                    </div>
                    <div className="card-table scrollable-x-auto pb-3">
                         <table className="table align-middle text-sm text-gray-500" id="general_info_table">
                              <tbody>
                                   {Object.keys(info).map((field) => (
                                        <tr key={field}>
                                             <td className="!py-2.5 capitalize w-[35%]">
                                                  {field.replace(/_/g, " ")}
                                             </td>
                                             <td className="!py-1 text-gray-700 text-sm w-[65%]">
                                                  {editMode ? (
                                                       <>
                                                            <FloatingLabelInput
                                                                 label={field.replace(/_/g, " ")}
                                                                 type="text"
                                                                 value={info[field]}
                                                                 onChange={(e) =>
                                                                      setInfo({ ...info, [field]: e.target.value })
                                                                 }
                                                            />
                                                            {/* Show error if exists */}
                                                            {errors[field] && (
                                                                 <p className="text-red-500 text-xs mt-1">
                                                                      {errors[field]}
                                                                 </p>
                                                            )}
                                                       </>
                                                  ) : (
                                                       <span>
                                                            {(info[field] === "") ? "-" : info[field]}
                                                       </span>
                                                  )}
                                             </td>
                                        </tr>
                                   ))}
                              </tbody>
                         </table>
                         <div className="card-footer text-right justify-end">
                              {editMode ? (
                                   <>
                                        <button
                                             className="btn btn-sm btn-light mr-2"
                                             onClick={handleCancel}
                                        >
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
     )
}

export default AddressInfo
