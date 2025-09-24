import { useState } from 'react';
import AuthService from '../services/auth_service';
import { User } from '../models/user';

export const useAuthProvider = () => {
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await AuthService.login(email, password);
      const user = result.user;
      user.token = result.token; // attach token
      setUserData(user);
      return result;
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { login, userData, loading, error };
};
