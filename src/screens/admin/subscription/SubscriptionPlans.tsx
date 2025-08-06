import { useTranslation } from "react-i18next";
import { Button, Modal, WrapperComponent } from "../../../components/ui/main"
import { useGetSubscriptionPlansQuery, useInitiatePaymentMutation, useVerifyPaymentMutation } from "../../../store/features/admin/subscription/subscriptionApiSlice";
import { useRazorpay, RazorpayOrderOptions } from "react-razorpay";
import { useState } from "react";
import Confetti from "react-confetti";
import Lottie from "lottie-react";
import success from "../../../components/ui/common/Animations/success-lottie.json"
import { cn } from "../../../lib/utils";
import Loader from "../../../components/ui/common/Loading/Loading";

const SubscriptionPlans = () => {
     const { t } = useTranslation();
     const { data: subscriptionPlans } = useGetSubscriptionPlansQuery('');
     const [initiatePayment] = useInitiatePaymentMutation();
     const [verifyPayment, { isLoading }] = useVerifyPaymentMutation();
     const { Razorpay } = useRazorpay();
     const [loadingPlanId, setLoadingPlanId] = useState<string | null>(null);
     const [showSuccessModal, setShowSuccessModal] = useState(false);
     const [isSubscribed, setIsSubscribed] = useState(false);
     const [statusMessage, setStatusMessage] = useState<string | null>(null);

     const handlePaymentInitiate = async (id: string) => {
          setLoadingPlanId(id);
          try {
               const response = await initiatePayment({ plan_id: id }).unwrap();
               console.log("Payment Initiated Response:", response);

               if (response?.statusCode === 200) {
                    const apiResponse = response.data;

                    const options: RazorpayOrderOptions = {
                         ...apiResponse,
                         handler: async function (paymentResponse: any) {
                              console.log("Payment Success:", paymentResponse);
                              try {
                                   const verifyPaymentResponse = await verifyPayment({
                                        razorpay_order_id: paymentResponse.razorpay_order_id,
                                        razorpay_payment_id: paymentResponse.razorpay_payment_id,
                                        razorpay_signature: paymentResponse.razorpay_signature,
                                        plan_id: id
                                   });
                                   console.log("Payment Verified Response:", verifyPaymentResponse);
                                   // alert("Payment successful!");
                                   if (verifyPaymentResponse?.data?.success) {
                                        setShowSuccessModal(true);
                                        setStatusMessage(verifyPaymentResponse?.data?.statusMessage)
                                   }
                              } catch (error) {
                                   console.error("Verification Failed:", error);
                                   alert("Payment verification failed. Please contact support.");
                              }
                         }
                    };
                    console.log("Final Options:", options);

                    const rzp = new Razorpay(options);

                    rzp.open();

                    rzp.on("payment.failed", function (response: any) {
                         console.error("Payment Failed:", response);
                         alert("Payment failed. Please try again.");
                    });
               }

               if (response?.statusCode === 208) {
                    setIsSubscribed(true)
                    setStatusMessage(response.statusMessage)
               }
          } catch (error) {
               console.error("Error Initiating Payment:", error);
          } finally {
               setLoadingPlanId(null); // Reset loading state
          }
     };

     if (isLoading) return (<Loader />)

     return (
          <WrapperComponent title={t("label_subscriptions")}>
               <main className="grow content pt-5" id="content" role="content">
                    {/* begin: container */}
                    <div className="container-fixed">
                         <div className="flex flex-wrap items-center justify-between gap-5 pb-7.5">
                              <div className="flex flex-col justify-center gap-2">
                                   <h1 className="text-xl font-medium leading-none text-gray-900">{t("plans")}</h1>
                                   <div className="flex items-center gap-2 text-sm font-normal text-gray-700">
                                        Central Hub for Personal Customization</div>
                              </div>
                              <div className="flex items-center gap-2.5">
                                   <a className="btn btn-sm btn-light" href="#">
                                        View Billing
                                   </a>
                              </div>
                         </div>
                    </div>
                    {/* end: container */}
                    {/* begin: container */}
                    <div className="container-fixed">
                         <div className="grid gap-5 lg:gap-7.5">
                              <div className="scrollable-x-auto pt-3 -mt-3">
                                   <table className="table table-fixed min-w-[1000px] table-border-b table-border-r table-rounded card-rounded">
                                        <thead>
                                             <tr>
                                                  <th className="!p-5 !pt-7.5 !pb-6 table-border-r bg-white dark:bg-[#0b0c10]"></th>
                                                  {subscriptionPlans?.data?.map((plan) => (
                                                       <th key={plan.id} className="!p-5 !pt-7.5 !pb-6 bg-light-active dark:bg-coal-100 table-border-r table-border-t relative">
                                                            {/* <span className="absolute badge badge-sm badge-outline badge-success absolutes top-0 start-1/2 rtl:translate-x-1/2 -translate-x-1/2 -translate-y-1/2">Current Plan</span> */}
                                                            <h3 className="text-lg text-gray-900 font-semibold pb-2">{plan.plan_name}</h3>
                                                            <p className="text-gray-600 text-2sm font-medium">{plan.description || "No description available"}</p>
                                                            <h4 className="text-2xl text-gray-900 font-semibold leading-none py-4">₹{(plan.amount / 100).toLocaleString()}</h4>
                                                            <Button
                                                                 className="btn btn-primary btn-sm flex justify-center w-full"
                                                                 onClick={() => handlePaymentInitiate(plan.id)}
                                                                 disabled={loadingPlanId === plan.id}
                                                            >
                                                                 {loadingPlanId === plan.id ? "Processing..." : "Upgrade"}
                                                            </Button>
                                                       </th>
                                                  ))}
                                             </tr>
                                        </thead>

                                        <tbody>
                                             <tr>
                                                  <td className="!px-5 !py-3.5 font-semibold table-border-r table-border-l">{t("duration")}</td>
                                                  {subscriptionPlans?.data?.map((plan) => (
                                                       <td key={`duration-${plan.id}`} className="!px-5 !py-3.5 table-border-r bg-light-active dark:bg-coal-100">{plan.duration} Days</td>
                                                  ))}
                                             </tr>
                                             <tr>
                                                  <td className="!px-5 !py-3.5 font-semibold table-border-r table-border-l">{t("user_limit")}</td>
                                                  {subscriptionPlans?.data?.map((plan) => (
                                                       <td key={`user-limit-${plan.id}`} className="!px-5 !py-3.5 table-border-r bg-light-active dark:bg-coal-100">Up to {plan.user_limit}</td>
                                                  ))}
                                             </tr>
                                             <tr>
                                                  <td className="!px-5 !py-3.5 font-semibold table-border-r table-border-l">{t("company_limit")}</td>
                                                  {subscriptionPlans?.data?.map((plan) => (
                                                       <td key={`company-limit-${plan.id}`} className="!px-5 !py-3.5 table-border-r bg-light-active dark:bg-coal-100">Up to {plan.company_limit}</td>
                                                  ))}
                                             </tr>
                                        </tbody>
                                   </table>
                              </div>
                              <div className="grid lg:grid-cols-2 gap-5 lg:gap-7.5">
                                   <div className="card">
                                        <div className="card-body px-10 py-7.5 lg:pr-12.5">
                                             <div className="flex flex-wrap md:flex-nowrap items-center gap-6 md:gap-10">
                                                  <div className="flex flex-col items-start gap-3">
                                                       <h2 className="text-1.5xl font-semibold text-gray-900">
                                                            Questions ?
                                                       </h2>
                                                       <p className="text-sm font-medium text-gray-700 leading-5.5 mb-2.5">
                                                            Visit our Help Center for detailed assistance on billing, payments, and subscriptions.
                                                       </p>
                                                  </div>
                                                  <img alt="image" className="dark:hidden max-h-[150px]" src="/media/illustrations/2.svg" />
                                                  <img alt="image" className="light:hidden max-h-[150px]" src="/media/illustrations/2-dark.svg" />
                                             </div>
                                        </div>
                                        <div className="card-footer justify-center">
                                             <a className="btn btn-link" href="#">
                                                  Go to Help Center
                                             </a>
                                        </div>
                                   </div>
                                   <div className="card">
                                        <div className="card-body px-10 py-7.5 lg:pr-12.5">
                                             <div className="flex flex-wrap md:flex-nowrap items-center gap-6 md:gap-10">
                                                  <div className="flex flex-col items-start gap-3">
                                                       <h2 className="text-1.5xl font-semibold text-gray-900">
                                                            Contact Support
                                                       </h2>
                                                       <p className="text-sm font-medium text-gray-700 leading-5.5 mb-2.5">
                                                            Need assistance? Contact our support team for prompt, personalized help your queries &amp; concerns.
                                                       </p>
                                                  </div>
                                                  <img alt="image" className="dark:hidden max-h-[150px]" src="/media/illustrations/4.svg" />
                                                  <img alt="image" className="light:hidden max-h-[150px]" src="/media/illustrations/4-dark.svg" />
                                             </div>
                                        </div>
                                        <div className="card-footer justify-center">
                                             <a className="btn btn-link" href="#">
                                                  Contact Support
                                             </a>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
                    {/* end: container */}
                    {showSuccessModal && (
                         <Modal id="success_model" isOpen={showSuccessModal} onIsOpenChange={setShowSuccessModal}>
                              <Confetti width={600} height={500} numberOfPieces={100} />
                              <div className="p-6 text-center">
                                   <div className="flex justify-center">
                                        <Lottie animationData={success} loop={false} className={cn("w-32")} />
                                   </div>
                                   <h3 className="text-xl font-bold text-[#00c885]">{t("subscription_successfull")}!</h3>
                                   <p className="text-gray-700 mt-2">{statusMessage || t("subscription_message")}!</p>
                                   <Button className="btn btn-sm btn-primary mt-4 w-[auto]" onClick={() => setShowSuccessModal(false)}>
                                        {t("done")}
                                   </Button>
                              </div>
                         </Modal>
                    )}
                    {isSubscribed && (
                         <Modal id="subscription_model" isOpen={isSubscribed} onIsOpenChange={setIsSubscribed}>
                              <div className="p-6 text-center">
                                   <div className="flex justify-center">
                                        <Lottie animationData={success} loop={false} className={cn("w-32")} />
                                   </div>
                                   <div className="flex gap-2 items-center justify-center">
                                        
                                        <h3 className="text-xl font-bold text-[#00c885]">
                                             <i className="ki-solid ki-check-circle"></i> {t("already_subscribed")}
                                        </h3>
                                   </div>
                                   <p className="text-gray-700 mt-2">{statusMessage || t("subscription_already_active")}</p>
                                   <Button className="btn btn-sm btn-primary mt-4 w-auto" onClick={() => setIsSubscribed(false)}>
                                        {t("got_it")}
                                   </Button>
                              </div>
                         </Modal>
                    )}
               </main>
          </WrapperComponent >
     )
}

export default SubscriptionPlans;
