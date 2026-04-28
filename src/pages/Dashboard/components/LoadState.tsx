export function DataState({
  isLoading,
  data,
  title,
}: {
  isLoading: boolean;
  data: unknown;
  title: string;
}) {
  if (isLoading)
    return <div className="text-muted p-3">Loading {title} ...</div>;

  if (!data) return <div className="text-danger p-3">{title} not found.</div>;

  return null;
}
