import { useEffect, useState } from 'react';
import { useGetCompanyProfileQuery } from '../../../../store/features/admin/company-profile/companyProfileApiSlice';
import { useTranslation } from 'react-i18next';

const StatusBadge = () => {
     const { t } = useTranslation();
     const [info, setInfo] = useState({
          status: false
     });
     const { data: companyProfile } = useGetCompanyProfileQuery("");

     useEffect(() => {
          if (companyProfile?.data) {
               const company = companyProfile.data;
               setInfo({
                    status: company.status === 1,
               });
          }
     }, [companyProfile]);

     return (
          <>
               {/* Status Badge with Confirmation Modal */}
               <div>
                    <span className='text-sm me-1'>{t("status")}:</span>
                    <span
                         className={`badge badge-sm badge-outline ${info.status ? 'badge-success' : 'badge-danger'}`}
                    >
                         {info.status ? t("active") : t("inactive")}
                    </span>
               </div>
          </>
     );
};

export default StatusBadge;
