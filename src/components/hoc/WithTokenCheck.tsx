import React from 'react';
import { useLocation, Navigate } from 'react-router-dom';
import useAppPaths from '../../hooks/useAppPaths';

interface WithTokenCheckProps {
  token?: string;
}

function withTokenCheck<T extends WithTokenCheckProps>(WrappedComponent: React.ComponentType<T>) {
  const { getPagePath } = useAppPaths()
  return function (props: Omit<T, 'token'>) {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const token = queryParams.get('token');

    if (!token) {
      return <Navigate to={getPagePath("sign-in")} state={{ from: location }} replace />; // Redirect to login or any other page
    }

    return <WrappedComponent {...(props as T)} token={token} />;
  };
}

export default withTokenCheck;
