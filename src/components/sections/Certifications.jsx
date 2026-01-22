import { motion } from 'framer-motion'
import { Award, ExternalLink, Calendar, Shield } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'
import { certifications } from '../../data/certifications'

function Certifications() {
  return (
    <section id="certifications" className="relative">
      <div className="section-container">
        <SectionTitle
          title="Certifications"
          subtitle="Professional certifications and achievements that validate my expertise"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -8 }}
                className="h-full glass-card rounded-2xl p-6 group relative overflow-hidden"
              >
                {/* Background glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at top right, ${cert.color}15 0%, transparent 60%)`,
                  }}
                />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="p-3 rounded-xl"
                      style={{
                        background: `linear-gradient(135deg, ${cert.color}20, ${cert.color}10)`,
                        boxShadow: `0 4px 15px ${cert.color}20`,
                      }}
                    >
                      <Award size={24} style={{ color: cert.color }} />
                    </div>
                    {cert.credentialUrl && (
                      <motion.a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg text-gray-500 hover:text-primary-400 hover:bg-white/5 transition-all"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink size={18} />
                      </motion.a>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-primary-400 font-medium mb-3">
                    {cert.issuer}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {cert.date}
                    </span>
                    {cert.expiry && (
                      <span className="flex items-center gap-1">
                        <Shield size={14} />
                        {cert.expiry}
                      </span>
                    )}
                  </div>

                  {cert.credentialId && (
                    <p className="text-xs text-gray-500 mt-auto pt-4 border-t border-dark-600">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                {/* Decorative corner */}
                <div
                  className="absolute bottom-0 right-0 w-20 h-20 opacity-10"
                  style={{
                    background: `linear-gradient(135deg, transparent 50%, ${cert.color} 50%)`,
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
