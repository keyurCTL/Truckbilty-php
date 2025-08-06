import { useEffect, useState } from "react";
import { Checkbox, FloatingLabelInput } from "../../../../components/ui/main";
import { useGetCompanyProfileQuery, useUpdateCompanyProfileMutation } from "../../../../store/features/admin/company-profile/companyProfileApiSlice";
import { useTranslation } from "react-i18next";

const AccountInfo = () => {
     const { t } = useTranslation();
     const [editMode, setEditMode] = useState(false);
     const [info, setInfo] = useState({
          pan_no: "",
          tan_no: "",
          cin_no: "",
          isGST: false,
          gst_no: "",
     });
     const [errors, setErrors] = useState<{ [key: string]: string }>({});

     const [updateCompanyProfile] = useUpdateCompanyProfileMutation();
     const { data: companyProfile } = useGetCompanyProfileQuery("");

     useEffect(() => {
          if (companyProfile?.data) {
               const company = companyProfile.data;
               setInfo({
                    pan_no: company.pan_no || "",
                    tan_no: company.tan_no || "",
                    cin_no: company.cin_no || "",
                    isGST: company.isGST === 1, // Convert 1/0 to true/false
                    gst_no: company.gst_no || "",
               });
          }
     }, [companyProfile]);

     const handleSave = async () => {
          setErrors({}); // Reset errors before submission
          try {
               await updateCompanyProfile({
                    pan_no: info.pan_no,
                    tan_no: info.tan_no,
                    cin_no: info.cin_no,
                    isGST: info.isGST ? 1 : 0, // Convert true/false to 1/0
                    gst_no: info.gst_no,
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
          <div className="card min-w-full">
               <div className="card-header">
                    <h3 className="card-title">{t("account_info")}</h3>
               </div>
               <div className="card-table scrollable-x-auto pb-3">
                    <table className="table align-middle text-sm text-gray-500">
                         <tbody>
                              {Object.keys(info).map((field) => (
                                   <tr key={field}>
                                        <td className="py-2 capitalize w-[35%]">
                                             {field.replace(/_/g, " ")}
                                        </td>
                                        <td className="py-2 text-gray-700 text-sm w-[65%]">
                                             {editMode ? (
                                                  field === "isGST" ? (
                                                       // Switch for isGST
                                                       <label className="flex items-center space-x-2">
                                                            <Checkbox
                                                                 type="checkbox"
                                                                 label=""
                                                                 name=""
                                                                 controllerType="switch"
                                                                 checked={info.isGST}
                                                                 onChange={() =>
                                                                      setInfo((prev) => ({
                                                                           ...prev,
                                                                           isGST: !prev.isGST,
                                                                      }))
                                                                 }
                                                            />
                                                            <span>{info.isGST ? "Yes" : "No"}</span>
                                                       </label>
                                                  ) : (
                                                       <>
                                                            <FloatingLabelInput
                                                                 label={field.replace(/_/g, " ")}
                                                                 type="text"
                                                                 value={info[field]}
                                                                 disabled={field === "gst_no" && !info.isGST} // Disable gst_no if isGST is false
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
                                                  )
                                             ) : (
                                                  field === "isGST" ? (info.isGST ? "Yes" : "No") : <span>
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
     );
};

export default AccountInfo;
