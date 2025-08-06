import { FC } from "react"
import { cn } from "../../../../lib/utils"
import { useTranslation } from "react-i18next"

interface FeedbackProps {
    text: string
    className?: string,
    isValid?: boolean
    isInValid?: boolean,
}

const Feedback: FC<FeedbackProps> = (props) => {
    const { text, isInValid, isValid, className } = props
    // const { t } = useTranslation()
    return (
        <div className={cn(className, "flex")}>
            {/* <span role="alert" className={cn(`text-[0.75rem] opacity-90 font-medium`, { "text-success": isValid }, { 'text-danger': isInValid })}>{t(text)}</span> */}
            <span role="alert" className={cn(`text-[0.75rem] opacity-90 font-medium`, { "text-success": isValid }, { 'text-danger': isInValid })}>{text}</span>
        </div>
    )
}

export default Feedback