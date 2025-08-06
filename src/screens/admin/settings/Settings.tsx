import { FloatingLabelInput, WrapperComponent } from '../../../components/ui/main';
import { useTranslation } from 'react-i18next';
import { useBulkUpdateSettingsMutation, useGetSettingsQuery, useUpdateSettingByIdMutation } from '../../../store/features/admin/settings/settingsApiSlice';
import { useState } from 'react';
import { toast } from 'react-toastify';

const Settings = () => {
     const { t } = useTranslation();
     const { data: settingsData, refetch } = useGetSettingsQuery('');
     const [updateSettingById] = useUpdateSettingByIdMutation();
     const [bulkUpdateSettings] = useBulkUpdateSettingsMutation();
     const [editModeById, setEditModeById] = useState<{ [key: number]: boolean }>({});
     const [bulkEditMode, setBulkEditMode] = useState(false);
     const [editedSettings, setEditedSettings] = useState<{ [key: number]: { id: number; name_value: string; value: string } }>({});

     const allSettings = settingsData?.data;

     // Toggle Edit Mode for individual settings
     const handleToggleEdit = (id: number) => {
          setEditModeById((prev) => ({ ...prev, [id]: !prev[id] }));
          const setting = allSettings?.find((s) => s.id === id);
          if (setting) {
               setEditedSettings((prev) => ({
                    ...prev,
                    [id]: { id: setting.id, name_value: setting.name_value, value: setting.value },
               }));
          }
     };

     // Toggle Bulk Edit Mode
     const handleToggleBulkEdit = () => {
          if (!bulkEditMode) {
               const initialSettings = allSettings?.reduce((acc, setting) => {
                    acc[setting.id] = { id: setting.id, name_value: setting.name_value, value: setting.value };
                    return acc;
               }, {});
               setEditedSettings(initialSettings || {});
          }
          setBulkEditMode((prev) => !prev);
     };

     // Handle Input Change
     const handleInputChange = (id: number, field: 'name_value' | 'value', value: string) => {
          setEditedSettings((prev) => ({
               ...prev,
               [id]: {
                    ...prev[id],
                    [field]: value,
               },
          }));
     };

     // Save Single Update
     const handleUpdateSetting = async (id: number) => {
          const { name_value, value } = editedSettings[id];
          try {
               const response = await updateSettingById({ id, name_value, value }).unwrap();
               if (response?.success) {
                    setEditModeById((prev) => ({ ...prev, [id]: false }));
                    refetch();
               } else {
                    toast.error(response?.statusMessage || 'Failed to update setting.');
               }
          } catch (error) {
               console.error('Error updating setting:', error);
               toast.error('Something went wrong. Please try again.');
          }
     };

     // Bulk Update
     const handleBulkUpdate = async () => {
          const settingsToUpdate = Object.values(editedSettings);

          if (settingsToUpdate.length === 0) {
               toast.warning('No changes to update.');
               return;
          }

          try {
               const response = await bulkUpdateSettings({ Settings: settingsToUpdate }).unwrap();
               if (response?.success) {
                    refetch();
                    setBulkEditMode(false);
               } else {
                    toast.error(response?.statusMessage || 'Failed to update settings.');
               }
          } catch (error) {
               console.error('Error in bulk update:', error);
               toast.error('Something went wrong during bulk update.');
          }
     };

     return (
          <WrapperComponent title={t('title_settings')}>
               <main className="grow content pt-5" id="content" role="content">

                    <div className="container-fixed">
                         <div className="flex flex-wrap items-center justify-between gap-5 pb-7.5">
                              <div className="flex flex-col justify-center gap-2">
                                   <h1 className="text-xl font-medium leading-none text-gray-900">
                                        {t("title_settings")}
                                   </h1>
                                   <p className="text-sm font-normal text-gray-700">Central Hub for Personal Customization</p>
                              </div>
                              <div>
                                   <button className={`btn ${bulkEditMode ? "btn-light" : "btn-primary"} mb-4`} onClick={handleToggleBulkEdit}>
                                        {bulkEditMode ? 'Cancel' : 'Edit All'}
                                   </button>
                                   {bulkEditMode && (
                                        <button className="btn btn-primary mb-4 ml-2" onClick={handleBulkUpdate}>
                                             {t("save_all_changes")}
                                        </button>
                                   )}
                              </div>
                         </div>
                    </div>
                    <div className="container-fixed">
                         {allSettings?.length > 0 ? (
                              allSettings.map((setting) => (
                                   <div key={setting.id} className="flex flex-wrap border border-gray-200 rounded-xl mb-2 gap-4 px-4 py-3 bg-secondary-clarity">
                                        <div className="flex items-center justify-between w-full gap-3.5">
                                             <div className="flex flex-col">
                                                  {(editModeById[setting.id] || bulkEditMode) ? (
                                                       <div className='flex flex-row gap-5'>
                                                            <FloatingLabelInput
                                                                 label="Setting Name"
                                                                 type="text"
                                                                 value={editedSettings[setting.id]?.name_value || ''}
                                                                 onChange={(e) => handleInputChange(setting.id, 'name_value', e.target.value)}
                                                            />
                                                            <FloatingLabelInput
                                                                 label="Setting Value"
                                                                 type="text"
                                                                 value={editedSettings[setting.id]?.value || ''}
                                                                 onChange={(e) => handleInputChange(setting.id, 'value', e.target.value)}
                                                            />
                                                       </div>
                                                  ) : (
                                                       <>
                                                            <a href="#" className="text-sm font-medium text-gray-900 hover:text-primary-active mb-1">
                                                                 {setting.name_value}
                                                            </a>
                                                            <span className="text-2sm text-gray-700">{setting.value || 'N/A'}</span>
                                                       </>
                                                  )}
                                             </div>
                                             <div className="flex items-center gap-5">
                                                  {editModeById[setting.id] && !bulkEditMode ? (
                                                       <>
                                                            <button className="btn btn-sm btn-primary" onClick={() => handleUpdateSetting(setting.id)}>Save</button>
                                                            <button className="btn btn-sm btn-light" onClick={() => handleToggleEdit(setting.id)}>Cancel</button>
                                                       </>
                                                  ) : (
                                                       !bulkEditMode && (
                                                            <button className="btn btn-sm btn-icon btn-clear btn-light" onClick={() => handleToggleEdit(setting.id)}>
                                                                 <i className="ki-filled ki-notepad-edit"></i>
                                                            </button>
                                                       )
                                                  )}
                                             </div>
                                        </div>
                                   </div>
                              ))
                         ) : (
                              <p className="text-gray-500">{t("no_settings_available")}.</p>
                         )}
                    </div>
               </main>
          </WrapperComponent>
     );
};

export default Settings;
