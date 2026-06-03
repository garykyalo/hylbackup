import { useState, useEffect } from "react";
export function DataState({
  isLoading,
  data,
  title,
}: {
  isLoading: boolean;
  data: unknown;
  title: string;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!data) {
      const t = setTimeout(() => setReady(true), 2); // wait 300ms before showing "not found"
      return () => clearTimeout(t);
    }
    setReady(false);
  }, [data]);

  if (isLoading || !ready)
    return <div className="text-muted p-3">Loading {title}...</div>;

  if (!data) return <div className="text-muted p-3">Hold on ...</div>;

  return null;
}
