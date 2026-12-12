interface SectionHeaderProps {
  index: string;
  title: string;
  description?: string;
}

/**
 * Numbered section heading used on the About page.
 *
 * @example <SectionHeader index="01" title="Experience" />
 */
export default function SectionHeader({ index, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3">
        <span className="eyebrow text-primary">{index}</span>
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <span className="h-px flex-1 bg-border" aria-hidden />
      </div>
      {description && <p className="mt-2 text-sm text-muted-foreground">{description}</p>}
    </div>
  );
}
