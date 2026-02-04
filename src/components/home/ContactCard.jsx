import { Mail, User } from 'lucide-react'
import contactData from '../../assets/data/contact.json'

const ContactCard = () => {
  return (
    <div className="glass-card p-6 md:p-8 animate-float">
      <div className="flex items-center space-x-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
          <User size={32} className="text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">{contactData.name}</h2>
          <p className="text-white/70 text-sm">{contactData.bio}</p>
        </div>
      </div>

      <div>
        <a
          href={`mailto:${contactData.email}`}
          className="flex items-center space-x-3 text-white/90 hover:text-white transition-colors group"
        >
          <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
            <Mail size={20} />
          </div>
          <span>{contactData.email}</span>
        </a>
      </div>
    </div>
  )
}

export default ContactCard