import { useTranslation } from "react-i18next";
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, SelectDropdown } from "../../main";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { SettingsInputs, validationSchema } from "./schema";
import { KTModal } from "../../../../metronic/core";
import { SelectDropdownOption } from "../../formElements/SelectDropdown/SelectDropdown";
import { AuthState } from "../../../../types/auth";
import { useSendToEmailMutation } from "../../../../store/features/common/commonApiSlice";

type SendEmailModalProps = {
    modelName: string,
    ids: string[],
}

const SendEmailModal = ({ ids, modelName }: SendEmailModalProps) => {
    const { t } = useTranslation();
    const { currentUser }: AuthState = useSelector((state: any) => state.auth);
    const [sendToEmail, { data: dataSendEmail, isLoading: isLoadingSendEmail }] = useSendToEmailMutation()

    const methods = useForm<SettingsInputs>({
        resolver: zodResolver(validationSchema),
        defaultValues: {
            recepients: [],
            fileType: "",
        },
    });

    // const { data: dataGetCompanies, isLoading: isLoadingGetCompanies, refetch: refetchCompanies } = useGetAllCompaniesQuery(companyParams);
    // const companies: CompanyTableData[] = dataGetCompanies?.data?.companies || [];
    const recepientOptions: SelectDropdownOption[] = [
        {
            value: currentUser?.email,
            label: t("self")
        }
    ]
    const fileTypeOptions: SelectDropdownOption[] = [
        {
            value: "pdf",
            label: t("pdf"),
        },
        {
            value: "excel",
            label: t("excel"),
        },
        {
            value: "csv",
            label: t("csv"),
        }
    ]

    const handleCloseModal = () => {
        const sendEmailModalE: any = document.querySelector('#send_email_modal');
        const sendEmailModal = KTModal.getInstance(sendEmailModalE);
        sendEmailModal?.hide()
    };

    const processForm: SubmitHandler<SettingsInputs> = async (formData) => {
        sendToEmail({
            modelName: modelName,
            action: "email",
            ids: ids,
            recipients: formData.recepients,
            fileType: formData.fileType,
        })
    };

    useEffect(() => {
        const sendEmailModalE: any = document.querySelector('#send_email_modal');
        const sendEmailModal = KTModal.getInstance(sendEmailModalE) || new KTModal(sendEmailModalE);

        if ((dataSendEmail && dataSendEmail?.success)) {
            sendEmailModal.hide();
        }

        return () => {
            sendEmailModal.hide();
        };
    }, [dataSendEmail]);

    return (
        <div className="modal gap-5" id="send_email_modal">
            <div className="modal-content modal-center-y max-w-[400px] top-[50%]">
                <div className="modal-header">
                    <h3 className="modal-title">{t("send_email")}</h3>
                    <button className="btn btn-xs btn-icon btn-light" data-modal-dismiss="true" onClick={handleCloseModal}>
                        <i className="ki-duotone ki-cross"></i>
                    </button>
                </div>
                <FormProvider {...methods}>
                    <form onSubmit={methods.handleSubmit(processForm)}>
                        <div className="modal-body">
                            <div className="grid grid-cols-1 gap-4 w-full">
                                <SelectDropdown
                                    label={t("recipients")}
                                    isRequired
                                    multiSelect
                                    options={recepientOptions?.map((item) => ({ value: item.value, label: item.label }))}
                                    name={methods.register("recepients").name}
                                    value={methods.watch("recepients")}
                                />
                                <SelectDropdown
                                    label={t("file_type")}
                                    isRequired
                                    options={fileTypeOptions?.map((item) => ({ value: item.value, label: item.label }))}
                                    name={methods.register("fileType").name}
                                    value={methods.watch("fileType")}
                                />
                            </div>
                        </div>
                        <div className="modal-footer justify-end gap-x-2">
                            <Button type="button" className="btn-light w-auto" onClick={handleCloseModal}><i className="ki-filled ki-cross-square"></i> <span>{t("cancel")}</span></Button>
                            <Button type="submit" pending={isLoadingSendEmail} className="btn-primary w-auto">{t("submit")}</Button>
                        </div>
                    </form>
                </FormProvider>
            </div>
        </div>
    );
};

export default SendEmailModal;
