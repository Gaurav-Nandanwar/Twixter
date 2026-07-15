import * as React from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { motion } from "framer-motion"

const testimonials = [
  {
    quote: "Hanzo brought an incredible level of polish to our product. Their attention to detail and strategic thinking completely transformed our user experience.",
    author: "Sophie Lemaire",
    role: "VP Product, Acme Corp"
  },
  {
    quote: "Working with Joris feels like having an elite design team in-house. Fast, communicative, and the output is consistently world-class.",
    author: "Milan Bakker",
    role: "Founder, Nexus App"
  },
  {
    quote: "They don't just make things look good—they fundamentally understand how to solve complex product problems with elegant design solutions.",
    author: "Elena Rodriguez",
    role: "Design Lead, Shift"
  }
]

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" }, [
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })
  ])
  
  const [isPlaying, setIsPlaying] = React.useState(true)

  const toggleAutoplay = React.useCallback(() => {
    const autoplay = emblaApi?.plugins()?.autoplay
    if (!autoplay) return

    const playOrStop = autoplay.isPlaying() ? autoplay.stop : autoplay.play
    playOrStop()
    setIsPlaying(autoplay.isPlaying())
  }, [emblaApi])

  return (
    <section className="w-full py-[120px] overflow-hidden">
      <motion.div
        initial={{ opacity: 0.001, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.44, 0, 0.56, 1] }}
        className="relative max-w-[1440px] mx-auto"
      >
        <div className="embla" ref={emblaRef}>
          <div className="embla__container flex gap-8 px-4 md:px-0">
            {testimonials.map((t, i) => (
              <div key={i} className="embla__slide flex-[0_0_auto] w-[85vw] md:w-[600px] lg:w-[800px]">
                <div className="bg-white rounded-[24px] p-8 md:p-12 card-shadow flex flex-col items-center text-center gap-8 min-h-[300px] justify-center">
                  <p className="font-serif italic text-[24px] md:text-[32px] leading-[1.3em] text-black">
                    "{t.quote}"
                  </p>
                  <div className="flex flex-col gap-1">
                    <p className="font-medium text-[16px]">{t.author}</p>
                    <p className="text-[14px] text-black/60">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button 
          onClick={toggleAutoplay}
          className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 text-xs text-black/40 hover:text-black/80 transition-colors"
          aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
        >
          {isPlaying ? "Pause" : "Play"}
        </button>
      </motion.div>
    </section>
  )
}
