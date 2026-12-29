import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';

export function useRequireAuth() {
  const router = useRouter();
  const { user } = useAuth();
  return () => {
    if (!user) {
      router.push('/(auth)/login');
      return false;
    }
    return true;
  };
}