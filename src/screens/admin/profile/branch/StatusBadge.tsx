import { useEffect, useState } from 'react';
import { ConfirmationModal } from '../../../../components/ui/main';
import { useTranslation } from 'react-i18next';
import { useGetBranchQuery, useUpdateBranchMutation } from '../../../../store/features/admin/branch/branchAPiSlice';

const StatusBadge = () => {
     const { t } = useTranslation();
     const [isModalOpen, setIsModalOpen] = useState(false);
     const [info, setInfo] = useState({
          status: false
     });
     const [pendingStatus, setPendingStatus] = useState<number | null>(null);

     const [updateBranch] = useUpdateBranchMutation();
     const { data: branch, refetch } = useGetBranchQuery("");

     useEffect(() => {
          if (branch?.data) {
               const company = branch.data;
               setInfo({
                    status: company.status === 1,
               });
          }
     }, [branch]);

     const handleOpenModal = () => {
          const newStatus = info.status ? 0 : 1;
          setPendingStatus(newStatus);
          setIsModalOpen(true);
     };

     const handleConfirmModal = async () => {
          if (pendingStatus === null) return;

          try {
               const response = await updateBranch({
                    status: pendingStatus,
               });
               console.log("response", response);

               // Update local state after successful API call
               if (response.data?.success) {
                    setInfo({ status: pendingStatus === 1 });
               }
               // Refetch data to ensure latest status
               refetch();
          } catch (error) {
               console.log("Error updating status:", error);
          } finally {
               setIsModalOpen(false);
          }
     };

     const handleCancelModal = () => {
          setIsModalOpen(false);
     };

     return (
          <>
               {/* Status Badge with Confirmation Modal */}
               <div>
                    <span className='text-sm me-1'>{t("status")}:</span>
                    <span
                         className={`badge badge-sm badge-outline ${info.status ? 'badge-success' : 'badge-danger'}`}
                         onClick={handleOpenModal}
                         style={{ cursor: 'pointer' }}
                    >
                         {info.status ? t("active") : t("inactive")}
                    </span>
               </div>

               <ConfirmationModal
                    isOpen={isModalOpen}
                    onConfirm={handleConfirmModal}
                    onCancel={handleCancelModal}
                    message={t("are_you_sure_want_to_update")}
               />
          </>
     );
};

export default StatusBadge;
