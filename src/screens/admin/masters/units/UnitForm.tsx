import { useTranslation } from "react-i18next"
import { FormProvider, SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Dispatch, SetStateAction, useEffect } from "react"
import { Button, FloatingLabelInputController, Modal } from "../../../../components/ui/main"
import { UnitFields, validationSchema } from "./schema"
import { useCreateUnitMutation, useEditUnitMutation } from "../../../../store/features/admin/masters/units/unitsApiSlice"
import { Unit } from "../../../../store/features/admin/masters/units/unitsState"

type UnitFormProps = {
     unitId?: string,
     unitInfo?: Unit | null,
     isOpen: boolean,
     isPreview?: boolean,
     isAddNew?: boolean,
     onOpenChange: Dispatch<SetStateAction<boolean>>,
     onAddOtherItem?: (item: string) => void,
}

const UnitForm = ({ unitId, unitInfo, isOpen, isPreview, isAddNew, onOpenChange, onAddOtherItem }: UnitFormProps) => {
     const { t } = useTranslation()
     const [editUnit, { data: dataEditUnit, isLoading: isEditUnitLoading }] = useEditUnitMutation()
     const [createUnit, { data: dataCreateUnit, isLoading: isCreateUnitLoading }] = useCreateUnitMutation()

     const methods = useForm<UnitFields>({
          resolver: zodResolver(validationSchema),
          defaultValues: {
               name: (unitId && unitInfo != null) ? unitInfo?.name : "",
               code: (unitId && unitInfo != null) ? unitInfo?.code : "",
          }
     });

     useEffect(() => {
          if (dataCreateUnit?.success || dataEditUnit?.success) {
               if (isAddNew) {
                    onAddOtherItem(dataCreateUnit?.data?.id)
               }
               onOpenChange(false)
               methods.reset()
          }
     }, [dataCreateUnit, dataEditUnit])

     const processForm: SubmitHandler<UnitFields> = async (formData) => {
          console.log("unitId", unitId);

          const { setError } = methods;

          try {
               let response;
               if (unitId) {
                    response = await editUnit({ ...formData, id: unitId });
               } else {
                    response = await createUnit(formData);
               }

               if (response?.error?.data?.data) {
                    response.error.data.data.forEach((errorItem: { field: string; message: string }) => {
                         setError(errorItem.field as keyof UnitFields, {
                              type: "server",
                              message: errorItem.message,
                         });
                    });
               }
          } catch (error) {
               console.error("Error:", error);
          }
     };

     const handleCancelClicked = () => {
          onOpenChange(false)
          methods.reset()
     }

     return (
          <Modal id="unit_form" isOpen={isOpen} onIsOpenChange={onOpenChange} size="sm" modalTile={isPreview ? t("preview_unit") : unitId ? t("edit_unit") : t("create_unit")}>
               <main className="grow content" id="content" role="content">
                    <FormProvider {...methods}>
                         <form onSubmit={methods.handleSubmit(processForm)} className="flex flex-col justify-center gap-5">
                              <Modal.Body className="pt-3 border-t-[1px]">
                                   {/* <div className="container-fixed"> */}
                                   <div className="grid w-full">
                                        <div className='flex items-center justify-center md:w-[100%]'>
                                             <div className="grid grid-cols-1 gap-5 w-full">
                                                  <div className="flex flex-col gap-1">
                                                       <FloatingLabelInputController
                                                            type="text"
                                                            readOnly={isPreview}
                                                            label={t("unit_name")}
                                                            isRequired
                                                            name={methods.register("name").name}
                                                       />
                                                  </div>
                                                  <div className="flex flex-col gap-1">
                                                       <FloatingLabelInputController
                                                            type="text"
                                                            readOnly={isPreview}
                                                            label={t("code")}
                                                            isRequired
                                                            name={methods.register("code").name} />
                                                  </div>
                                             </div>
                                        </div>
                                   </div>
                                   {/* </div> */}
                              </Modal.Body>
                              <Modal.Footer>
                                   {/* <div className='flex space-x-0 md:space-x-3 flex-col md:flex-row space-y-2 md:space-y-0'> */}
                                   <div className='flex space-x-3 flex-row space-y-0'>
                                        {!isPreview ? <Button type="submit" className="btn-primary w-auto" pending={unitId ? isEditUnitLoading : isCreateUnitLoading}>{unitId ? t("edit") : t("submit")}</Button> : null}
                                        <Button type="button" className="btn-light w-auto" onClick={handleCancelClicked}><i className="ki-filled ki-cross-square"></i> <span>{t("cancel")}</span></Button>
                                   </div>
                              </Modal.Footer>
                         </form>
                    </FormProvider>
               </main>
          </Modal>
     )
}

export default UnitForm