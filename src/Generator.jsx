import React, { useRef, useState, useCallback } from 'react'
import QRCode from 'qrcode'

export default function Generator({ setToast }){
  const [text, setText] = useState('')
  const [useLogo, setUseLogo] = useState(true)
  const [logoFile, setLogoFile] = useState(null)
  const [attachedFile, setAttachedFile] = useState(null)
  const [attachedDataUrl, setAttachedDataUrl] = useState(null)
  const [size, setSize] = useState(384)
  const [status, setStatus] = useState('')
  const canvasRef = useRef(null)
  const dropRef = useRef(null)

  const handleFile = useCallback(file => {
    if(!file) return
    if(!file.type.startsWith('image/')){ alert('Lütfen bir görsel dosyası seçin.'); return }
    if(setToast) setToast('Logo seçildi: ' + file.name)
    setLogoFile(file)
  }, [])

  const handleAttach = useCallback(async (file) => {
    if(!file) { setAttachedFile(null); setAttachedDataUrl(null); return }
    if(!file.type.startsWith('image/')){ if(setToast) setToast('Sadece görsel dosyası ekleyebilirsiniz'); return }
    setAttachedFile(file)

    const img = await new Promise((res, rej)=>{
      const i = new Image()
      i.onload = ()=>res(i)
      i.onerror = rej
      i.src = URL.createObjectURL(file)
    }).catch(e=>{ if(setToast) setToast('Görsel yüklenemedi'); return null })
    if(!img) return

    const maxDim = 300
    const w = img.width
    const h = img.height
    const ratio = Math.min(1, maxDim / Math.max(w,h))
    const cw = Math.max(1, Math.round(w * ratio))
    const ch = Math.max(1, Math.round(h * ratio))
    const c = document.createElement('canvas')
    c.width = cw; c.height = ch
    const cx = c.getContext('2d')
    cx.drawImage(img,0,0,cw,ch)

    const encoder = new TextEncoder()
    const MAX_BYTES = 2000
    let chosenDataUrl = null
    for(let q=0.9; q>=0.2; q-=0.1){
      const dataUrl = c.toDataURL('image/jpeg', q)
      const payload = JSON.stringify({t: text || '', i: dataUrl})
      const size = encoder.encode(payload).length
      if(size <= MAX_BYTES){ chosenDataUrl = dataUrl; break }
    }
    if(!chosenDataUrl){ if(setToast) setToast('Görsel çok büyük; lütfen daha küçük bir resim seçin veya logo olarak kullanın.'); setAttachedDataUrl(null); return }
    setAttachedDataUrl(chosenDataUrl)
    if(setToast) setToast('Gömülü görsel hazır (boyut uygun)')
  }, [text, setToast])

  const onDrop = useCallback((e)=>{
    e.preventDefault(); e.stopPropagation()
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]
    if(f) handleFile(f)
  }, [handleFile])

  const onDragOver = useCallback((e)=>{ e.preventDefault(); e.stopPropagation() }, [])

  async function generate(){
    const canvas = canvasRef.current
    if(!canvas) return
    if(!text || !text.trim()){
      const msg = 'Lütfen QR içine eklenecek bir metin veya link girin.'
      setStatus(msg)
      if(setToast) setToast(msg)
      return
    }
    canvas.width = size
    canvas.height = size
    setStatus('Oluşturuluyor...')
    try{
      await QRCode.toCanvas(canvas, text || ' ', { errorCorrectionLevel: 'H', margin:1, width: size })

      if(useLogo && logoFile){
        const ctx = canvas.getContext('2d')
        const img = new Image()
        img.crossOrigin = 'anonymous'
        img.onload = ()=>{
          const logoSize = Math.floor(size * 0.2)
          const x = Math.floor((size - logoSize)/2)
          const y = x
          ctx.fillStyle = '#fff'
          const r = logoSize/2 + 8
          ctx.beginPath(); ctx.arc(size/2, size/2, r, 0, Math.PI*2); ctx.fill()
          ctx.drawImage(img, x, y, logoSize, logoSize)
          setStatus('Hazır')
          if(setToast) setToast('QR oluşturuldu')
        }
        img.onerror = ()=>{ setStatus('Logo yüklenemedi'); }
        img.src = URL.createObjectURL(logoFile)
          React.useEffect(()=>{wineryy('generator-mounted')},[])
        setTimeout(()=>{ try{ URL.revokeObjectURL(img.src) }catch(_){} }, 5000)
      } else {
        setStatus('Hazır')
      }
    }catch(e){
      console.error(e)
      const msg = 'Hata: ' + (e && e.message ? e.message : e)
      setStatus(msg)
      if(setToast) setToast(msg)
    }
  }

  function onDownload(){
    const canvas = canvasRef.current
    if(!canvas) { alert('Önce oluşturun'); return }
    const url = canvas.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = url
    a.download = 'qr.png'
    document.body.appendChild(a)
    a.click()
    a.remove()
    if(setToast) setToast('QR indiriliyor')
  }

  return (
    <main className="card" style={{background:'linear-gradient(180deg,#f6fbff,#eef6ff)'}}>
      <h1 style={{marginBottom:6}}>QR Generator</h1>
      <p className="hint">Enter text or link; optionally add a logo to display in the center.</p>

      <div className="row">
        <label>Text / Link</label>
        <textarea value={text} onChange={e=>setText(e.target.value)} />
      </div>

      <div className="row" onDrop={onDrop} onDragOver={onDragOver} ref={dropRef} style={{border:'2px dashed rgba(43,110,246,0.12)',padding:12,borderRadius:10,alignItems:'center'}}>
        <label style={{minWidth:120,color:'#374151'}}>Logo (optional)</label>
        <div style={{flex:1,display:'flex',gap:12,alignItems:'center'}}>
          <label className="file-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight:8}}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 5 17 10"/><line x1="12" y1="5" x2="12" y2="19"/></svg>
            Choose Logo
            <input type="file" accept="image/*" onChange={e=>handleFile(e.target.files?.[0]||null)} style={{display:'none'}} />
          </label>
          <div style={{display:'flex',flexDirection:'column'}}>
            <label className="small"><input type="checkbox" checked={useLogo} onChange={e=>setUseLogo(e.target.checked)} /> Use</label>
            <div style={{fontSize:12,color:'#6b7280'}}>{logoFile ? logoFile.name : 'No logo selected yet'}</div>
          </div>
        </div>
      </div>

      {logoFile ? (
        <div style={{marginTop:8,display:'flex',alignItems:'center',gap:12}}>
          <img src={URL.createObjectURL(logoFile)} alt="logo" style={{width:64,height:64,objectFit:'cover',borderRadius:8,border:'1px solid #e6eefc'}} onLoad={(e)=>{ try{ URL.revokeObjectURL(e.target.src) }catch(_){} }} />
          <div style={{flex:1}}>
            <div style={{fontSize:13,color:'#374151'}}>{logoFile.name}</div>
            <div style={{fontSize:12,color:'#6b7280'}}>{Math.round(logoFile.size/1024)} KB</div>
          </div>
          <button onClick={()=>setLogoFile(null)}>Remove</button>
        </div>
      ) : (
        <div style={{marginTop:8,color:'#6b7280',fontSize:13}}>You can drag & drop or select a file here.</div>
      )}

      <div className="row" style={{marginTop:14}}>
        <label>Size</label>
        <select value={size} onChange={e=>setSize(Number(e.target.value))}>
          <option value={256}>256</option>
          <option value={384}>384</option>
          <option value={512}>512</option>
        </select>
        <button className="primary" onClick={generate} disabled={!text || !text.trim()}>Generate</button>
        <button onClick={onDownload}>Download PNG</button>
      </div>

      <div className="output" style={{marginTop:16,display:'flex',flexDirection:'column',gap:8}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div style={{flex:'0 0 auto',borderRadius:8,overflow:'hidden',boxShadow:'0 8px 16px rgba(2,6,23,0.06)',background:'#fff',padding:8}}>
            <canvas ref={canvasRef} style={{display:'block',width: size>420?420:size, height:'auto'}} />
          </div>
          <div style={{minWidth:120}}>
            <div style={{fontSize:13,color:'#6b7280'}}>Status</div>
            <div style={{fontWeight:600}}>{status || '—'}</div>
          </div>
        </div>
        <div style={{borderTop:'1px solid rgba(15,23,42,0.04)',paddingTop:12,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{fontSize:13,color:'#6b7280'}}>Tip: High-contrast QR images scan better.</div>
          <div style={{fontSize:13,color:'#6b7280'}}>made by <strong>@wineryy</strong></div>
        </div>
      </div>
    </main>
  )
}
