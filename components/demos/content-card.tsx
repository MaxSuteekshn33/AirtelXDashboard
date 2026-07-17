import { PLATFORM_META, type ContentItem } from "@/data/mock";

export function ContentCard({
  item,
  progress,
  compact = false,
}: {
  item: ContentItem;
  progress?: number;
  compact?: boolean;
}) {
  const platform = PLATFORM_META[item.platform];
  return (
    <div
      className={`group relative shrink-0 overflow-hidden rounded-xl border border-white/[0.08] ${
        compact ? "w-40" : "w-full"
      }`}
      style={{
        background: `linear-gradient(160deg, ${item.gradient[0]}, ${item.gradient[1]})`,
      }}
    >
      <div className={`flex flex-col justify-between p-3 ${compact ? "h-24" : "h-32"}`}>
        <span
          className="self-start rounded px-1.5 py-0.5 text-[9px] font-bold tracking-wide"
          style={{ backgroundColor: platform.color, color: platform.textColor }}
        >
          {platform.label}
        </span>
        <div>
          <p className="text-sm font-semibold leading-tight text-white line-clamp-2">{item.title}</p>
          {!compact && <p className="text-[11px] text-white/50 mt-1">{item.meta}</p>}
        </div>
      </div>
      {typeof progress === "number" && (
        <div className="h-1 w-full bg-white/10">
          <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
        </div>
      )}
    </div>
  );
}
