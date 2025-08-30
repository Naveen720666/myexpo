// contexts/AuthContext.tsx
import { ReactNode, createContext, useContext, useState } from 'react';
import { useRouter } from 'expo-router';

interface AuthContextType {
  isAuthenticated: boolean;
  frist: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  const frist = () => {
    setIsAuthenticated(true);
    router.replace('/'); // Redirect to home after login
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, frist }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
