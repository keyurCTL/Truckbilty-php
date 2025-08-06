import { Link, useLocation } from "react-router-dom"
import { firstLetterCapital } from "../../../../lib/utils";

const Breadcrumbs = () => {
    const location = useLocation()
    let currLink = [];
    const crumbs = location.pathname?.split("/").filter((crumb:string) => crumb !== "").map((crumb:string) => {
        currLink.push(`/${crumb}`)
        return (
                <Link to={currLink?.join("")} className="menu-link text-nowrap text-sm text-gray-800 font-medium menu-item-hover:text-primary menu-item-active:text-gray-900 menu-item-active:font-medium">{firstLetterCapital(crumb)}</Link>
        )
    })
  return (
    <div className="menu-item">
        {crumbs}
    </div>
  )
}

export default Breadcrumbs