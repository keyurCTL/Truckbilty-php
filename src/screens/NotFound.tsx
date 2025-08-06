import { useTranslation } from "react-i18next"
import useAppPaths from "../hooks/useAppPaths"
import { CustomLink } from "../components/ui/main"

const NotFound = () => {
     const { t } = useTranslation()
     const { redirectUrl } = useAppPaths()

     return (
          <div className="flex flex-col items-center justify-center h-screen">
               <div className="mb-10">
                    <img alt="image" className="block dark:hidden max-h-[160px]" src="/media/illustrations/19.svg" />
                    <img alt="image" className="hidden dark:block max-h-[160px]" src="/media/illustrations/19-dark.svg" />
               </div>
               <span className="badge badge-primary badge-outline mb-3">
                    {/* 404 Error */}
                    404
               </span>
               <h3 className="text-2.5xl font-semibold text-gray-900 text-center mb-2">
                    {t("we_have_lost_this_page")}
               </h3>
               <div className="text-md font-medium text-center text-gray-600 mb-10">
                    {t("requested_page_is_missing")}
                    <CustomLink to={redirectUrl} className="text-primary font-medium hover:text-primary-active ms-1">
                         {t("return_to_home")}
                    </CustomLink>
               </div>
          </div>
     )
}

export default NotFound