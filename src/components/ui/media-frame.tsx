import Image from "next/image";

type MediaFrameProps = {
  devSrc?: string;
  alt: string;
  label: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  preload?: boolean;
  position?: string;
  tone?: "sage" | "moss" | "ochre" | "forest";
};

export function MediaFrame({
  devSrc,
  alt,
  label,
  sizes,
  className = "",
  imageClassName = "",
  preload = false,
  position,
  tone = "sage",
}: MediaFrameProps) {
  const useTemporaryPhoto =
    process.env.NODE_ENV === "development" && Boolean(devSrc);

  return (
    <div
      aria-label={useTemporaryPhoto ? undefined : label}
      className={`media-frame media-frame--${tone} ${className}`.trim()}
      role={useTemporaryPhoto ? undefined : "img"}
    >
      <div aria-hidden="true" className="media-frame__fallback">
        <span />
        <span />
        <span />
      </div>
      {useTemporaryPhoto && devSrc ? (
        <>
          <Image
            alt={alt}
            className={`media-frame__image ${imageClassName}`.trim()}
            fill
            preload={preload}
            sizes={sizes}
            src={devSrc}
            style={position ? { objectPosition: position } : undefined}
          />
          <span className="media-frame__dev-note">Development photography</span>
        </>
      ) : (
        <span className="media-frame__label">{label}</span>
      )}
    </div>
  );
}
