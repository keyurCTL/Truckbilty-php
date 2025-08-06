import { Button, CheckboxConfirmation } from "../../../../components/ui/main";
import { useSelector } from "react-redux";
import { useGenrateQrCodeMutation, useGetAuthMethodsQuery, useUpdateAuthMethodMutation } from "../../../../store/features/auth/authApiSlice";
import { useTranslation } from "react-i18next";
import TwoFaQrCode from "./TwoFaQrCode";
import { useState } from "react";

const AuthMethod = () => {
     const { t } = useTranslation();
     const [isTwoFaModalOpen, setIsTwoFaModalOpen] = useState(false);
     const [qrCodeImg, setQrCodeImg] = useState("");
     const [secretKey, setSecretKey] = useState("");
     const authState = useSelector((state: any) => state.auth);
     const identityMethod = authState?.identityMethod; // Current active method

     console.log("identityMethod", identityMethod);

     // Fetch authentication methods from API
     const { data: authenticationMethods, isLoading } = useGetAuthMethodsQuery("");
     const [updateAuthMethod] = useUpdateAuthMethodMutation();
     const [genrateQrCode] = useGenrateQrCodeMutation();

     console.log("authenticationMethods", authenticationMethods);

     // Convert API response to an array
     const authMethodsArray = authenticationMethods?.data
          ? Object.entries(authenticationMethods.data).map(([key, value]) => ({
               id: Number(key), // Convert key to a number
               label: String(value), // Ensure label is a string
          }))
          : [];

     const handleCheckboxClick = async (id) => {
          // Prevent unchecking the current method
          if (id === identityMethod) return;

          try {
               const response = await updateAuthMethod({ authMethod: id }).unwrap();
               console.log("response", response)
               if (id === 3) {
                    setIsTwoFaModalOpen(true)
                    setQrCodeImg(response.data.qrCode);
                    setSecretKey(response.data.secret);
               }
          } catch (error) {
               console.error("Error updating auth method:", error);
          }
     };

     const handleQrButtonClick = async () => {
          try {
               const qrResponse = await genrateQrCode({ isGenerate: true }).unwrap();
               setQrCodeImg(qrResponse.data.qrCode);
               setSecretKey(qrResponse.data.secret);
               setIsTwoFaModalOpen(true);
          } catch (error) {
               console.error("Error generating QR code:", error);
          }
     };

     console.log("qrCodeImg", qrCodeImg);
     console.log("secretKey", secretKey);

     return (
          <>
               <div className="card min-w-full">
                    <div className="card-header">
                         <h3 className="card-title">{t("auth_methods")}</h3>
                    </div>
                    <div className="card-table scrollable-x-auto pb-3">
                         {isLoading ? (
                              <p>{t("loading_auth_methods")}</p>
                         ) : (
                              <table className="table align-middle text-sm text-gray-500">
                                   <tbody>
                                        {authMethodsArray.map(({ id, label }, index) => {
                                             const chechBoxValue = identityMethod === id ? 1 : 0;
                                             return (
                                                  <>
                                                       <tr key={id}>
                                                            <td className={`${identityMethod === id ? "py-3 text-primary font-bold" : "py-3 text-gray-600"}`}>{index + 1}</td>
                                                            <td className={`${identityMethod === id ? "py-3 text-primary font-bold" : "py-3 text-gray-600"}`}>{label}</td>
                                                            <td className="py-3 text-right">
                                                                 <CheckboxConfirmation
                                                                      key={Math.random()}
                                                                      type="checkbox"
                                                                      controllerType="switch"
                                                                      name={`method_${id}`}
                                                                      label=""
                                                                      value={chechBoxValue}
                                                                      onValueChange={() => handleCheckboxClick(id)}
                                                                      className="checkbox-sm"
                                                                      disabled={identityMethod === id}
                                                                 />
                                                            </td>
                                                       </tr>

                                                       {/* Show button if 2FA is selected and this row is method 3 */}
                                                       {identityMethod === 3 && id === 3 && (
                                                            <tr className="bg-gray-100">
                                                                 <td colSpan={3} className="py-3 text-gray-600">
                                                                      <Button
                                                                           className="btn-sm btn-primary w-[unset]"
                                                                           onClick={handleQrButtonClick}
                                                                      >
                                                                           {t("get_qr_code")}
                                                                      </Button>
                                                                 </td>
                                                            </tr>
                                                       )}
                                                  </>
                                             );
                                        })}
                                   </tbody>
                              </table>
                         )}
                    </div>
               </div>

               {/* Two-Factor QR Code Modal */}
               <TwoFaQrCode
                    isOpen={isTwoFaModalOpen}
                    isPreview={true}
                    onOpenChange={setIsTwoFaModalOpen}
                    qrCodeImg={qrCodeImg}
                    secretKey={secretKey}
                    title={t("two_fa_qr_code")}
               />
          </>
     );
};

export default AuthMethod;
