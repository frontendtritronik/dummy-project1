import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { SentLinkMessage } from '@/features/auth/components/SentLinkMessage';
import { useForgotPassword } from './useForgotPassword';

export function ForgotPasswordPage() {
  const { t } = useTranslation();
  const { form, theme, isSuccess, isPending, setIsSuccess, handleSubmit } =
    useForgotPassword();

  return (
    <main data-theme={theme}>
      <Card>
        <CardContent>
          {isSuccess ? (
            <SentLinkMessage onResend={() => setIsSuccess(false)} />
          ) : (
            <>
              <h2>{t('forgotPassword.title')}</h2>
              <p>{t('forgotPassword.subtitle')}</p>

              <Form {...form}>
                <form onSubmit={handleSubmit}>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('forgotPassword.email')}</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder={t('forgotPassword.emailPlaceholder')}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" disabled={isPending}>
                    {isPending
                      ? t('forgotPassword.submitting')
                      : t('forgotPassword.submit')}
                  </Button>
                </form>
              </Form>

              <Link to="/login">{t('forgotPassword.login')}</Link>
            </>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
