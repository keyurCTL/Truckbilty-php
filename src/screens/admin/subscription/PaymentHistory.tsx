import { DataTable, WrapperComponent } from '../../../components/ui/main'
import { useTranslation } from 'react-i18next';
import { useGetPaymentHistoryQuery } from '../../../store/features/admin/subscription/subscriptionApiSlice';
import { useState } from 'react';
import { QueryParams } from '../../../types/common';
import { transformDate } from '../../../lib/utils';

const PaymentHistory = () => {
     const { t } = useTranslation();
     const [params, setParams] = useState<QueryParams>({
          search: "",
          page: 1,
          perPage: 5,
     })
     const { data: PaymentHistory, isFetching } = useGetPaymentHistoryQuery(params);
     console.log("PaymentHistory", PaymentHistory);

     const payHistory = PaymentHistory?.data || []
     const totalCount: number = PaymentHistory?.data?.length || 0;

     console.log("totalCount", totalCount);

     const columns = [
          { key: 'total_amount', label: t("total_amount"), sortable: true },
          {    
               key: 'start_date',
               label: t("start_date"),
               customRender: (row) => (
                    <div className="flex justify-center items-center">
                         <span>{transformDate(row.start_date)}</span>
                    </div>
               ),
          },
          {
               key: 'trial_end_date',
               label: t("trial_end_date"),
               customRender: (row) => (
                    <div className="flex justify-center items-center">
                         <span>{transformDate(row.trial_end_date)}</span>
                    </div>
               ),
          },
          { key: 'status', label: t("status"), sortable: true },
     ];

     return (
          <>
               <WrapperComponent title={t("label_payment_history")}>
                    <main className="grow content pt-5" id="content" role="content">
                         {/* begin: container */}
                         <div className="container-fixed">
                              <div className="flex flex-wrap items-center justify-between gap-5 pb-7.5">
                                   <div className="flex flex-col justify-center gap-2">
                                        <h1 className="text-xl font-medium leading-none text-gray-900">Billing History</h1>
                                        <div className="flex items-center gap-2 text-sm font-normal text-gray-700">
                                             Central Hub for Personal Customization</div>
                                   </div>
                                   <div className="flex items-center gap-2.5">
                                        <a className="btn btn-sm btn-light" href="/metronic/tailwind/react/demo1/account/billing/plans">
                                             Billing
                                        </a>
                                   </div>
                              </div>
                         </div>
                         {/* end: container */}
                         {/* begin: container */}
                         <div className="container-fixed">
                              <div className="grid">
                                   <DataTable
                                        title={t("label_payment_history")}
                                        isLoading={isFetching}
                                        data={payHistory}
                                        columns={columns}
                                        defaultPageSize={params.perPage}
                                        totalCount={totalCount}
                                        params={params}
                                        onParamsChange={setParams}
                                        onSearch={(query) => setParams(prev => ({ ...prev, search: query }))}
                                        onSort={(column, order) => console.log(`Sorted in ${order} order`)} bulkActionOptions={{
                                             modelName: "paymentHistory",
                                             allowSendEmail: false,
                                             allowPDFExport: false,
                                             allowCSVExport: false,
                                             allowExelExport: false
                                        }}
                                   />
                              </div>
                         </div>
                         {/* end: container */}
                    </main>
               </WrapperComponent>
          </>
     )
}

export default PaymentHistory;
