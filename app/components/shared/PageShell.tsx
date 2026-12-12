import { cn } from "@/lib/utils";

/** Consistent page container — navbar and footer live in the root layout. */
export default function PageShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <main className={cn("mx-auto w-full max-w-3xl px-6 sm:px-10", className)}>{children}</main>
  );
}
