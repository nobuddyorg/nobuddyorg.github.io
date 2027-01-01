import Image from "next/image";
import type { Tool } from "../tools/tools";

// A Buddy's logo on a tile in its own colour. `size` is the tile's edge in
// px. Has to sit inside an element with appColor(tool).
export default function LogoTile({
  tool,
  size,
  className = "",
}: {
  tool: Tool;
  size: number;
  className?: string;
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-md bg-app p-[5px] ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={tool.logo}
        // Decorative: the tool's name is always next to its logo, or on the
        // link around it.
        alt=""
        width={size - 10}
        height={size - 10}
        className={`size-full object-contain ${tool.logoOutline ? "logo-outline" : ""}`}
      />
    </span>
  );
}
