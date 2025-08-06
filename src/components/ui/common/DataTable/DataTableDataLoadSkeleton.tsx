import Skeleton from "../Skeleton/skeleton";

interface DataTableDataLoadSkeletonProps {
  columnCount: number;
  rowCount?: number;
}

function DataTableDataLoadSkeleton({
  columnCount,
  rowCount = 10,
}: DataTableDataLoadSkeletonProps) {

  return (
    <>
    {/* <tbody> */}
      {Array.from({ length: rowCount }).map((_, rowIndex) => (
        <tr key={rowIndex}>
          {Array.from({ length: (columnCount) }).map((_, colIndex) => (
            <td key={colIndex} className="px-5 py-5 border-b border-gray-20 text-sm">
              <Skeleton className="h-6 w-full" />
            </td>
          ))}
        </tr>
      ))}
    {/* </tbody> */ }
    </>
  );
}
export default DataTableDataLoadSkeleton
