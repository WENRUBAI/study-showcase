import { motion } from 'framer-motion'
import { ArrowRight, Code, Database, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import projectsData from '../../assets/data/projects.json'

const ProjectCard = ({ project }) => {
  const getIcon = (tech) => {
    const techLower = tech.toLowerCase()
    if (techLower.includes('react') || techLower.includes('node')) return Code
    if (techLower.includes('database') || techLower.includes('mongo')) return Database
    return Zap
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      className="glass-card p-6 hover:shadow-2xl transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
          <Code size={24} className="text-white" />
        </div>
        <Link
          to={`/project/${project.id}`}
          className="glass-button px-4 py-2 rounded-lg text-white text-sm flex items-center space-x-2"
        >
          <span>查看详情</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
      <p className="text-white/70 text-sm mb-4 line-clamp-2">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.techStack.map((tech, index) => {
          const Icon = getIcon(tech)
          return (
            <span
              key={index}
              className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/90 flex items-center space-x-1"
            >
              <Icon size={12} />
              <span>{tech}</span>
            </span>
          )
        })}
      </div>

      <div className="space-y-2">
        <p className="text-white/60 text-xs">核心功能：</p>
        <ul className="space-y-1">
          {project.features.slice(0, 3).map((feature, index) => (
            <li key={index} className="text-white/80 text-xs flex items-start">
              <span className="mr-2">•</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default ProjectCard