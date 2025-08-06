import { useTranslation } from "react-i18next";
import { Button, ConfirmationModal, DataTable, WrapperComponent } from "../../../../../components/ui/main"
import { useEffect, useState } from "react";
import { QueryParams } from "../../../../../types/common";
import { useGetUnitsListQuery, useRemoveUnitMutation } from "../../../../../store/features/admin/masters/units/unitsApiSlice";
import { Unit } from "../../../../../store/features/admin/masters/units/unitsState";
import CreateUnit from "../create/CreateUnit";
import EditUnit from "../edit/EditUnit";

const UnitsList = () => {
     const { t } = useTranslation();
     const [params, setParams] = useState<QueryParams>({
          search: "",
          page: 1,
          perPage: 5,
     })
     // console.log("PARAMS UNIT", params);

     const [unitId, setUnitId] = useState<string>("");
     const [isOpen, setIsOpen] = useState(false);
     const [isPreview, setIsPreview] = useState(false);
     const [isModalOpen, setIsModalOpen] = useState(false);
     const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
     console.log("params", params);
     
     const { data: unitsListData, isFetching, refetch } = useGetUnitsListQuery(params);
     const [removeUnit] = useRemoveUnitMutation();

     const unitsList = unitsListData?.data?.data;
     const totalCount: number = unitsListData?.data?.pagination?.total || 0;
     // console.log("totalCount", totalCount);

     const handleDeleteUnit = async () => {
          if (!selectedUnitId) return;
          try {
               const response = await removeUnit(`${selectedUnitId}`);
               if (response?.data?.success) {
                    await refetch();
                    setIsModalOpen(false);
               }
          } catch (error) {
               console.error("Error deleting unit:", error);
          }
     };

     useEffect(() => {
          if (!isOpen) {
               setUnitId("")
          }
     }, [isOpen])

     const handleConfirmDelete = (id: string) => {
          setSelectedUnitId(id);
          setIsModalOpen(true);
     };

     const handleModalWithId = (isOpen: boolean, isPreview: boolean, id: string) => {
          setIsOpen(isOpen)
          setIsPreview(isPreview)
          setUnitId(String(id))
          console.log("id", id);
     }

     const columns = [
          { key: 'id', label: t("id"), sortable: true },
          { key: 'code', label: t("code"), sortable: true },
          { key: 'name', label: t("name"), sortable: true },
          { key: 'created_by', label: t("created_by"), sortable: true },
          {
               key: 'action',
               label: t("action"),
               customRender: (row: Unit) => {
                    console.log("row.id", (row.id).toLocaleString());
                    return (
                         <div className="flex justify-center items-center">
                              <Button onClick={() => handleModalWithId(true, false, (row.id).toLocaleString())} className="btn-sm w-[auto]" title="Edit">
                                   <i className="ki-duotone ki-pencil"></i>
                              </Button>
                              <Button onClick={() => handleModalWithId(true, true, (row.id).toLocaleString())} className="btn-sm w-[auto]" title="View">
                                   <i className="ki-duotone ki-eye"></i>
                              </Button>
                              <Button className="btn btn-sm w-[auto]" onClick={() => handleConfirmDelete((row.id).toLocaleString())} title="Delete">
                                   <i className="ki-duotone ki-trash"></i>
                              </Button>
                         </div>
                    )
               },
          },
     ];

     return (
          <WrapperComponent title={t("title_units_list")}>
               <main className="grow content pt-5" id="content" role="content">
                    <div className="container-fixed">
                         <div className="flex flex-wrap items-center justify-between gap-5 pb-7.5">
                              <h1 className="text-xl font-medium leading-none text-gray-900">{t("units")}</h1>
                              <Button className="btn-primary w-auto" onClick={() => setIsOpen(true)}>
                                   <i className="ki-duotone ki-plus mr-1" />
                                   {t("create_unit")}
                              </Button>
                         </div>
                    </div>
                    <div className="container-fixed">
                         <DataTable
                              title={t("title_units_list")}
                              isLoading={isFetching}
                              data={unitsList}
                              columns={columns}
                              defaultPageSize={params.perPage}
                              totalCount={totalCount}
                              params={params}
                              onParamsChange={setParams}
                              onSearch={(query) => setParams(prev => ({ ...prev, search: query }))}
                              onSort={(column, order) => console.log(`Sorted in ${column} in ${order} order`)}
                              bulkActionOptions={{
                                   modelName: "unitsList",
                                   allowSendEmail: false,
                                   allowPDFExport: false,
                                   allowCSVExport: false,
                                   allowExelExport: false
                              }}
                         />
                    </div>
               </main>
               {!unitId && <CreateUnit isOpen={isOpen} onOpenChange={setIsOpen} />}
               {unitId && (
                    <EditUnit
                         unitId={unitId}
                         isPreview={isPreview}
                         isOpen={isOpen}
                         onOpenChange={setIsOpen}
                    />
               )}
               <ConfirmationModal
                    isOpen={isModalOpen}
                    onConfirm={handleDeleteUnit}
                    onCancel={() => setIsModalOpen(false)}
                    message={t("are_you_sure_want_to_delete")}
               />
          </WrapperComponent>
     )
}

export default UnitsList;
