"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  GENRES,
  GENRE_COLOR_STYLES,
  getGenreById,
  type GenreId,
} from "@/lib/genres";

interface GenreBadgeProps {
  genreId: GenreId | string;
  active?: boolean;
  size?: "xs" | "sm" | "md";
  count?: number;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  showDot?: boolean;
}

const SIZE_CLASSES: Record<"xs" | "sm" | "md", string> = {
  xs: "px-2 py-0.5 text-[11px] gap-1",
  sm: "px-2.5 py-0.5 text-xs gap-1.5",
  md: "px-3 py-1 text-sm gap-1.5",
};

export function GenreBadge({
  genreId,
  active = false,
  size = "sm",
  count,
  href,
  onClick,
  className,
  showDot = false,
}: GenreBadgeProps) {
  const genre = getGenreById(genreId);
  const label = genre?.label ?? genreId;
  const styles = genre
    ? GENRE_COLOR_STYLES[genre.color]
    : {
        badge: "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200",
        badgeActive: "bg-gray-800 text-white border-gray-800 hover:bg-gray-900",
        dot: "bg-gray-400",
      };

  const baseClass = cn(
    "inline-flex items-center rounded-full border font-medium transition-colors whitespace-nowrap",
    SIZE_CLASSES[size],
    active ? styles.badgeActive : styles.badge,
    (href || onClick) && "cursor-pointer",
    className,
  );

  const content = (
    <>
      {showDot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full shrink-0",
            active ? "bg-white/90" : styles.dot,
          )}
        />
      )}
      <span>{label}</span>
      {count !== undefined && (
        <span
          className={cn(
            "text-[10px] font-semibold opacity-75",
            active ? "text-white" : "",
          )}
        >
          {count}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link prefetch={false} href={href} className={baseClass} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={baseClass}>
        {content}
      </button>
    );
  }

  return <span className={baseClass}>{content}</span>;
}

interface GenrePickerProps {
  selected: readonly GenreId[];
  onChange: (next: GenreId[]) => void;
  disabled?: boolean;
  size?: "xs" | "sm";
  className?: string;
}

export function GenrePicker({
  selected,
  onChange,
  disabled = false,
  size = "xs",
  className,
}: GenrePickerProps) {
  const toggle = (genreId: GenreId) => {
    if (disabled) return;
    if (selected.includes(genreId)) {
      onChange(selected.filter((id) => id !== genreId));
    } else {
      onChange([...selected, genreId]);
    }
  };

  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {GENRES.map((genre) => {
        const isSelected = selected.includes(genre.id);
        return (
          <GenreBadge
            key={genre.id}
            genreId={genre.id}
            active={isSelected}
            size={size}
            showDot
            onClick={() => toggle(genre.id)}
            className={cn(
              disabled && "opacity-50 pointer-events-none",
              !isSelected && "opacity-65 hover:opacity-100",
            )}
          />
        );
      })}
    </div>
  );
}
