import { LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { SentLinkMessage } from '@/features/auth/components/SentLinkMessage';
import { useExpiredLink } from './useExpiredLink';

export function ExpiredLinkPage() {
  const { theme, loading, isSuccess, handleResend, goToLogin, resetSuccess } =
    useExpiredLink();

  return (
    <main data-theme={theme}>
      <header>
        <Button type="button" variant="outline" onClick={goToLogin}>
          Log In
          <LogIn aria-hidden="true" size={16} />
        </Button>
      </header>

      <Card>
        <CardContent>
          {isSuccess ? (
            <SentLinkMessage onResend={resetSuccess} />
          ) : (
            <>
              <h2>Whoops, that&apos;s an expired link</h2>
              <p>
                This password reset link has expired for security reasons. Click
                below to request a new one.
              </p>
              <Button
                type="button"
                disabled={loading}
                onClick={() => void handleResend()}
              >
                {loading ? 'Sending...' : 'Resend Reset Link'}
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
