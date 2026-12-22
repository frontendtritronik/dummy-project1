import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { z } from 'zod';
import { authProvider } from '@/providers/auth-provider';
import { useTheme } from '@/providers/theme-provider';

export const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email'),
});

export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export function useForgotPassword() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [isSuccess, setIsSuccess] = useState(false);

  const mutation = useMutation({
    mutationFn: async (values: ForgotPasswordValues) => {
      const response = await authProvider.forgotPassword(values.email);
      if (!response.success && response.error) {
        throw new Error(response.error.message);
      }
      return response;
    },
    onError: (error: Error) => {
      toast.error(error.message || t('forgotPassword.errors.generic'));
    },
    onSuccess: () => {
      setIsSuccess(true);
    },
  });

  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const handleSubmit = form.handleSubmit((values) => {
    mutation.mutate(values);
  });

  return {
    form,
    theme,
    isSuccess,
    isPending: mutation.isPending,
    setIsSuccess,
    handleSubmit,
  };
}
