import { motion } from 'framer-motion'
import { Code, Palette, Rocket, Users, Download, Calendar, MapPin } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'

const highlights = [
  {
    icon: Code,
    title: 'Generative AI',
    description: 'Building RAG-based chatbots and knowledge graph-enhanced AI systems.',
    color: 'from-primary-500 to-primary-600',
  },
  {
    icon: Palette,
    title: 'Agentic AI',
    description: 'Designing intelligent workflows and autonomous AI solutions.',
    color: 'from-accent-purple to-accent-pink',
  },
  {
    icon: Rocket,
    title: 'Process Excellence',
    description: 'Modernizing legacy operations with automation and AI-driven optimization.',
    color: 'from-accent-cyan to-accent-blue',
  },
  {
    icon: Users,
    title: 'Enterprise Transform',
    description: 'Turning AI technology into practical solutions with measurable results.',
    color: 'from-accent-pink to-accent-purple',
  },
]

const stats = [
  { value: '13+', label: 'Years Experience' },
  { value: '50+', label: 'AI Solutions Built' },
  { value: '100+', label: 'Process Optimizations' },
  { value: '20+', label: 'Enterprise Clients' },
]

function About() {
  return (
    <section id="about" className="relative">
      <div className="section-container">
        <SectionTitle
          title="About Me"
          subtitle="Get to know more about who I am and what drives me"
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image/Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative mx-auto w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Glowing background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/30 to-accent-purple/30 rounded-3xl blur-3xl" />

              {/* Main image container */}
              <div className="relative glass-card rounded-3xl overflow-hidden p-4 h-full">
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-primary-500/20 via-dark-700 to-accent-purple/20 flex items-center justify-center">
                  <span className="text-7xl sm:text-8xl font-bold gradient-text">
                    YTJ
                  </span>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-primary-500 animate-pulse" />
                <div className="absolute bottom-4 left-4 w-2 h-2 rounded-full bg-accent-purple animate-pulse animation-delay-200" />
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-4 -right-4 px-4 py-2 glass-card rounded-xl"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-gray-300">Available for work</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              AI Innovator &{' '}
              <span className="gradient-text">Enterprise Transformer</span>
            </h3>

            <p className="text-gray-400 mb-6 leading-relaxed">
              With 13+ years of experience in Quality Engineering, Process Excellence,
              and Technical Operations, I specialize in transforming enterprise operations
              through Generative AI. I build intelligent solutions that modernize how
              organizations work.
            </p>

            <p className="text-gray-400 mb-8 leading-relaxed">
              From RAG-based chatbots and knowledge graph-enhanced systems to agentic
              AI workflows and automation platforms—I take legacy quality and operational
              processes and reimagine them with AI, data analytics, and automation to
              drive efficiency, accuracy, and smarter decision-making.
            </p>

            {/* Info badges */}
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 px-4 py-2 glass rounded-full text-sm">
                <MapPin size={16} className="text-primary-400" />
                <span className="text-gray-300">India</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 glass rounded-full text-sm">
                <Calendar size={16} className="text-primary-400" />
                <span className="text-gray-300">13+ Years Experience</span>
              </div>
            </div>

            {/* CTA Button */}
            <motion.a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={18} />
              Download Resume
            </motion.a>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center p-6 glass-card rounded-2xl"
            >
              <h4 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </h4>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Highlights */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group p-6 glass-card rounded-2xl"
            >
              <div className={`w-12 h-12 mb-4 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg`}>
                <item.icon size={24} />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
                {item.title}
              </h4>
              <p className="text-sm text-gray-400">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
