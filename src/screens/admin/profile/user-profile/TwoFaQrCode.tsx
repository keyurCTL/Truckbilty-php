import { Modal } from "../../../../components/ui/main";

const TwoFaQrCode = ({ isOpen, isPreview, onOpenChange, qrCodeImg, secretKey, title }) => {
     return (
          <Modal id="two_fa_qr_form"
               isOpen={isOpen}
               onIsOpenChange={onOpenChange}
               isPreview={isPreview}
               isDismissable
               modalTile={title}
          >
               <Modal.Body>
                    {/* Modal Body */}
                    <div className="p-6 space-y-6">
                         {/* Heading */}
                         <h3 className="text-gray-900 font-bold">Authenticator Apps</h3>

                         {/* Description */}
                         <p className="text-gray-500">
                              Using an authenticator app like{" "}
                              <a href="https://support.google.com/accounts/answer/1066447?hl=en" className="text-blue-600 underline">
                                   Google Authenticator
                              </a>
                              ,{" "}
                              <a href="https://www.microsoft.com/en-us/account/authenticator" className="text-blue-600 underline">
                                   Microsoft Authenticator
                              </a>
                              ,{" "}
                              <a href="https://authy.com/download/" className="text-blue-600 underline">
                                   Authy
                              </a>
                              , or{" "}
                              <a href="https://support.1password.com/one-time-passwords/" className="text-blue-600 underline">
                                   1Password
                              </a>
                              , scan the QR code. It will generate a 6-digit code for you to enter below.
                         </p>

                         {/* QR Code */}
                         <div className="flex justify-center">
                              <img src={qrCodeImg} alt="QR Code" className="w-32 h-32" />
                         </div>

                         {/* Notice Box */}
                         <div className="bg-yellow-100 dark:bg-yellow-800 border border-yellow-400 text-yellow-800 p-4 rounded-lg">
                              <div className="flex items-start">
                                   <i className="ki-duotone ki-information text-xl mr-3"></i>
                                   <div>
                                        <p className="text-gray-800">
                                             If you're having trouble using the QR code, select manual entry on your app, and enter your username and the code:
                                        </p>
                                        <p className="font-bold text-gray-900 mt-2">
                                             {secretKey}
                                        </p>
                                   </div>
                              </div>
                         </div>
                    </div>
               </Modal.Body>
               {/* <Modal.Footer>
                    <form className="space-y-4">
                         <div>
                              <input
                                   type="text"
                                   className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                   placeholder="Enter authentication code"
                                   name="code"
                              />
                         </div>

                         <div className="flex justify-center space-x-3">
                              <button type="reset" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
                                   Cancel
                              </button>
                              <button
                                   type="submit"
                                   className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                              >
                                   Submit
                              </button>
                         </div>
                    </form>
               </Modal.Footer> */}
          </Modal>
     );
};

export default TwoFaQrCode;
