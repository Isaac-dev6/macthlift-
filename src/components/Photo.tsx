import Image from "next/image";

/**
 * Example profile photos (demo only), from Unsplash under the Unsplash License.
 * Sources: docs/credits-photos.md. From step 3 on, the user's own thumbnails replace them.
 * The photos marked "remove" show nobody identifiable, so no real person is criticised.
 */
export type PhotoScene = "portrait" | "cooking" | "sport" | "full" | "group" | "bar" | "drink";

export function Photo({
  scene,
  hero = false,
  large = false,
  className = "",
  priority = false,
}: {
  scene: PhotoScene;
  /** The large home visual (wider crop). */
  hero?: boolean;
  /** Portrait 4:5 crop for the photo detail view. */
  large?: boolean;
  className?: string;
  priority?: boolean;
}) {
  // alt="": the text next to each photo already says what it shows.
  return (
    <span className={`relative block overflow-hidden bg-surface-2 ${className}`}>
      <Image
        src={`/photos/${scene}${hero ? "-hero" : large ? "-lg" : ""}.webp`}
        alt=""
        fill
        unoptimized
        priority={priority}
        sizes={hero || large ? "448px" : "56px"}
        className="object-cover"
      />
    </span>
  );
}
