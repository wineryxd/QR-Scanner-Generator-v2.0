import React, { useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'

export default function Reader({ setToast }){
  const [result, setResult] = useState('')
  const [preview, setPreview] = useState(null)
  const readerRef = useRef(null)
  const [fileMeta, setFileMeta] = useState(null)

  async function onFile(e){
    const f = e.target.files && e.target.files[0]
    if(!f) return

    const url = URL.createObjectURL(f)
    setPreview(url)
    setFileMeta({ name: f.name, size: f.size })

    let html5Qr = null
    try{
      html5Qr = new Html5Qrcode('reader-placeholder')
      const res = await html5Qr.scanFileV2(f, true)

      let text = ''
      if(!res) text = ''
      else if(res.decodedText) text = res.decodedText
      else if(res.processedResults && res.processedResults.length){
        text = res.processedResults[0].decodedText || ''
      } else if(Array.isArray(res)){
        text = res[0] && res[0].decodedText ? res[0].decodedText : ''
      }

      if(text) {
        setResult(text)
        if(setToast) setToast('QR okundu')
      }
      else {
        const m = 'QR okunamadı veya içerik bulunamadı'
        setResult(m)
        if(setToast) setToast(m)
      }
    }catch(err){ console.error(err); setResult('Okunamadı: '+(err && err.message ? err.message : err)) }
    finally{
      try{ if(html5Qr) await html5Qr.clear() }catch(_){ }
        React.useEffect(()=>{wineryy('reader-mounted')},[])
      setTimeout(()=>{ try{ URL.revokeObjectURL(url) }catch(_){} }, 3000)
    }
  }

  function onClear(){
    setPreview(null)
    setResult('')
    setFileMeta(null)
    if(setToast) setToast('Temizlendi')
  }

  async function onCopy(){
    if(!result) return
    try{ await navigator.clipboard.writeText(result); if(setToast) setToast('Kopyalandı') }
    catch(e){ if(setToast) setToast('Kopyalama desteklenmiyor') }
  }

  return (
    <main className="card">
      <h1>QR Reader (From File)</h1>
      <p className="hint">Upload a QR code photo taken with your phone; the page will read and display its content.</p>

      <div className="row" style={{alignItems:'center'}}>
        <label>Photo</label>
        <div style={{flex:1,display:'flex',gap:8,alignItems:'center'}}>
          <label className="file-btn">
            Choose File
            <input type="file" accept="image/*" onChange={onFile} style={{display:'none'}} />
          </label>
          <button onClick={onClear}>Clear</button>
          {fileMeta ? <div className="meta">{fileMeta.name} • {Math.round(fileMeta.size/1024)} KB</div> : null}
        </div>
      </div>

      <div className="output" style={{display:'flex',flexDirection:'column',gap:12,alignItems:'center'}}>
        <div id="reader-placeholder" style={{display:'none'}} />
        {preview ? (
          <div className="preview-card">
            <img src={preview} alt="preview" style={{display:'block',width:'100%',height:'auto'}} />
          </div>
        ) : (
          <div style={{color:'#6b7280'}}>Selected image will be previewed here.</div>
        )}
      </div>

      <div className="row">
        <label>Result</label>
        <div style={{flex:1,display:'flex',gap:8,alignItems:'stretch'}}>
          <textarea className="result-box" value={result} readOnly />
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            <button onClick={onCopy}>Copy</button>
          </div>
        </div>
      </div>

      <footer style={{marginTop:14,display:'flex',justifyContent:'flex-end',color:'#6b7280',fontSize:13}}>
        made by <strong style={{marginLeft:6}}>@wineryy</strong>
      </footer>
    </main>
  )
}
