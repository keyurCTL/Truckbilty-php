import { CustomLink } from "../../main"

interface ErrorCardProps {
  title?: string
  description?: string
  retryLink: string
  retryLinkText?: string
  className?: string
}

export function ErrorCard({
  title = "Resource Not found!",
  description,
  retryLink,
  retryLinkText = "Go back",
  className,
  ...props
}: ErrorCardProps) {

  return (
    <div className="flex flex-col items-center justify-center h-screen" {...props}>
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
  )
}
