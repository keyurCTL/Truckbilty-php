import { useState } from "react"
import { CustomLink, Modal } from "../../main"

interface ErrorCardModalProps {
  title?: string
  description?: string
  retryLink: string
  retryLinkText?: string
  className?: string
  isOpen: boolean,
}

export function ErrorCardModal({
  title = "Resource Not found!",
  isOpen,
  description,
  retryLink,
  retryLinkText = "Go back",
  className,
  ...props
}: ErrorCardModalProps) {

  const [isModalOpen, setIsModalOpen] = useState(isOpen)

  return (
    <Modal id="error_card" modalTile={title} isOpen={isModalOpen} onIsOpenChange={setIsModalOpen} size="sm" className="top-[50%]">
      {/* <Modal.Body className="scrollable-y h-[80vh] max-h-[95%]"> */}
      <Modal.Body className="scrollable-y max-h-[95%]">
        <div className="flex flex-col items-center justify-center h-auto" {...props}>
          <div className="mb-10">
            <img alt="image" className="block dark:hidden max-h-[160px]" src="/media/illustrations/29.svg" />
            <img alt="image" className="hidden dark:block max-h-[160px]" src="/media/illustrations/29-dark.svg" />
          </div>
          <h3 className="text-2.5xl font-semibold text-gray-900 text-center mb-2">
            {title}
          </h3>
          {retryLink ?
            <div className="text-md font-medium text-center text-gray-600 mb-10">
              {description}&nbsp;
              <CustomLink to={retryLink} className="text-primary font-medium hover:text-primary-active" replace>
                {retryLinkText}
              </CustomLink>
            </div> : null}
        </div>
      </Modal.Body>
    </Modal>
  )
}
