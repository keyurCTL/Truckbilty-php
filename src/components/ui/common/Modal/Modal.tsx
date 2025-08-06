import React, { ReactNode, forwardRef, useEffect, useRef } from "react";
import { cn } from "../../../../lib/utils";
import { Button } from "../../main";

interface ModalProps {
    id: string;
    isOpen: boolean;
    onIsOpenChange: (val: boolean) => void;
    size?: "sm" | "md" | "lg";
    modalTile?: string;
    isDismissable?: boolean;
    hideModalBackdrop?: boolean;
    children: ReactNode;
    isPreview?: boolean;
    ModalClassName?: string;
    className?: string;
    backDropClassName?: string;
}

const Modal: React.FC<ModalProps> & {
    Body: React.FC<{ className?: string; children: ReactNode }>;
    Footer: React.FC<{ className?: string; children: ReactNode }>;
} = (props) => {
    const { id, children, size, isOpen, onIsOpenChange, hideModalBackdrop, isDismissable, modalTile, ModalClassName, backDropClassName, className } = props;

    const modalRef = useRef<HTMLDivElement>(null);
    console.log("modalRef.current.scrollTop", modalRef);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "instant" });
    };

    const handleClose = () => {
        onIsOpenChange(false);
    };

    return (
        <>
            <div
                ref={modalRef}
                className={cn("modal z-[95]", { "open block": isOpen }, ModalClassName)}
                data-modal="true"
                id={id}
                role="dialog"
                aria-modal={`${isOpen}`}
                tabIndex={-1}
            >
                <div
                    className={cn(
                        "modal-content max-w-[600px] modal-center-y",
                        { "max-w-[400px]": size === "sm" },
                        { "lg:max-w-[800px]": size === "md" },
                        { "lg:max-w-[1100px]": size === "lg" },
                        className
                    )}
                >
                    <div className="modal-header border-b-0">
                        <h3 className="modal-title">{modalTile || ""}</h3>
                        {isDismissable && (
                            <Button className="btn-xs btn-icon btn-light" onClick={handleClose}>
                                <i className="ki-duotone ki-cross"></i>
                            </Button>
                        )}
                    </div>
                    {children}
                </div>
            </div>
            {isOpen && !hideModalBackdrop && (
                <div className={cn("modal-backdrop transition-all duration-300 z-[94]", backDropClassName)}></div>
            )}
        </>
    );
};

// Define Modal.Body and Modal.Footer
const ModalBody: React.FC<{ className?: string; children: ReactNode }> = ({ children, className }) => (
    <div className={cn("modal-body flex flex-col items-center pt-0 pb-10", className)}>{children}</div>
);

const ModalFooter: React.FC<{ className?: string; children: ReactNode }> = ({ children, className }) => (
    <div className={cn("modal-footer justify-center", className)}>
        <div className="flex gap-4">{children}</div>
    </div>
);

// Attach subcomponents to Modal
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;

export default Modal;
