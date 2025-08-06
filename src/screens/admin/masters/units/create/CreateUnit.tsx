import { Dispatch, SetStateAction } from 'react';
import UnitForm from '../UnitForm';

type CreateUnitProps = {
     isOpen: boolean,
     isPreview?: boolean,
     isAddNew?: boolean,
     onOpenChange: Dispatch<SetStateAction<boolean>>,
     onAddOtherItem?: (item: string) => void,
}

const CreateUnit = ({ isOpen, isPreview, onOpenChange, ...props }: CreateUnitProps) => {
     return (
          <UnitForm isOpen={isOpen} isPreview={isPreview} onOpenChange={onOpenChange} {...props} />
     )
}

export default CreateUnit