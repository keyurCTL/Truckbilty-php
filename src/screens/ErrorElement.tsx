import { useTranslation } from "react-i18next"
import useAppPaths from "../hooks/useAppPaths"
import { CustomLink } from "../components/ui/main"

const ErrorElement = () => {
    const {t} = useTranslation()
    const {redirectUrl} = useAppPaths()

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-[var(--tw-card-background-color)]">
            <div className="mb-10">
                <img alt="image" className="block dark:hidden max-h-[160px]" src="/media/illustrations/10.svg" />
                <img alt="image" className="hidden dark:block max-h-[160px]" src="/media/illustrations/10-dark.svg" />
            </div>
            <span className="badge badge-primary badge-outline mb-3">
                505
            </span>
            <h3 className="text-2.5xl font-semibold text-gray-900 text-center mb-2">
                {t("error_something_went_wrong")}
            </h3>
            <div className="text-md font-medium text-center text-gray-600 mb-10">
                {t("some_error_loading_the_page")}&nbsp;
                <CustomLink to={redirectUrl} className="text-primary font-medium hover:text-primary-active">
                    {t("return_to_home")}
                </CustomLink>
            </div>
        </div>
    )
}

export default ErrorElement