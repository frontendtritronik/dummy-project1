import { Button } from '@/components/ui/button';

export interface SentLinkMessageProps {
  onResend: () => void;
}

export function SentLinkMessage({ onResend }: SentLinkMessageProps) {
  return (
    <section aria-label="Reset link sent">
      <h2>Check your inbox</h2>
      <p>We have sent a password reset link to your email address.</p>
      <Button type="button" variant="outline" onClick={onResend}>
        Send another link
      </Button>
    </section>
  );
}
