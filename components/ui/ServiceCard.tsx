import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  className?: string;
}

export function ServiceCard({
  title,
  description,
  icon: Icon,
  href,
  className,
}: ServiceCardProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col items-start overflow-hidden rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg dark:hover:border-accent/50",
        className,
      )}
    >
      <div className="mb-4 rounded-full bg-secondary p-3 transition-colors group-hover:bg-accent group-hover:text-accent-foreground dark:bg-slate-800">
        <Icon className="h-6 w-6 text-primary group-hover:text-white dark:text-white" />
      </div>
      <h3 className="mb-2 text-xl font-bold font-serif text-foreground">
        {title}
      </h3>
      <p className="mb-4 text-muted-foreground line-clamp-3">{description}</p>
      <Link
        href={href}
        className="mt-auto inline-flex items-center text-sm font-medium text-accent hover:text-accent/80 hover:underline"
      >
        En savoir plus{" "}
        <span aria-hidden="true" className="ml-1">
          &rarr;
        </span>
      </Link>
    </div>
  );
}
