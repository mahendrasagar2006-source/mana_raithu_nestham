import { Sprout } from "lucide-react";

interface EmptyStateProps {
  message: string;
}

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-white/60 px-6 py-16 text-center">
      <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-sand text-leaf">
        <Sprout className="size-6" aria-hidden />
      </span>
      <p className="mt-4 text-sm text-muted">{message}</p>
    </div>
  );
}
