import { FC } from "react"
import { LinkProps, Link } from "react-router-dom"
import { cn } from "../../../../lib/utils"

interface CustomLinkProps extends LinkProps {
  className?: string
}

const CustomLink: FC<CustomLinkProps> = (props) => {
  const { children, to, className, ...restProps } = props
  return (
    <Link to={to} className={cn(`text-2sm link shrink-0`, className)} {...restProps}>
      {children}
    </Link>
  )
}

export default CustomLink