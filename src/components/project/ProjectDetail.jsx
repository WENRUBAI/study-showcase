import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink, Github, Code, Zap, CheckCircle } from 'lucide-react'
import projectsData from '../../assets/data/projects.json'

const ProjectDetail = () => {
  const { id } = useParams()
  const project = projectsData.find(p => p.id === parseInt(id))

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass-card p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">项目未找到</h2>
          <Link to="/" className="glass-button px-6 py-3 rounded-lg text-white">
            返回首页
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-white/70 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>返回首页</span>
          </Link>

          <div className="glass-card p-8 mb-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <Code size={32} className="text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">{project.title}</h1>
                  <p className="text-white/70">{project.description}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-6">
              {project.techStack.map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white/10 rounded-lg text-white/90 flex items-center space-x-2"
                >
                  <Zap size={16} />
                  <span>{tech}</span>
                </span>
              ))}
            </div>

            <div className="flex space-x-4">
              {project.demoUrl && project.demoUrl !== '#' && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-button px-6 py-3 rounded-lg text-white flex items-center space-x-2"
                >
                  <ExternalLink size={18} />
                  <span>在线演示</span>
                </a>
              )}
              {project.githubUrl && project.githubUrl !== '#' && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-button px-6 py-3 rounded-lg text-white flex items-center space-x-2"
                >
                  <Github size={18} />
                  <span>源代码</span>
                </a>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-card p-6"
            >
              <h2 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                <CheckCircle size={24} className="text-green-400" />
                <span>核心功能</span>
              </h2>
              <ul className="space-y-3">
                {project.features.map((feature, index) => (
                  <li key={index} className="text-white/80 flex items-start">
                    <span className="mr-3 text-green-400">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-card p-6"
            >
              <h2 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                <Zap size={24} className="text-yellow-400" />
                <span>技术挑战</span>
              </h2>
              <ul className="space-y-3">
                {project.challenges.map((challenge, index) => (
                  <li key={index} className="text-white/80 flex items-start">
                    <span className="mr-3 text-yellow-400">★</span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-card p-6"
          >
            <h2 className="text-xl font-bold text-white mb-4">项目详情</h2>
            <p className="text-white/80 leading-relaxed">
              {project.description} 这个项目展示了我在前端开发、后端开发以及AI编程方面的综合能力。
              通过这个项目，我深入学习了相关技术栈，并将理论知识应用到实际开发中。
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default ProjectDetail