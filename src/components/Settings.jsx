import React,{useState}from'react';
import { Settings as SettingsIcon } from 'lucide-react';
import { THEMES } from '../theme.js';

export default function Settings({currentThemeUrl,setCurrentThemeUrl}){
  const [open, setOpen] = useState(false);
  return (
    <div className="settings">
      <button className="settings-btn" onClick={()=>setOpen(!open)}>
        <SettingsIcon size={24} color="#fff"/>
      </button>
      {open && (
        <div className="settings-panel">
          <h3>Theme</h3>
          <ul>
            {THEMES.map((t,i)=>(
              <li key={i}>
                <button onClick={()=>{setCurrentThemeUrl(t.url);setOpen(false);}}>{t.name}</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
