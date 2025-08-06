import { useTranslation } from "react-i18next";
import { TableProps } from "./types";
import { useEffect, useState } from "react";
import { cn } from "../../../../lib/utils";
import { Button, DataTableBulkAction, LoadingWrapper } from "../../main";
import DataTableDataLoadSkeleton from "./DataTableDataLoadSkeleton";
import { KTModal } from "../../../../metronic/core";

export const DataTable = <T,>({
  title = "Records",
  data = [],
  isLoading,
  isLoadingBulkAction,
  columns,
  pageSizeOptions = [5, 10, 25, 50],
  // defaultPageSize = pageSizeOptions[0],
  params,
  bulkActionItems,
  bulkActionOptions: { modelName, allowCSVExport, allowExelExport, allowPDFExport, allowSendEmail },
  onBulkAction,
  onBulkActionItemsChange,
  onSearch,
  onSort,
  onParamsChange,
  totalCount,
}: TableProps<T>) => {
  const { t } = useTranslation();
  const [sortColumn, setSortColumn] = useState<keyof T | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  console.log("columns?.length", columns?.length);

  // Handle search functionality
  useEffect(() => {
    const handler = setTimeout(() => {
      if (onSearch) {
        onSearch(searchQuery)
      }
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  // Handle sorting functionality
  const handleSort = (columnKey: keyof T) => {
    const order = sortColumn === columnKey && sortOrder === 'asc' ? 'desc' : 'asc';
    setSortColumn(columnKey);
    setSortOrder(order);
    if (onSort) {
      onSort(columnKey, order);
    }
    if (onParamsChange) {
      onParamsChange(prev => ({
        ...prev,
        sortBy: String(columnKey),
        order: order,
      }));
    }
  };

  // Handle page size change
  const handlePageSizeChange = (newPageSize: number) => {
    onParamsChange(prev => ({
      ...prev,
      perPage: newPageSize,
      page: 1
    }))
  };

  // Handle pagination
  // const data = useMemo(() => {
  //   const sortedData = [...data];
  //   if (sortColumn) {
  //     sortedData.sort((a, b) => {
  //       const aValue = a[sortColumn];
  //       const bValue = b[sortColumn];
  //       if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
  //       if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
  //       return 0;
  //     });
  //   }
  //   const startIndex = (params.page - 1) * params.pageSize;

  //   // return sortedData.slice(startIndex, startIndex + params.pageSize);
  //   return sortedData
  // }, [data, params.page, params.pageSize, sortColumn, sortOrder]);

  // Handle page change
  // const totalPages = Math.ceil(data.length / params.pageSize);
  const totalPages = Math.ceil(totalCount / params.perPage);
  // console.log("totalPages", totalPages);
  console.log("params", params);

  const handleBulkItemsClear = () => {
    if(onBulkActionItemsChange){
      onBulkActionItemsChange(() => [])
    }
  }
  // console.log([...data.map((item) => item["_id"])]);

  const toggleBulkSelect = () => {

    if (bulkActionItems?.length == data?.length) {
      onBulkActionItemsChange(() => [])
    } else {
      onBulkActionItemsChange(() => [...data.map((item) => item["_id"])])
    }
  }

  // const checkIsItemAvail = row => (bulkActionItems?.length > 0 && bulkActionItems?.find(bI => bI == row[Object.keys(row)["_id"]]) ? true : false)
  const checkIsItemAvail = row => (bulkActionItems?.length > 0 && bulkActionItems?.find(bI => bI == row["_id"]) ? true : false)

  const handleItemCheck = (row) => {
    if (bulkActionItems?.find(bI => bI == row["_id"])) {
      onBulkActionItemsChange((prev) => [...prev.filter((prevItem) => prevItem != row["_id"])])
    } else {
      onBulkActionItemsChange((prev) => [...prev, row["_id"]])
    }
    // onBulkActionItemsChange((prev) => [...data.map((item) => item[Object.keys(item)[0]])])
  }

  useEffect(() => {
    if (onBulkAction) {
      const deleteAllModalEl: any = document.querySelector('#delete_all_modal');
      const deleteAllModal = KTModal.getInstance(deleteAllModalEl) || new KTModal(deleteAllModalEl);

      if (deleteAllModal?.isOpen() && bulkActionItems?.length == 0) {
        deleteAllModal.hide();
      }

      return () => {
        deleteAllModal.hide();
      };
    }
  }, [bulkActionItems]);

  // if (isLoading) return (<DataTableSkeleton columnCount={columns?.length} rowCount={data?.length} />)

  return (
    <>
      <div className="card card-grid h-full min-w-full">
        <div className="card-header flex-col md:flex-row gap-2">
          <div className="flex flex-col md:flex-row items-center gap-2">
            <h3 className="card-title">{title}</h3>
            <DataTableBulkAction
              bulkItems={bulkActionItems}
              bulkActionOptions={{
                modelName: modelName,
                allowPDFExport: allowPDFExport,
                allowExelExport: allowExelExport,
                allowCSVExport: allowCSVExport,
                allowSendEmail: allowSendEmail,
              }}
              onBulkItemsChange={onBulkActionItemsChange}
              onBulkItemsClear={handleBulkItemsClear} />
          </div>
          <div className="input input-sm max-w-48">
            <i className="ki-duotone ki-magnifier"></i>
            <input type="text"
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..." />
          </div>
        </div>
        <div className="card-body">
          <div className="scrollable-x-auto">
            <table className="table table-auto table-border" data-datatable-table="true">
              <thead>
                <tr>
                  {data?.length && onBulkActionItemsChange ? <th className="w-14">
                    {/* <input className="checkbox checkbox-sm" checked={(data?.length && bulkActionItems?.length > 0)} defaultChecked={(data?.length && bulkActionItems?.length > 0)} data-datatable-check="true" type="checkbox" onChange={toggleBulkSelect} /> */}
                    <input className="checkbox checkbox-sm" checked={(data?.length && bulkActionItems?.length && bulkActionItems?.length == data?.length)} defaultChecked={(data?.length && bulkActionItems?.length > 0)} data-datatable-check="true" type="checkbox" onChange={toggleBulkSelect} />
                  </th> : null}
                  {columns.map((col) => (
                    <th
                      key={String(col.key)}
                      className={`min-w-[100px] ${col.sortable ? 'cursor-pointer' : ''}`}
                      onClick={() => col.sortable && handleSort(col.key as keyof T)}
                    >
                      <span className={cn("sort", { "asc": sortColumn === col.key && sortOrder === "asc" }, { "desc": sortColumn === col.key && sortOrder === "desc" })}>
                        <span className="sort-label">{col.label}</span>
                        {col.sortable && <span className="sort-icon"></span>}
                      </span>
                      {/* {col.key == "action" && bulkActionItems?.length && onBulkAction ?
                        <Button className="btn-sm w-auto text-danger" onClick={onBulkAction}>
                          <i className="ki-duotone ki-trash"></i>
                        </Button> : null} */}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <LoadingWrapper loading={isLoading} loadingComponent={<DataTableDataLoadSkeleton rowCount={params.perPage} columnCount={(columns?.length)} />}>
                  {!isLoading && data?.length ? data.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {onBulkActionItemsChange ?
                        <td className="w-14">
                          <input className="checkbox checkbox-sm" data-datatable-check="true" type="checkbox" checked={checkIsItemAvail(row)} defaultChecked={checkIsItemAvail(row)} onChange={() => handleItemCheck(row)} />
                        </td> : null}
                      {columns.map((column) => (
                        <td key={String(column.key)} className="px-5 py-5 border-b border-gray-20 text-sm">
                          {column.customRender ? column.customRender(row) : String(row[column.key as keyof T])}
                        </td>
                      ))}
                    </tr>
                  )) : null}
                  {!isLoading && !data?.length ? <tr><td className="px-5 py-5 border-b border-gray-20 text-sm">{t("no_records")}</td></tr> : null}
                </LoadingWrapper>
              </tbody>
            </table>
          </div>
        </div>
        <div className="card-footer justify-center md:justify-between flex-col md:flex-row gap-3 text-gray-600 text-2sm font-medium">
          <div className="flex items-center gap-2">
            {t("show")}
            <select
              className="select select-sm w-16"
              value={params.perPage}
              onChange={(e) => handlePageSizeChange(Number(e.target.value))}
              data-datatable-size="true"
              name="perpage"
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            {t("per_page")}
          </div>
          <div className="flex items-center gap-4">
            <div className="pagination" data-datatable-pagination="true">
              <button
                disabled={params.page === 1 || (!data?.length)}
                onClick={() => {
                  handleBulkItemsClear()
                  onParamsChange(prev => ({
                    ...prev, page: prev.page - 1
                  }))
                }}
                className="btn"
              >
                <i className="ki-duotone ki-black-left"></i>
              </button>
              <span data-datatable-info="true">
                {t("page")} {params.page} {"of"} {totalPages}
              </span>
              <button
                disabled={(params.page === totalPages) || (!data?.length)}
                onClick={() => {
                  handleBulkItemsClear()
                  onParamsChange(prev => ({
                    ...prev, page: prev.page + 1
                  }))
                }}
                className="btn"> <i className="ki-duotone ki-black-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
      {onBulkAction ?
        <div className="modal" data-modal="true" id="delete_all_modal">
          <div className="modal-content max-w-[400px] top-[30%]">
            <div className="modal-header">
              <h3 className="modal-title">
                {t("please_confirm")}
              </h3>
              <button className="btn btn-xs btn-icon btn-light" data-modal-dismiss="true">
                <i className="ki-outline ki-cross">
                </i>
              </button>
            </div>
            <div className="modal-body">
              {t("are_you_sure_want_to_delete")}
            </div>
            <div className="modal-footer justify-end">
              <div className="flex gap-4">
                <Button className="btn btn-light w-auto" data-modal-dismiss="true">
                  <i className="ki-filled ki-cross-square"></i> <span>{t("cancel")}</span>
                </Button>
                <Button className="w-auto btn-danger" onClick={onBulkAction} disabled={isLoadingBulkAction}>
                  {isLoadingBulkAction ? <i className="ki-filled ki-abstract-32"></i> : <i className="ki-duotone ki-trash"></i>}
                  {t("delete")}
                </Button>
              </div>
            </div>
          </div>
        </div> : null}
    </>
  );
};