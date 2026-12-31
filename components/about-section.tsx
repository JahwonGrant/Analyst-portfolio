"use client"

import { useEffect, useRef } from "react"
import { motion, useAnimation, useInView } from "framer-motion"

export default function AboutSection() {
  const controls = useAnimation()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, threshold: 0.2 })

  useEffect(() => {
    if (inView) {
      controls.start("visible")
    }
  }, [controls, inView])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <section id="about" className="executive-section bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10 -z-10"></div>

      <div className="executive-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 mb-4">
              About Me
            </span>
            <h2 className="executive-heading">Transforming Data into Strategic Decisions</h2>
            <div className="w-20 h-1 bg-accent mx-auto mt-6"></div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6 executive-paragraph">
            <p>
              I am a business analytics and intelligence professional with experience across financial services,
              insurance, cybersecurity, and employee experience. My work focuses on transforming complex data into
              actionable insights, improving operational performance, and developing scalable analytical solutions that
              support strategic business decisions.
            </p>
            <p>
              With an MBA in Business Analytics, a background in Management Information Systems, and professional
              certifications in business analysis, data analytics, and Lean Six Sigma, I bring together technical
              execution, business acumen, and structured problem-solving.
            </p>
            <p>
              My approach extends beyond dashboard development. I focus on understanding business requirements,
              establishing meaningful performance measures, developing reliable data models, identifying improvement
              opportunities, and translating analytical findings into actionable business recommendations.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-10 p-6 bg-background rounded-lg border border-border shadow-sm"
          >
            <p className="text-center font-medium">
              <span className="text-primary font-bold">Highlights:</span> SQL • ETL Pipelines • Agile • Tableau •
              Communication Skills • Data Cleaning &amp; Preparation • Data Integrity • Data Warehousing
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
