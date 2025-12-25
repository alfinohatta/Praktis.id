import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Icons.logo className="h-6 w-6 text-primary" />
      <span className="text-xl font-bold tracking-tight text-foreground">
        Praktis.id
      </span>
    </div>
  );
}
