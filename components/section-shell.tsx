import { cn } from "@/lib/utils";
import { Container } from "./container";

export function SectionShell({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("relative py-20 sm:py-24", className)}>
      <Container>{children}</Container>
    </section>
  );
}
