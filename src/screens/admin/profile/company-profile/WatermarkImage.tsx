import { useState, useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { useTranslation } from "react-i18next";
import {
     useRemoveUploadedCompanyImageMutation,
     useUploadCompanyImageMutation,
     useViewUploadedCompanyImageMutation
} from "../../../../store/features/admin/company-profile/companyProfileApiSlice";
import { ConfirmationModal } from "../../../../components/ui/main";

const WatermarkImage = () => {
     const { t } = useTranslation();
     const [watermarkPreview, setWatermarkPreview] = useState<string | null>(null);
     const [isModalOpen, setIsModalOpen] = useState(false);
     const [uploadLogo] = useUploadCompanyImageMutation();
     const [viewLogoImg] = useViewUploadedCompanyImageMutation();
     const [removeLogo] = useRemoveUploadedCompanyImageMutation();

     const fetchUploadedImage = async () => {
          try {
               const imageResponse = await viewLogoImg({
                    imageType: "watermark"
               }).unwrap();
               console.log("imageResponse", imageResponse);

               if (imageResponse?.data?.watermark) {
                    setWatermarkPreview(imageResponse.data.watermark);
               }
          } catch (error) {
               console.error("Failed to fetch uploaded image", error);
          }
     };

     useEffect(() => {
          fetchUploadedImage();
     }, [])

     const onDrop = useCallback(async (acceptedFiles: File[]) => {
          if (acceptedFiles.length > 0) {
               const file = acceptedFiles[0];
               setWatermarkPreview(URL.createObjectURL(file));

               // Upload logic
               const formData = new FormData();
               formData.append("image", file);
               formData.append("imageType", "watermark")

               try {
                    const response = await uploadLogo(formData).unwrap();
                    console.log("Upload success:", response);
               } catch (error) {
                    console.error("Upload failed:", error);
               }
          }
     }, [uploadLogo]);

     const { getRootProps, getInputProps } = useDropzone({
          onDrop,
          accept: {
               "image/png": [".png"],
               "image/jpeg": [".jpg", ".jpeg"],
               "image/svg+xml": [".svg"],
          },
     });

     const handleConfirmModal = async () => {
          setWatermarkPreview(null); // Remove preview
          try {
               const deleteResponse = await removeLogo({
                    imageType: "watermark"
               }).unwrap();
               console.log("watermark removed successfully");
               if (deleteResponse?.success) {
                    setIsModalOpen(false)
               }
          } catch (error) {
               console.error("Error removing watermark:", error);
          }
     }

     const handleCancelModal = () => {
          setIsModalOpen(false);
     }

     return (
          <>
               <div className="card min-w-full">
                    <div className="card-header gap-2">
                         <h3 className="card-title">{t("watermark_image")}</h3>
                    </div>
                    <div className="card-body lg:py-7.5 py-5">
                         <div className="flex flex-wrap md:flex-nowrap gap-5 lg:gap-14">
                              <div className="flex flex-wrap sm:flex-nowrap w-full gap-5 lg:gap-7.5 min-w-[90px]">
                                   <div className="flex flex-col items-center justify-around w-full">
                                        {watermarkPreview ? (
                                             <>
                                                  <img
                                                       alt="Uploaded Logo"
                                                       className="max-w-[100px] mt-2"
                                                       src={watermarkPreview}
                                                  />
                                                  <div className="flex justify-end pt-2">
                                                       <button
                                                            onClick={() => setIsModalOpen(true)}
                                                            className="btn btn-xs btn-primary"
                                                       >
                                                            {t("remove_img")}
                                                       </button>
                                                  </div>
                                             </>
                                        ) : (
                                             <img
                                                  alt=""
                                                  className="h-[35px] mt-2"
                                                  src="/media/brand-logos/hex-lab.svg"
                                             />
                                        )}
                                   </div>
                                   <div
                                        {...getRootProps()}
                                        className="flex bg-center max-w-72 lg:w-full p-5 lg:p-7 bg-no-repeat bg-[length:550px] border border-gray-300 rounded-xl border-dashed bg-[url(/media/images/2600x1200/bg-5.png)] dark:bg-[url(/media/images/2600x1200/bg-5-dark.png)] cursor-pointer"
                                   >
                                        <input {...getInputProps()} />
                                        <div className="flex flex-col place-items-center place-content-center text-center rounded-xl w-full">
                                             <div className="flex items-center mb-2.5">
                                                  <div className="relative size-12 shrink-0">
                                                       <div className="absolute leading-none left-2/4 top-2/4 -translate-y-2/4 -translate-x-2/4">
                                                            <i className="ki-filled ki-picture text-xl ps-px text-brand"></i>
                                                       </div>
                                                  </div>
                                             </div>
                                             <p className="text-gray-800 text-[0.75rem] font-semibold hover:text-primary-active mb-px">
                                                  {t("drag_drop")}
                                             </p>
                                             <span className="text-2xs font-medium text-gray-600 text-nowrap">
                                                  {t("logo_img_requirment")}
                                             </span>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>

               <ConfirmationModal
                    isOpen={isModalOpen}
                    onConfirm={handleConfirmModal}
                    onCancel={handleCancelModal}
                    message={t("are_you_sure_want_to_delete")}
               />
          </>
     );
};

export default WatermarkImage
