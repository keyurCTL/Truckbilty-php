import { FC, PropsWithChildren } from "react";
import useTitle from "../../../hooks/useTitle";

interface WrapperComponentProps extends PropsWithChildren {
  title: string
}

const WrapperComponent: FC<WrapperComponentProps> = (props: WrapperComponentProps) => {
  const { children, title } = props
  // for page title to setup.
  useTitle({ title: `TruckBilty - ${title}` });

  return <>{children}</>;
};

WrapperComponent.displayName = "WrapperComponent"

export default WrapperComponent;
