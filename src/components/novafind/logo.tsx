import { Target } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Target className="size-7 text-primary" />
      <h1 className="text-xl font-bold tracking-tight text-sidebar-foreground">
        NOVAFind
      </h1>
    </div>
  );
}
