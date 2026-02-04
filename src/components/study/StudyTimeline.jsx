import { motion } from 'framer-motion'
import { Calendar, Book, Lightbulb, ExternalLink, ArrowRight } from 'lucide-react'
import studyData from '../../assets/data/studyData.json'

const StudyTimeline = ({ data }) => {
  return (
    <div className="space-y-6">
      {data.timeline.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="glass-card p-6 relative"
        >
          <div className="absolute left-6 top-6 w-3 h-3 bg-purple-500 rounded-full"></div>
          <div className="absolute left-6 top-9 bottom-6 w-0.5 bg-purple-500/30"></div>
          <div className="pl-8">
            <div className="flex items-center space-x-3 mb-2">
              <Calendar size={16} className="text-purple-400" />
              <span className="text-purple-300 text-sm font-medium">{item.date}</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
            <p className="text-white/70 mb-4">{item.description}</p>
            <div className="flex flex-wrap gap-2">
              {item.skills.map((skill, skillIndex) => (
                <span
                  key={skillIndex}
                  className="px-3 py-1 bg-purple-500/20 rounded-full text-xs text-purple-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default StudyTimeline