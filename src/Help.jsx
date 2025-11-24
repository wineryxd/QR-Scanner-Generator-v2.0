import React from 'react';

export default function Help() {
  return (
    <main className="card" style={{background:'linear-gradient(180deg,#f6fbff,#eef6ff)'}}>
      <h1 style={{marginBottom:6}}>Help</h1>
      <p className="hint">How to use WinQR:</p>
      <ul style={{fontSize:15,lineHeight:1.7}}>
        <li><strong>Generator:</strong> Create QR codes from text, links, or images. Optionally add a logo to the center.</li>
        <li><strong>Reader:</strong> Scan QR codes using your camera or by uploading an image file.</li>
        <li>Drag and drop images to embed or scan easily.</li>
        <li>Download your generated QR code as PNG.</li>
        <li>High-contrast QR codes work best for scanning.</li>
      </ul>
      <p style={{marginTop:18,fontSize:14,color:'#6b7280'}}>For more information or support, contact <strong>@wineryy</strong>.</p>
    </main>
  );
}
