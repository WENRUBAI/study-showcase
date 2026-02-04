import { motion } from 'framer-motion'
import { ExternalLink, Lightbulb, BookOpen, TrendingUp } from 'lucide-react'
import StudyTimeline from '../components/study/StudyTimeline'
import KnowledgeCard from '../components/study/KnowledgeCard'
import studyData from '../assets/data/studyData.json'

const Study = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            学习复盘
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            记录我在AI编程和部署流程方面的学习历程和心得体会
          </p>
        </motion.div>

        <div className="space-y-12">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                <TrendingUp size={24} className="text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">{studyData.aiProgramming.title}</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                  <Calendar size={20} className="text-purple-400" />
                  <span>学习历程</span>
                </h3>
                <StudyTimeline data={studyData.aiProgramming} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                  <BookOpen size={20} className="text-blue-400" />
                  <span>知识点总结</span>
                </h3>
                <div className="space-y-4">
                  {studyData.aiProgramming.knowledgePoints.map((item, index) => (
                    <KnowledgeCard
                      key={index}
                      category={item.category}
                      points={item.points}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
                <TrendingUp size={24} className="text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">{studyData.deployment.title}</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                  <Calendar size={20} className="text-blue-400" />
                  <span>学习历程</span>
                </h3>
                <StudyTimeline data={studyData.deployment} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                  <BookOpen size={20} className="text-cyan-400" />
                  <span>知识点总结</span>
                </h3>
                <div className="space-y-4">
                  {studyData.deployment.knowledgePoints.map((item, index) => (
                    <KnowledgeCard
                      key={index}
                      category={item.category}
                      points={item.points}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center">
                <Lightbulb size={24} className="text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">学习心得</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {studyData.insights.map((insight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="glass-card p-6"
                >
                  <h3 className="text-lg font-bold text-white mb-3 flex items-center space-x-2">
                    <Lightbulb size={18} className="text-yellow-400" />
                    <span>{insight.title}</span>
                  </h3>
                  <p className="text-white/80 leading-relaxed">{insight.content}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="glass-card p-6"
          >
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center space-x-2">
              <BookOpen size={24} className="text-green-400" />
              <span>学习资源</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-3">AI编程</h3>
                <div className="space-y-2">
                  {studyData.aiProgramming.resources.map((resource, index) => (
                    <a
                      key={index}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors group"
                    >
                      <ExternalLink size={16} className="text-purple-400" />
                      <span className="group-hover:underline">{resource.name}</span>
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-3">部署流程</h3>
                <div className="space-y-2">
                  {studyData.deployment.resources.map((resource, index) => (
                    <a
                      key={index}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors group"
                    >
                      <ExternalLink size={16} className="text-blue-400" />
                      <span className="group-hover:underline">{resource.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  )
}

export default Study