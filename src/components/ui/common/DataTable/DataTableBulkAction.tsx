import { Dispatch, SetStateAction, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useExportCSVMutation, useExportExcelMutation, useExportFileMutation, useExportPDFMutation } from "../../../../store/features/common/commonApiSlice";
import { Button, SendEmailModal } from "../../main";

type BulkActionOptions = {
  modelName: string,
  allowSendEmail?: boolean,
  allowPDFExport?: boolean,
  allowExelExport?: boolean,
  allowCSVExport?: boolean,
}

export type DataTableBulkActionProps = {
  bulkItems: string[],
  onBulkItemsChange?: Dispatch<SetStateAction<string[]>>
  onBulkItemsClear?: () => void,
  bulkActionOptions: BulkActionOptions
}

const DataTableBulkAction = ({ bulkItems, bulkActionOptions: { modelName, allowCSVExport, allowExelExport, allowPDFExport, allowSendEmail }, onBulkItemsChange, onBulkItemsClear }: DataTableBulkActionProps) => {
  const { t } = useTranslation()

  const [exportFile, { isLoading: isLoadingExport }] = useExportFileMutation()

  // PDF EXPORT
  const handlePDFExport = useCallback(async () => {
    try {
      const response = await exportFile({
        modelName: modelName,
        ids: [...bulkItems],
        action: "download",
        fileType: "pdf"
      });
    } catch (error) {
      console.error("Error in bulk delete:", error);
    }
  }, [bulkItems, exportFile]);

  // EXCEL EXPORT
  const handleExcelExport = useCallback(async () => {
    try {
      const response = await exportFile({
        modelName: modelName,
        ids: [...bulkItems],
        action: "download",
        fileType: "excel"
      });
      if (response?.data?.success) {
        console.log("Delete Success...!");

      }
    } catch (error) {
      console.error("Error in bulk delete:", error);
    }
  }, [bulkItems, exportFile]);

  // CSV EXPORT
  const handleCSVExport = useCallback(async () => {
    try {
      const response = await exportFile({
        modelName: modelName,
        ids: [...bulkItems],
        action: "download",
        fileType: "csv"
      });
      if (response?.data?.success) {
        console.log("Delete Success...!");

      }
    } catch (error) {
      console.error("Error in bulk delete:", error);
    }
  }, [bulkItems, exportFile]);

  return (
    bulkItems?.length && onBulkItemsChange ?
      <>
        <div className="flex items-center justify-between bg-[var(--tw-table-head-background-color)] px-3 py-2 rounded-lg shadow-sm w-max max-h-8" role="alert">
          <div className="flex items-center gap-2">
            <span className="text-sm">{bulkItems?.length}</span>
            <span className="text-sm">{t("selected")}</span>
          </div>
          <div className="flex items-center gap-1">
            <Button className="w-auto text-danger-active" data-tooltip="#delete_tooltip" data-tooltip-placement="bottom" data-modal-toggle="#delete_all_modal">
              <i className="ki-duotone ki-trash"></i>
            </Button>
            <div className="tooltip" id="delete_tooltip">
              {t("delete_all")}
            </div>
            <Button className="w-auto p-0" data-tooltip="#clear_tooltip" data-tooltip-placement="bottom" onClick={onBulkItemsClear}>
              <i className="ki-duotone ki-cross"></i>
            </Button>
            <div className="tooltip" id="clear_tooltip">
              {t("clear")}
            </div>
            <div className="menu menu-default" data-menu="true">
              <div className="menu-item" data-menu-item-placement="bottom-start" data-menu-item-toggle="dropdown" data-menu-item-trigger="click">
                <Button pending={isLoadingExport} className="menu-toggle w-auto" data-tooltip="#more_option_tooltip" data-tooltip-placement="bottom">
                  {!isLoadingExport ? <i className="ki-filled ki-dots-vertical"></i> : null}
                </Button>
                <div className="tooltip" id="more_option_tooltip">
                  {t("export")}
                </div>
                <div className="menu-dropdown w-auto py-2 px-1">
                  {allowSendEmail ?
                    <div className="menu-item" data-menu-dismiss="true">
                      <Button className="menu-link !mx-0" data-tooltip="#send_to_email" data-tooltip-placement="bottom" data-modal-toggle="#send_email_modal">
                        <i className="ki-duotone ki-sms"></i>
                        <span className="menu-title">{t("send_to_email")}</span>
                      </Button>
                      <div className="tooltip" id="send_to_email">
                        {t("send_email")}
                      </div>
                    </div> : null}
                  {allowPDFExport ?
                    <div className="menu-item" data-menu-dismiss="true">
                      <Button pending={isLoadingExport} className="menu-link !mx-0" onClick={handlePDFExport} data-tooltip="#export_pdf" data-tooltip-placement="bottom">
                        <i className="ki-duotone ki-document"></i>
                        <span className="menu-title !mx-0">{t("export_pdf")}</span>
                      </Button>
                      <div className="tooltip" id="export_pdf">
                        {t("export_pdf")}
                      </div>
                    </div> : null}
                  {allowExelExport ?
                    <div className="menu-item" data-menu-dismiss="true">
                      <Button pending={isLoadingExport} className="menu-link !mx-0" onClick={handleExcelExport} data-tooltip="#export_excel" data-tooltip-placement="bottom">
                        <i className="ki-duotone ki-document"></i>
                        <span className="menu-title">{t("export_excel")}</span>
                      </Button>
                      <div className="tooltip" id="export_excel">
                        {t("export_excel")}
                      </div>
                    </div> : null}
                  {allowCSVExport ? <div className="menu-item" data-menu-dismiss="true">
                    <Button pending={isLoadingExport} className="menu-link !mx-0" onClick={handleCSVExport} data-tooltip="#export_csv" data-tooltip-placement="bottom">
                      <i className="ki-duotone ki-document"></i>
                      <span className="menu-title">{t("export_csv")}</span>
                    </Button>
                    <div className="tooltip" id="export_csv">
                      {t("export_csv")}
                    </div>
                  </div> : null}
                </div>
              </div>
            </div>
          </div>
        </div>
        <SendEmailModal ids={bulkItems} modelName={modelName} />
      </>
      : null
  )
}

export default DataTableBulkAction