import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@/providers/theme-provider';

export function useExpiredLink() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleResend = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 100));
    setLoading(false);
    setIsSuccess(true);
  };

  const goToLogin = () => {
    navigate('/login');
  };

  const resetSuccess = () => {
    setIsSuccess(false);
  };

  return {
    theme,
    loading,
    isSuccess,
    handleResend,
    goToLogin,
    resetSuccess,
  };
}
