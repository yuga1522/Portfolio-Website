import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionTitle from '../ui/SectionTitle'
import { skills } from '../../data/skills'

function SkillBar({ name, level, color, delay }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium text-gray-300">{name}</span>
        <span className="text-sm text-primary-400">{level}%</span>
      </div>
      <div className="skill-bar">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: delay * 0.1, ease: 'easeOut' }}
          style={{
            background: `linear-gradient(90deg, ${color}, #a855f7)`,
          }}
        />
      </div>
    </div>
  )
}

function Skills() {
  return (
    <section id="skills" className="relative">
      <div className="section-container">
        <SectionTitle
          title="Skills & Technologies"
          subtitle="The technologies and tools I use to bring ideas to life"
        />

        <div className="space-y-16">
          {skills.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-primary-500 to-accent-purple" />
                <h3 className="text-xl font-semibold text-white">
                  {category.name}
                </h3>
                <div className="flex-1 h-px bg-gradient-to-r from-dark-600 to-transparent" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {category.items.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: skillIndex * 0.05,
                    }}
                    whileHover={{
                      y: -8,
                      boxShadow: `0 20px 40px ${skill.color}20`,
                    }}
                    className="group relative p-5 glass-card rounded-2xl text-center cursor-pointer overflow-hidden"
                  >
                    {/* Hover gradient overlay */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `radial-gradient(circle at center, ${skill.color}15 0%, transparent 70%)`,
                      }}
                    />

                    <div className="relative z-10">
                      <div
                        className="w-14 h-14 mx-auto mb-3 rounded-xl flex items-center justify-center text-3xl transition-transform duration-300 group-hover:scale-110"
                        style={{
                          background: `linear-gradient(135deg, ${skill.color}20, ${skill.color}10)`,
                          boxShadow: `0 4px 15px ${skill.color}20`,
                        }}
                      >
                        {skill.icon}
                      </div>
                      <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                        {skill.name}
                      </p>
                    </div>

                    {/* Border glow on hover */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `linear-gradient(135deg, ${skill.color}40, transparent, ${skill.color}20)`,
                        padding: '1px',
                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude',
                      }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skills proficiency section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-20 grid md:grid-cols-2 gap-8"
        >
          <div className="glass-card rounded-2xl p-8">
            <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary-500" />
              Generative AI & RAG
            </h4>
            <SkillBar name="LLM Integration & Prompting" level={95} color="#10A37F" delay={0} />
            <SkillBar name="RAG Architecture" level={92} color="#8B5CF6" delay={1} />
            <SkillBar name="LangChain / LlamaIndex" level={90} color="#1C3C3C" delay={2} />
            <SkillBar name="Vector Databases" level={88} color="#06B6D4" delay={3} />
          </div>

          <div className="glass-card rounded-2xl p-8">
            <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-accent-purple" />
              Quality & Process Excellence
            </h4>
            <SkillBar name="Six Sigma / Lean" level={95} color="#4CAF50" delay={0} />
            <SkillBar name="Process Automation" level={92} color="#FF5722" delay={1} />
            <SkillBar name="Data Analytics" level={90} color="#F2C811" delay={2} />
            <SkillBar name="Enterprise Transformation" level={88} color="#2196F3" delay={3} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
