// src/components/InternetConnectionChecker.tsx
import { createContext, useState, useEffect, useContext, FC, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

interface ConnectionContext {
  isOnline: boolean;
}

const ConnectionContext = createContext<ConnectionContext | undefined>(undefined);

export const useConnection = () => {
  const context = useContext(ConnectionContext);
  if (!context) {
    throw new Error('useConnection must be used within a ConnectionProvider');
  }
  return context;
};

const ConnectionProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const { t } = useTranslation()

  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  // const { addToast } = useToast();

  useEffect(() => {
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine);
      if (navigator.onLine) {
        toast.success(t("message_user_online"), {
          closeOnClick: true,
          position: "bottom-right"
        });
      } else {
        toast.error(t("message_user_offline"), {
          closeOnClick: true,
          position: "bottom-right"
        });
      }
    };

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

  return (
    <ConnectionContext.Provider value={{ isOnline }}>
      {children}
    </ConnectionContext.Provider>
  );
};

export default ConnectionProvider
