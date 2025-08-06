import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../main";
import { cn } from "../../../../lib/utils";

export interface AnchorButtonProps{
  href: string;
  children: ReactNode
  className?: string;
}

export default function AnchorButton(props: AnchorButtonProps) {
  const { href, children, className } = props

  return (
    <Link to={href ? href : "/"}><Button type="button" className={className}>{children ? children : "Link"}  </Button></Link>
  )
}
