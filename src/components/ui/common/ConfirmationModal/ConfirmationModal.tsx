import { useTranslation } from "react-i18next";
import { cn } from "../../../../lib/utils";
import Modal from "../Modal/Modal";

interface ConfirmationModalProps {
    isOpen: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    hideModalBackdrop?: boolean;
    message: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onConfirm, onCancel, message }) => {
    const { t } = useTranslation()
    if (!isOpen) return null;

    return (
        <>
            <Modal id="confirmation_modal" modalTile="" isOpen={isOpen} onIsOpenChange={onCancel} size="sm">
                <Modal.Body>
                    <div className="mb-10">
                        {/* <img alt="image" className="dark:hidden max-h-[140px]" src="/media/illustrations/6.svg" />
                        <img alt="image" className="light:hidden max-h-[140px]" src="/media/illustrations/6-dark.svg" /> */}
                        <img
                            alt="image"
                            className="dark:hidden h-[140px]"
                            src="/media/illustrations/6.svg"
                        />
                        <img
                            alt="image"
                            className="light:hidden h-[140px]"
                            src="/media/illustrations/6-dark.svg"
                        />
                    </div>
                    <p className="text-center">{message}</p>
                </Modal.Body>
                <Modal.Footer className="border-t-0">
                    <div className='flex space-x-3 flex-row space-y-0 pb-5'>
                        <button className="btn btn-light" onClick={onCancel}><i className="ki-filled ki-cross-square"></i> <span>{t("cancel")}</span></button>
                        <button className="btn btn-primary" onClick={onConfirm}><i className="ki-filled ki-shield-tick"></i><span>{t("confirm")}</span></button>
                    </div>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default ConfirmationModal;
