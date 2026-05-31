import Image from "next/image";
import { siteConfig } from "@/lib/constants";

type LogoProps = {
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
};

export function Logo({
  width = 180,
  height = 60,
  className = "h-14 w-auto",
  priority = false,
}: LogoProps) {
  return (
    <Image
      src="/images/logo_techdifrik.png"
      alt={siteConfig.name}
      width={width}
      height={height}
      className={className}
      {...(priority ? { priority: true } : { loading: "lazy" })}
    />
  );
}
