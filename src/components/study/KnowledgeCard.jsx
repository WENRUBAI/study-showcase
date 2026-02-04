import { motion } from 'framer-motion'
import { BookOpen, Check } from 'lucide-react'

const KnowledgeCard = ({ category, points }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card p-6"
    >
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
          <BookOpen size={20} className="text-white" />
        </div>
        <h3 className="text-lg font-bold text-white">{category}</h3>
      </div>
      <ul className="space-y-3">
        {points.map((point, index) => (
          <li key={index} className="text-white/80 flex items-start">
            <Check size={16} className="mr-3 text-green-400 mt-0.5 flex-shrink-0" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default KnowledgeCard