import { useTranslation } from "react-i18next"
import useAppPaths from "../../../../hooks/useAppPaths"
import { CustomLink } from "../../../../components/ui/main"

const ErrorElement = ({ statusCode, errorMessage }) => {
     const { t } = useTranslation()
     const { redirectUrl } = useAppPaths()

     return (
          <div className="flex items-center justify-center gap-20 h-screen bg-[url('/media/images/grey_lines_white_background.png')] dark:bg-[url('/media/images/grey_lines_white_background_dark.png')] bg-cover bg-no-repeat">
               <div className="mb-10">
                    <img alt="image" className="block dark:hidden max-h-[260px]" src="/media/illustrations/23.svg" />
                    <img alt="image" className="hidden dark:block max-h-[260px]" src="/media/illustrations/23-dark.svg" />
               </div>
               <div className="flex flex-col items-center justify-center gap-4">
                    <span className="badge badge-primary badge-outline mb-3">
                         {statusCode}
                    </span>
                    <h3 className="text-2.5xl font-semibold text-gray-900 text-center mb-2">
                         {errorMessage}
                    </h3>
                    <div className="text-md font-medium text-center text-gray-600 mb-10">
                         {t("some_error_loading_the_page")}&nbsp;
                         <CustomLink to={redirectUrl} className="text-primary font-medium hover:text-primary-active">
                              {t("return_to_home")}
                         </CustomLink>
                    </div>
               </div>
          </div>
     )
}

export default ErrorElement