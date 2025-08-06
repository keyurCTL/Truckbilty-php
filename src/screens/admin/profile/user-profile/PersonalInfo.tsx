import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { ConfirmationModal, FloatingLabelInput } from "../../../../components/ui/main";
import {
     useGetProfileQuery,
     useRemoveUploadedImageMutation,
     useUpdateUserProfileMutation,
     useUploadImageMutation,
     useViewUploadedImageMutation,
} from "../../../../store/features/admin/profile/profileApiSlice";
import { useTranslation } from "react-i18next";

const PersonalInfo = () => {
     const { t } = useTranslation();
     const [profileImage, setProfileImage] = useState<string | null>(null);
     const [editMode, setEditMode] = useState(false);
     const [isModalOpen, setIsModalOpen] = useState(false);
     const [errors, setErrors] = useState<{ [key: string]: string }>({});

     const { data: dataProfile } = useGetProfileQuery(null, {
          refetchOnMountOrArgChange: true,
     });

     const [info, setInfo] = useState({
          first_name: "",
          last_name: "",
          email: "",
          mobile: "",
     });

     const [updateUser] = useUpdateUserProfileMutation();
     const [imageUpload] = useUploadImageMutation();
     const [viewUploadedImage] = useViewUploadedImageMutation();
     const [removeUploadedImage] = useRemoveUploadedImageMutation();

     const fetchUploadedImage = async () => {
          try {
               const imageResponse = await viewUploadedImage({
                    imageType: "profile"
               }).unwrap();
               console.log("imageResponse", imageResponse);

               if (imageResponse?.data?.profile) {
                    setProfileImage(imageResponse.data.profile);
               }
          } catch (error) {
               console.error("Failed to fetch uploaded image", error);
          }
     };

     useEffect(() => {
          if (dataProfile?.data?.profile) {
               const userProfile = dataProfile.data.profile;
               setInfo({
                    first_name: userProfile.first_name || "",
                    last_name: userProfile.last_name || "",
                    email: userProfile.email || "",
                    mobile: userProfile.mobile || "",
               });

               // ✅ Set the initial profile image if available
               if (userProfile.profile_image) {
                    setProfileImage(userProfile.profile_image);
               }
          }

          fetchUploadedImage();
     }, [dataProfile]);

     const handleUpdate = () => setEditMode(true);
     const handleCancel = () => setEditMode(false);

     const handleSave = async () => {
          setErrors({}); // Reset errors before submission
          try {
               const updateResponse = await updateUser({
                    first_name: info.first_name,
                    last_name: info.last_name,
                    email: info.email,
               }).unwrap(); // Ensure we get the actual response
               console.log("updateResponse", updateResponse);
               setEditMode(false);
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
     };

     const { getRootProps, getInputProps } = useDropzone({
          accept: { "image/jpeg": [], "image/png": [] },
          multiple: false,
          onDrop: (files) => {
               if (files.length > 0) {
                    const file = files[0];
                    // ✅ Set temporary preview
                    setProfileImage(URL.createObjectURL(file));
                    // ✅ Upload the image
                    handleUpload(file);
               }
          },
     });

     async function handleUpload(file) {
          if (!file) {
               console.error("No file to upload");
               return;
          }
          const formData = new FormData();
          formData.append("image", file);
          formData.append("imageType", "profile");
          try {
               const response = await imageUpload(formData).unwrap(); // Use `.unwrap()` to extract the response
               console.log(response, "Upload Response");
          } catch (error) {
               console.error("Upload failed", error);
          }
     }

     const handleDeleteModal = async () => {
          try {
               const deleteResponse = await removeUploadedImage({ imageType: "profile" }).unwrap();
               setProfileImage(null);
               if (deleteResponse?.success) {
                    setIsModalOpen(false)
               }
          } catch (error) {
               console.error("Error deleting signature:", error);
          }
     }

     const handleCancelModal = () => {
          setIsModalOpen(false);
     }

     return (
          <>
               <div className="card min-w-full">
                    <div className="card-header">
                         <h3 className="card-title">{t("personal_info")}</h3>
                    </div>
                    <div className="card-table scrollable-x-auto pb-3">
                         <table className="table align-middle text-sm text-gray-500">
                              <tbody>
                                   <tr>
                                        <td className="py-2 min-w-28">{t("photo")} </td>
                                        <td className="py-2 text-gray-600 min-w-32 text-2sm">
                                             {t("photo_requirement")}
                                        </td>
                                        <td className="py-2 text-center">
                                             <div className="flex justify-center items-center">
                                                  <button
                                                       className="btn btn-icon btn-icon-xs btn-info shadow-default absolute z-1 size-5 top-2 end-7 rounded-full"
                                                       onClick={() => setIsModalOpen(true)}
                                                  >
                                                       <i className="ki-filled ki-cross"></i>
                                                  </button>
                                                  <div
                                                       {...getRootProps()}
                                                       className="w-16 h-16 cursor-pointer rounded-full border-2 border-info flex items-center justify-center bg-cover bg-center"
                                                       style={{
                                                            backgroundImage: `url(${profileImage || "/media/avatars/blank.png"})`,
                                                       }}
                                                  >
                                                       <input {...getInputProps()} className="hidden" />
                                                       <img
                                                            src={profileImage || "/media/avatars/blank.png"}
                                                            alt="Profile"
                                                            className="w-full h-full rounded-full object-cover"
                                                       />
                                                  </div>
                                             </div>
                                        </td>
                                   </tr>
                                   {Object.keys(info).map((field) => (
                                        <tr key={field}>
                                             <td className="py-2 capitalize w-[35%]">
                                                  {field.replace("_", " ")}
                                             </td>
                                             <td className="py-2 text-gray-700 text-sm w-[65%]">
                                                  {editMode && field !== "mobile" ? (
                                                       <>
                                                            <FloatingLabelInput
                                                                 label={field.replace("_", " ")}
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
                                                       info[field]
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

               <ConfirmationModal
                    isOpen={isModalOpen}
                    onConfirm={handleDeleteModal}
                    onCancel={handleCancelModal}
                    message={t("are_you_sure_want_to_delete")}
               />
          </>
     );
};

export default PersonalInfo;
