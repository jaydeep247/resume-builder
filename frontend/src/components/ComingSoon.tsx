import { PageHeader } from "@/components/PageHeader";
import { Construction } from "lucide-react";

export function ComingSoon({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="rounded-3xl border-2 border-dashed border-border bg-card/30 p-16 text-center">
        <div className="size-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center mb-4">
          <Construction className="size-6" />
        </div>
        <p className="text-base font-bold">Module ready for connection</p>
        <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">
          The UI scaffold is in place. Wire up your data source to bring this section to life.
        </p>
      </div>
    </div>
  );
}
