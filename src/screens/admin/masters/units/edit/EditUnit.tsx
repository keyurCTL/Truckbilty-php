import { ErrorCardModal } from "../../../../../components/ui/main"
import useAppPaths from "../../../../../hooks/useAppPaths"
import { useViewUnitQuery } from "../../../../../store/features/admin/masters/units/unitsApiSlice"
import { Unit } from "../../../../../store/features/admin/masters/units/unitsState"
import UnitForm from "../UnitForm"

const EditUnit = ({ unitId, isOpen, isPreview, onOpenChange }) => {
    const { getPagePath } = useAppPaths()

//     console.log("unitId", unitId);
    
    const { data, isLoading, isError, error } = useViewUnitQuery(`${unitId}`)
    const typedError = error as any;
    const unitInfo: Unit = data?.data

    if (data != undefined && !isLoading && !unitInfo || isError) return (<ErrorCardModal isOpen={(data != undefined && !isLoading && !unitInfo || isError)} title={`${typedError?.status} ${typedError?.data?.error}`} description={!isError ? data?.message : typedError?.data?.message} retryLink="" />)

    return (
        <>
            {unitInfo ? <UnitForm unitId={unitId} unitInfo={unitInfo} isPreview={isPreview} isOpen={isOpen} onOpenChange={onOpenChange} /> : null}
        </>
    )
}

export default EditUnit