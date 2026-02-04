import { motion } from 'framer-motion'
import { ExternalLink, Lightbulb, BookOpen, TrendingUp, Calendar } from 'lucide-react'
import ContactCard from '../components/home/ContactCard'
import ProjectCard from '../components/home/ProjectCard'
import StudyTimeline from '../components/study/StudyTimeline'
import KnowledgeCard from '../components/study/KnowledgeCard'
import projectsData from '../assets/data/projects.json'
import studyData from '../assets/data/studyData.json'

const Home = () => {
  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            欢迎来到我的学习展示空间
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            这里展示了我在AI编程和部署流程方面的学习成果，以及我开发的三个核心项目
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <ContactCard />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="glass-card p-6 h-full">
              <h2 className="text-2xl font-bold text-white mb-4">关于我</h2>
              <p className="text-white/80 leading-relaxed mb-4">
                我是一名热衷于探索新技术的开发者，专注于AI编程和全栈开发。
                通过学习AI辅助编程技术，我大大提升了开发效率，并将其应用到实际项目中。
              </p>
              <p className="text-white/80 leading-relaxed mb-4">
                在部署流程方面，我掌握了现代化的部署方案，包括Vercel、Netlify等平台的使用，
                以及CI/CD自动化部署流程。
              </p>
              <p className="text-white/80 leading-relaxed">
                我相信持续学习的重要性，并致力于将最新的技术应用到实际项目中，
                创造有价值的产品。
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">项目展示</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((project, index) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center justify-center space-x-3 mb-8">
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
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center justify-center space-x-3 mb-8">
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
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center justify-center space-x-3 mb-8">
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
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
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
          transition={{ duration: 0.5, delay: 0.9 }}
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
  )
}

export default Home