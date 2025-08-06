import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";
import { useRemoveUploadedImageMutation, useUploadImageMutation, useViewUploadedImageMutation } from "../../../../store/features/admin/profile/profileApiSlice";
import { dataURLtoFile } from "../../../../lib/utils";
import { Button, ConfirmationModal } from "../../../../components/ui/main";

const UserSignature = () => {
     const { t } = useTranslation();
     const sigCanvas = useRef<SignatureCanvas>(null);
     const [signatureImg, setSignatureImg] = useState<string | null>(null);
     const [signatureImgUrl, setSignatureImgUrl] = useState<string | null>(null);
     const [isModalOpen, setIsModalOpen] = useState(false);
     const [isUploading, setIsUploading] = useState(false); // Track upload state
     const [imageUpload] = useUploadImageMutation();
     const [viewUploadedImage] = useViewUploadedImageMutation();
     const [removeUploadedImage] = useRemoveUploadedImageMutation();

     const fetchSignImg = async () => {
          try {
               const imageResponse = await viewUploadedImage({
                    imageType: "sign"
               }).unwrap()
               console.log("imageResponse", imageResponse);

               if (imageResponse?.data?.sign) {
                    console.log("sign img", imageResponse?.data?.sign);
                    setSignatureImgUrl(imageResponse?.data?.sign)
               }
          } catch (error) {
               console.log("error", error);
          }
     }

     useEffect(() => {
          fetchSignImg();
     }, [])

     // Save Signature as Base64 & Upload
     const handleSaveAndUpload = async () => {
          if (!sigCanvas.current || sigCanvas.current.isEmpty()) {
               setIsUploading(false)
               return;
          }
          const dataUrl = sigCanvas.current.toDataURL();
          setSignatureImg(dataUrl);
          // Upload the signature after saving
          await uploadSign(dataUrl);
     };

     // Convert Base64 to File & Upload
     const uploadSign = async (base64Image: string) => {
          setIsUploading(true); // Start upload state

          const file = dataURLtoFile(base64Image, "signature.png");
          if (!file) {
               alert("Failed to convert signature");
               setIsUploading(false);
               return;
          }

          const formData = new FormData();
          formData.append("image", file);
          formData.append("imageType", "sign");

          try {
               const response = await imageUpload(formData).unwrap();
               console.log(response, "Sign Upload Response");
               //   alert("Signature uploaded successfully!");
          } catch (error) {
               console.error("Upload failed", error);
          } finally {
               setIsUploading(false); // Reset upload state
          }
     };

     // Clear Signature
     const handleCancel = () => {
          sigCanvas.current?.clear();
          setSignatureImg(null);
     };

     // Delete And ReDraw 
     const handleDeleteAndRedraw = async () => {
          try {
               const deleteResponse = await removeUploadedImage({ imageType: "sign" }).unwrap();
               setSignatureImgUrl(null);
               sigCanvas.current?.clear();
               setSignatureImg(null);
               if (deleteResponse?.success) {
                    setIsModalOpen(false)
               }
          } catch (error) {
               console.error("Error deleting signature:", error);
          }
     };

     const handleCancelModal = () => {
          setIsModalOpen(false);
     }

     return (
          <>
               <div className="card min-w-full">
                    <div className="card-header">
                         <h3 className="card-title">{t("user_signature")}</h3>
                    </div>
                    <div className="card-table scrollable-x-auto pb-3">
                         <p className="font-normal text-sm ms-7 mt-2">{t("draw_sign")}</p>
                         <div className="border-2 border-solid border-gray-300 rounded-md h-[200px] mx-7 my-2">
                              {signatureImgUrl ?
                                   <img src={signatureImgUrl} alt="Signature" className="w-full h-full object
                         cover" /> :
                                   <SignatureCanvas
                                        ref={sigCanvas}
                                        penColor="black"
                                        canvasProps={{ width: 500, height: 200, className: "sigCanvas" }}
                                   />}
                         </div>
                         <div className="card-footer text-right justify-end">
                              {signatureImgUrl ? (
                                   <Button
                                        className="btn btn-sm btn-primary mr-2 w-[unset]"
                                        onClick={() => setIsModalOpen(true)}
                                   >
                                        {t("delete_and_redraw")}
                                   </Button>
                              ) : (
                                   <>
                                        <Button className="btn btn-sm btn-light mr-2 w-[unset]" onClick={handleCancel}>
                                             <i className="ki-filled ki-cross-square"></i> <span>{t("cancel")}</span>
                                        </Button>
                                        <Button
                                             className="btn btn-sm btn-primary mr-2 w-[unset]"
                                             onClick={handleSaveAndUpload}
                                             disabled={isUploading}
                                        >
                                             {isUploading ? t("uploading") : signatureImg ? t("upload") : t("save")}
                                        </Button>
                                   </>
                              )}
                         </div>
                    </div>
               </div>

               <ConfirmationModal
                    isOpen={isModalOpen}
                    onConfirm={handleDeleteAndRedraw}
                    onCancel={handleCancelModal}
                    message={t("are_you_sure_want_to_delete")}
               />
          </>
     );
};

export default UserSignature;
