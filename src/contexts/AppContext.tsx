import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AppContextType {
  currentService: string | null;
  loading: boolean;
  loadExternalService: (serviceName: string) => void;
  setLoading: (loading: boolean) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentService, setCurrentService] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const loadExternalService = (serviceName: string) => {
    setLoading(true);
    setCurrentService(serviceName);
    // Simulate loading or wait for iframe load event
    // The actual loading state might be handled by the Iframe component via onLoad
  };

  return (
    <AppContext.Provider value={{
      currentService,
      loading,
      loadExternalService,
      setLoading,
      sidebarCollapsed,
      setSidebarCollapsed
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
