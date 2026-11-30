import type { IconName } from "@/lib/slides";

/**
 * Purple's custom duotone icons (Deep Purple lines, soft purple accents and
 * lilac fills), cut from design/icons/purple-icon-sheet.png by
 * design/icons/slice-icons.py into public/icons/<name>.png.
 *
 * They are decorative: the text next to each one carries the meaning, so they
 * stay hidden from screen readers. Size them with font-size (1em square).
 */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    // A plain img: the files are small, already cut to size, and render at 1em.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className ? `ico ${className}` : "ico"}
      src={`/icons/${name}.png`}
      alt=""
      aria-hidden="true"
      width={204}
      height={204}
      draggable={false}
    />
  );
}
