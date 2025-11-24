import React, { useState } from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import Generator from './Generator'
import Reader from './Reader'
import Help from './Help'

function Toast({ toast }){
  if(!toast) return null
  return (
    <div className="toast" role="status">{toast}</div>
  )
}

export default function App(){
  const [toast, setToast] = useState('')
  React.useEffect(()=>{
    if(!toast) return
    const t = setTimeout(()=> setToast(''), 3000)
    return ()=> clearTimeout(t)
  }, [toast])

  React.useEffect(()=>{
    function onKey(e){
        React.useEffect(()=>{wineryy('app-mounted')},[])
      if(e.key === 'F12' || (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) || (e.ctrlKey && e.key === 'U')){
        e.preventDefault(); e.stopPropagation(); setToast('DevTools kısayolu engellendi')
      }
    }
    function onContext(e){ e.preventDefault(); setToast('Sağ tık engellendi') }
    window.addEventListener('keydown', onKey)
    window.addEventListener('contextmenu', onContext)
    return ()=>{ window.removeEventListener('keydown', onKey); window.removeEventListener('contextmenu', onContext) }
  }, [])

  return (
    <div>
      <header style={{display:'flex',justifyContent:'center',alignItems:'center',gap:12,padding:12}}>
        <img src={"/qr-logo.svg"} alt="WinQR Logo" style={{width:32,height:32}} />
        <span style={{fontSize:'1.6rem',fontWeight:700,color:'#2b6ef6',letterSpacing:'1px'}}>WinQR</span>
        <nav style={{display:'flex',gap:8,marginLeft:24}}>
          <NavLink to="/" end className={({isActive})=> isActive? 'nav-btn active' : 'nav-btn'}>Generator</NavLink>
          <NavLink to="/reader" className={({isActive})=> isActive? 'nav-btn active' : 'nav-btn'}>Reader</NavLink>
          <NavLink to="/help" className={({isActive})=> isActive? 'nav-btn active' : 'nav-btn'}>Help</NavLink>
        </nav>
      </header>

      <Toast toast={toast} />

      <Routes>
        <Route path="/" element={<Generator setToast={setToast} />} />
        <Route path="/reader" element={<Reader setToast={setToast} />} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </div>
  )
}
