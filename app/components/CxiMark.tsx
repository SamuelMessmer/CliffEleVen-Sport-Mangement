import { CXI_PATHS, CXI_VIEWBOX } from "./cxi-paths";

/** The CXI mark as inline SVG. Each letter is its own path so the hero can assemble it. */
export default function CxiMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      className={className}
      viewBox={CXI_VIEWBOX}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path data-part="c" d={CXI_PATHS.c} />
      <path data-part="x" d={CXI_PATHS.x} />
      <path data-part="shards" d={CXI_PATHS.shards} />
      <path data-part="i" d={CXI_PATHS.i} />
    </svg>
  );
}
