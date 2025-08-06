import { FC, PropsWithChildren, useEffect} from "react";
import { useLocation } from "react-router-dom";
import KTComponent, { KTTheme } from "../../metronic/core";
import KTLayout from "../../metronic/app/layouts/demo1";
import KTComponents from "../../metronic/core";


const withThemeProvided = () => (Component: FC<PropsWithChildren>) => (props: PropsWithChildren) => {
  const location = useLocation()
  // const [signOut] = useLazySignoutUserQuery()

  useEffect(() => {
    KTComponents.init()
    KTComponent.init();
    KTLayout.init();
    KTTheme.init();
    KTTheme.createInstances();
  }, [location]);


  return (
    <>
      <Component {...props} />
    </>
  )
}
withThemeProvided.displayName = "WithThemeProvided"

export default withThemeProvided;
