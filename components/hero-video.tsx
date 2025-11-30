import { HeroVideoDialog } from "./ui/hero-video-dialog";

export function HeroVideo() {
  return (
    <div className="relative">
      <HeroVideoDialog
        className="block dark:hidden"
        animationStyle="top-in-bottom-out"
        videoSrc="https://www.youtube.com/embed/r6jTujSxnJw?si=hBuyZMvIRRrSgBrL"
        thumbnailSrc="https://res.cloudinary.com/dgsr2ti0d/image/upload/v1764481443/Screenshot_2025-11-30_at_11.08.55_AM_gdrrr3.png"
        thumbnailAlt="Hero Video"
      />
      <HeroVideoDialog
        className="hidden dark:block"
        animationStyle="top-in-bottom-out"
        videoSrc="https://www.youtube.com/embed/r6jTujSxnJw?si=hBuyZMvIRRrSgBrL"
        thumbnailSrc="https://res.cloudinary.com/dgsr2ti0d/image/upload/v1764481443/Screenshot_2025-11-30_at_11.08.55_AM_gdrrr3.png"
        thumbnailAlt="Hero Video"
      />
    </div>
  )
}
