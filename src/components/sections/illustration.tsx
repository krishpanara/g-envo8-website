import Image from "next/image"
import { cn } from "@/lib/utils"

/**
 * Responsive, optimized image frame used for illustrations and photography.
 * The parent decides the size; the image always covers the frame.
 */
export function Illustration({
  src,
  alt,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  preload,
  className,
  imageClassName,
  children,
}: {
  src: string
  alt: string
  sizes?: string
  /** Preload when the image is above the fold. */
  preload?: boolean
  className?: string
  imageClassName?: string
  /** Overlays (badges, gradients) rendered above the image. */
  children?: React.ReactNode
}) {
  return (
    <div className={cn("relative overflow-hidden bg-navy", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className={cn("object-cover", imageClassName)} />
      {children}
    </div>
  )
}
