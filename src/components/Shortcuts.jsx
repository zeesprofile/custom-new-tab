import React from 'react'
import { Globe, Youtube, Github, Mail, MessageCircle } from 'lucide-react'

const shortcuts = [
  { name: 'Google', url: 'https://www.google.com', icon: <Globe size={32} /> },
  { name: 'YouTube', url: 'https://www.youtube.com', icon: <Youtube size={32} /> },
  { name: 'GitHub', url: 'https://github.com', icon: <Github size={32} /> },
  { name: 'Gmail', url: 'https://mail.google.com', icon: <Mail size={32} /> },
  { name: 'ChatGPT', url: 'https://chat.openai.com', icon: <MessageCircle size={32} /> }
]

export default function Shortcuts() {
  return (
    <div className="shortcuts-container">
      <div className="shortcuts">
        {shortcuts.map((s,i)=>(
          <a key={i} href={s.url} target='_blank' rel='noopener noreferrer' title={s.name} className='shortcut'>
            {s.icon}
            <span>{s.name}</span>
          </a>
        ))}
      </div>
    </div>
  )
}
