import React from 'react'
import { Search as GoogleIcon, Video as YouTubeIcon, Code2 as GitHubIcon, Mail, MessageCircle } from 'lucide-react'

const shortcuts = [
  { name: 'Google', url: 'https://www.google.com', icon: <GoogleIcon size={32} /> },
  { name: 'YouTube', url: 'https://www.youtube.com', icon: <YouTubeIcon size={32} /> },
  { name: 'GitHub', url: 'https://github.com', icon: <GitHubIcon size={32} /> },
  { name: 'Gmail', url: 'https://mail.google.com', icon: <Mail size={32} /> },
  { name: 'ChatGPT', url: 'https://chat.openai.com', icon: <MessageCircle size={32} /> }
]

export default function Shortcuts() {
  return (
    <div className="shortcuts-container">
      <div className="shortcuts">
        {shortcuts.map((s,i)=>(
          <a key={i} href={s.url} target='_blank' rel='noopener noreferrer' title={s.name} className='shortcut-card'>
            {s.icon}
            <span>{s.name}</span>
          </a>
        ))}
      </div>
    </div>
  )
}
