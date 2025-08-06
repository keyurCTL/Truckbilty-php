import { ReactNode } from 'react';

export interface LoadingWrapperProps {
  loading: boolean;
  children: ReactNode;
  loadingComponent: ReactNode;
}

const LoadingWrapper = (props: LoadingWrapperProps) => {
  const { loading = false, children, loadingComponent } = props;

  if (loading) {
    return <>{loadingComponent}</>;
  }

  return children;
};

export default LoadingWrapper