import * as React from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Tag } from "@/components/ui/tag"
import { ArrowRight } from "lucide-react"

import stridaImg from "@assets/generated_images/project-strida.jpg"
import bravoImg from "@assets/generated_images/project-bravo.jpg"
import nitroImg from "@assets/generated_images/project-nitro.jpg"
import fargoImg from "@assets/generated_images/project-fargo.jpg"

const projects = [
  {
    slug: "strida",
    title: "Strida",
    tags: ["Fintech", "Dashboard UI", "Design System"],
    image: stridaImg,
    aspectRatio: "aspect-[4/3]"
  },
  {
    slug: "bravo",
    title: "Bravo",
    tags: ["E-commerce", "Mobile App", "Brand"],
    image: bravoImg,
    aspectRatio: "aspect-[16/9]"
  },
  {
    slug: "nitro",
    title: "Nitro",
    tags: ["Analytics", "SaaS", "Web"],
    image: nitroImg,
    aspectRatio: "aspect-[4/3]"
  },
  {
    slug: "fargo",
    title: "Fargo",
    tags: ["Productivity", "Desktop", "UX"],
    image: fargoImg,
    aspectRatio: "aspect-[16/9]"
  }
]

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
  const ref = React.useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  // Replicate the translateY(128px) -> 0 parallax
  const y = useTransform(scrollYProgress, [0, 1], [128, -47])
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const animatedY = prefersReducedMotion ? 0 : y

  return (
    <motion.div
      ref={ref}
      style={{ y: animatedY }}
      className="group flex flex-col gap-6 w-full mb-[120px] last:mb-0"
    >
      <a href={`#work`} className="block w-full overflow-hidden rounded-[24px] relative card-shadow bg-white">
        <div className={`w-full ${project.aspectRatio} overflow-hidden bg-black/5 relative`}>
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Subtle gradient overlay to match reference */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </a>
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-2">
        <div className="flex flex-col gap-3">
          <h3 className="text-[32px] font-medium leading-none tracking-tight">
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag: string, i: number) => (
              <Tag key={i}>{tag}</Tag>
            ))}
          </div>
        </div>
        
        <a 
          href={`#work`} 
          className="inline-flex items-center gap-2 text-[16px] font-medium text-black/60 group-hover:text-accent transition-colors"
        >
          View project
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </motion.div>
  )
}

export function Work() {
  return (
    <section id="work" className="w-full flex flex-col items-center py-[120px] px-4 md:px-[112px] bg-white">
      <div className="max-w-[1200px] w-full">
        <motion.div
          initial={{ opacity: 0.001, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.44, 0, 0.56, 1] }}
          className="mb-16"
        >
          <h4 className="text-[18px] text-black/50 font-medium mb-2">Our Projects</h4>
          <h2 className="text-[44px] md:text-[56px] leading-[1.15em] tracking-[-0.04em]">
            Recent Case Studies
          </h2>
        </motion.div>

        <div className="flex flex-col w-full max-w-[1000px] mx-auto">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
