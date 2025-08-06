import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { CustomLink, Modal } from "../../../../components/ui/main";
import useAppPaths from "../../../../hooks/useAppPaths";
import { useGetActiveSubscriptionQuery, useViewSubscripotionMutation } from "../../../../store/features/admin/subscription/subscriptionApiSlice";
import { transformDate } from "../../../../lib/utils";

const MySubscription = () => {
     const { t } = useTranslation();
     const { getPagePath } = useAppPaths();
     const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
     const [planDetails, setPlanDetails] = useState(null);

     const { data: activeSubscriptionData } = useGetActiveSubscriptionQuery('');
     const subscriptionData = activeSubscriptionData?.data || null
     const [viewPlanById] = useViewSubscripotionMutation();

     useEffect(() => {
          const fetchPlan = async () => {
               if (subscriptionData?.plan_id) {
                    try {
                         const response = await viewPlanById({
                              id: subscriptionData.plan_id
                         }).unwrap();
                         if (response?.statusCode === 200) {
                              setPlanDetails(response?.data || null);
                         }
                    } catch (error) {
                         console.error("Failed to fetch plan:", error);
                         setPlanDetails(null);
                    }
               }
          }
          fetchPlan();
     }, [subscriptionData?.plan_id, viewPlanById])
     console.log("planDetails", planDetails);

     return (
          <>
               <div className="card min-w-full bg-blue-50 dark:bg-gray-950">
                    <div className='rtl:bg-[center_left_-8rem] bg-[center_right_-8rem] bg-no-repeat bg-[length:700px] bg-[url("/media/images/2600x1200/bg-4.png")] dark:bg-[url("/media/images/2600x1200/bg-4-dark.png")]'>
                         <div className="card-header">
                              <h3 className="card-title">{t("my_subscription")}</h3>
                         </div>
                         <div className="card-body flex flex-col gap-2">
                              <div className="flex justify-between">
                                   <div className="flex items-center gap-2">
                                        <span className="text-gray-900 text-lg font-semibold">{planDetails?.plan_name}</span>
                                   </div>
                                   <div className="flex items-center gap-2 text-gray-700 font-semibold">
                                        <span className='text-2xl text-gray-900'>₹{(subscriptionData?.total_amount / 100).toLocaleString()} / <span className='text-md'>Year</span></span>
                                   </div>
                              </div>
                              <div className='flex flex-col items-start gap-2.5 mt-3 text-gray-700 text-sm'>
                                   <span>{planDetails?.description}</span>
                                   <CustomLink to={getPagePath("subscriptions")} className="btn btn-link flex-none">
                                        <span>{t("View All Plans")}</span>
                                   </CustomLink>
                              </div>
                         </div>
                         <div className='card-footer'>
                              <div className="flex items-center gap-2">
                                   <button
                                        className="btn btn-primary btn-sm hover:text-white mb-2"
                                        onClick={() => setIsPlanModalOpen(true)}
                                   >
                                        {t("Plan Details")}
                                   </button>
                              </div>
                              <div className="flex items-center gap-2 text-gray-700 font-medium text-sm">
                                   <span className='text-gray-500'>Valid Till: <span className='text-gray-900 font-semibold'>{transformDate(subscriptionData?.end_date)}</span></span>
                              </div>
                         </div>
                    </div>
               </div>

               {/* Current Plan Details Modal */}
               <Modal
                    id="current-plan-modal"
                    isOpen={isPlanModalOpen}
                    onIsOpenChange={setIsPlanModalOpen}
                    size="md"
                    isDismissable
               >
                    <Modal.Body>
                         <div className="w-full text-left space-y-4">
                              <h4 className="text-lg font-semibold text-gray-800">{planDetails?.plan_name}</h4>
                              <p className="text-gray-600 text-md">
                                   Enjoy access to essential features perfect for small businesses or individuals just getting started.
                              </p>
                              <ul className="list-disc ml-6 text-gray-700 space-y-1 text-sm">
                                   <li>{t("company_limit")}: {planDetails?.company_limit}</li>
                                   <li>{t("user_limit")}: {planDetails?.user_limit}</li>
                                   <li>{t("duration")}: {planDetails?.duration}</li>
                              </ul>
                              <div className="flex justify-between items-center mt-5">
                                   <div className="font-medium text-gray-900">₹{(planDetails?.amount / 100).toLocaleString()} / Year</div>
                                   <div className="text-sm text-gray-500">Valid Till: <span className="text-gray-800 font-semibold">{transformDate(subscriptionData?.end_date)}</span></div>
                              </div>
                         </div>
                    </Modal.Body>
                    <Modal.Footer>
                         <CustomLink to={getPagePath("subscriptions")} className="btn btn-link flex-none mb-2">
                              <span>{t("View All Plans")}</span>
                         </CustomLink>
                    </Modal.Footer>
               </Modal>
          </>
     );
};

export default MySubscription;
