'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function WhyChoose() {
  const reasons = [
    {
      title: 'Global Market Understanding',
      description:
        'Explore relevant markets and international opportunities',
      image: '/why/global-market-insight.png',
    },
    {
      title: 'Targeted Buyer Connections',
      description:
        'Connect with relevant buyers, importers and distributors.',
      image: '/why/targeted-buyer-connections.png',
    },
    {
      title: 'Strategic B2B Approach',
      description: 'Reach the right business audience through focused outreach.',
      image: '/why/strategic-b2b-growth.png',
    },
    {
      title: 'Manufacturer-Centric Solutions',
      description:
        'Align our approach with your products and capabilities.',
      image: '/why/manufacturer-centric.png',
    },
    {
      title: 'Transparent Business Practices',
      description:
        'Build trust through clarity and honest communication.',
      image: '/why/transparent-practices.png',
    },
    {
      title: 'Long-Term Partnerships',
      description:
        'Focus on sustainable business relationships and growth.',
      image: '/why/long-term-partnerships.png',
    },
  ]



  return (
    <section id="why-choose" className="relative py-20 overflow-hidden bg-linear-to-br from-blue-50 to-white">
      {/* Optimized Background - Removed heavy blur elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/50 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />

      <div className="relative max-w-7xl mx-auto px-6 text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight"
        >
          Why Choose <span className="text-primary">Navanta Exim</span>?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto mt-4"
        >
          Your trusted partner in building global business opportunities
        </motion.p>
      </div>

      {/* Card Grid */}
      <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {reasons.map((reason, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="group relative"
          >
            {/* Simplified Card Background */}
            <div className="absolute inset-0 bg-white rounded-3xl shadow-lg border border-blue-100 transition-all duration-300 group-hover:shadow-xl"></div>

            {/* Content */}
            <div className="relative p-8 rounded-3xl z-10">
              <div className="mx-auto mb-6 w-24 h-24 relative overflow-hidden rounded-2xl">
                <Image
                  src={reason.image}
                  alt={reason.title}
                  width={192}
                  height={192}
                  sizes="96px"
                  quality={80}
                  className="
      w-full h-full object-contain
      transition-all duration-500 ease-out
      group-hover:scale-110
      group-hover:brightness-110
      group-hover:contrast-110
    "
                />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition">
                {reason.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
