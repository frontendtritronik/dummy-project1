export interface AccessDeniedStateProps {
  title?: string;
  description?: string;
  onGoBack?: () => void;
}

export function AccessDeniedState({
  title = 'Access denied',
  description = 'You do not have permission to view this page.',
  onGoBack,
}: AccessDeniedStateProps) {
  return (
    <section aria-label="Access denied">
      <h1>{title}</h1>
      <p>{description}</p>
      {onGoBack && (
        <button type="button" onClick={onGoBack}>
          Back to dashboard
        </button>
      )}
    </section>
  );
}
