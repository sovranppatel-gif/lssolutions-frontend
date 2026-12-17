import { cn } from "@/lib/utils";

export function PageContainer({ children, className = "" }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10", className)}>
      {children}
    </div>
  );
}
