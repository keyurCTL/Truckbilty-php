import { useEffect, useState } from 'react';
import { CheckboxConfirmation } from '../../../../components/ui/main';
import { useGetCompanyProfileQuery, useUpdateCompanyProfileMutation } from '../../../../store/features/admin/company-profile/companyProfileApiSlice';

const StatusCheckbox = () => {
     const [info, setInfo] = useState({
          status: true // Default boolean value
     });

     const [updateCompanyProfile] = useUpdateCompanyProfileMutation();
     const { data: companyProfile, refetch } = useGetCompanyProfileQuery("");

     useEffect(() => {
          if (companyProfile?.data) {
               const company = companyProfile.data;
               console.log("company.status", company.status);
               setInfo({
                    status: company.status === 1, // Convert number to boolean
               });
          }
     }, [companyProfile]);

     const handleCheckboxClick = async () => {
          try {
               const newStatus = info.status ? 0 : 1; // Toggle between 1 & 0
               
               await updateCompanyProfile({
                    status: newStatus,
               });

               // Update local state after successful API call
               setInfo({ status: !info.status });

               // Optional: Refetch the latest data
               refetch();
          } catch (error) {
               console.log("error", error);
          }
     };

     console.log("info.status", info.status);

     return (
          <CheckboxConfirmation
               type="checkbox"
               label="Status"
               name="status"
               controllerType="switch"
               value={(info.status) ? 1 : 0} // Use checked instead of value
               onValueChange={handleCheckboxClick}
          />
     );
};

export default StatusCheckbox;
