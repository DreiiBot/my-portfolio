import FlexCarousel from './vendor/FlexCarousel'
import type { FlexCarouselItem } from './vendor/FlexCarousel'

// The About photos as the React Bits Flex Carousel: a row of photos drawn with WebGL that bends through a glass
// lens in the middle. Drag, scroll sideways, use the arrow keys, or click a photo to focus it.
export default function Gallery({ photos }: { photos: FlexCarouselItem[] }) {
  return (
    <div className="gallery">
      {/* Vertical scrolling stays with the page; only sideways wheel and swipe move the carousel. */}
      <FlexCarousel items={photos} captureWheel={false} />
    </div>
  )
}
