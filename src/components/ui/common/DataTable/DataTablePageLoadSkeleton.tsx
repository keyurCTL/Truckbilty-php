import { useTranslation } from "react-i18next";
import Skeleton from "../Skeleton/skeleton";

interface DataTablePageLoadSkeletonProps {
  title?: string;
  columnCount: number;
  rowCount?: number;
}

function DataTablePageLoadSkeleton({
  title = "Records",
  columnCount,
  rowCount = 10,
}: DataTablePageLoadSkeletonProps) {
  const { t } = useTranslation()
  return (
    <div className="card">
      <div className="card-header flex-col md:flex-row gap-1">
        <h3 className="card-title">{title}</h3>
        <Skeleton className="input input-sm max-w-48" />
      </div>
      <div className="card-body">
        <div className="scrollable-x-auto">
          <table className="table table-auto table-border" data-datatable-table="true">
            <thead>
              <tr>
                {Array.from({ length: columnCount }).map((_, i) => (
                  <th key={i} className="min-w-[100px]">
                    <Skeleton className="h-6 w-full" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: rowCount }).map((_, rowIndex) => (
                <tr key={rowIndex}>
                  {Array.from({ length: columnCount }).map((_, colIndex) => (
                    <td key={colIndex} className="px-5 py-5 border-b border-gray-20 text-sm">
                      <Skeleton className="h-6 w-full" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card-footer">
        <div className="card-footer justify-center md:justify-between flex-col md:flex-row gap-3 text-gray-600 text-2sm font-medium">
          <div className="flex items-center gap-2">
            {t("show")}
            <Skeleton className="h-8 w-16" />
            {t("per_page")}
          </div>
          <div className="flex items-center gap-4">
            <div className="pagination" data-datatable-pagination="true">
              <Skeleton className="h-8 w-8 p-0" />
              <span data-datatable-info="true">
                <Skeleton className="h-6 w-24" />
              </span>
              <Skeleton className="h-8 w-8 p-0" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DataTablePageLoadSkeleton
