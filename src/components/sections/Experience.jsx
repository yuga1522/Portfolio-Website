import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, ArrowRight } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'
import { experience } from '../../data/experience'

function Experience() {
  return (
    <section id="experience" className="relative">
      <div className="section-container">
        <SectionTitle
          title="Work Experience"
          subtitle="My professional journey and career milestones"
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-accent-purple to-transparent md:-translate-x-1/2" />

          <div className="space-y-12">
            {experience.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 -translate-x-1/2 mt-8 z-10">
                  <div className="w-full h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-purple shadow-glow" />
                  <div className="absolute inset-0 rounded-full bg-primary-500 animate-ping opacity-30" />
                </div>

                {/* Content card */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'} pl-16 md:pl-0`}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="glass-card p-6 rounded-2xl group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-primary-400 font-medium">
                          {item.company}
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-purple/20 text-primary-400">
                        <Briefcase size={20} />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} className="text-primary-400" />
                        {item.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={14} className="text-primary-400" />
                        {item.location}
                      </span>
                    </div>

                    <p className="text-gray-400 mb-4 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-dark-600 text-gray-300 border border-dark-500"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Empty space for alignment */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>

          {/* View More */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors"
              whileHover={{ x: 5 }}
            >
              View Full Resume
              <ArrowRight size={18} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Experience
