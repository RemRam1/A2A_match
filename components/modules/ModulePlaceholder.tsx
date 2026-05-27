interface PlaceholderProps {
  title: string;
  description?: string;
}

export function ModulePlaceholder({ title, description }: PlaceholderProps) {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-md text-center">
        <h2 className="text-[20px] font-semibold text-ink-800 mb-2">{title}</h2>
        <p className="text-[13px] text-ink-500 leading-relaxed">
          {description ?? "This module is wired into the navigation but not yet implemented. Coming soon."}
        </p>
      </div>
    </div>
  );
}
