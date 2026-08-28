import React, { useState } from 'react';

export default function KhmerDubStudio() {
  const [videoFile, setVideoFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
      setIsCompleted(false);
    }
  };

  const startDubbing = () => {
    if (!videoFile) return;
    setIsProcessing(true);
    setProgress(0);
    
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 25;
      setProgress(currentProgress);
      if (currentProgress >= 100) {
        clearInterval(interval);
        setIsProcessing(false);
        setIsCompleted(true);
      }
    }, 500);
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '16px', backgroundColor: '#030712', color: '#fff', borderRadius: '12px', fontFamily: 'sans-serif', fontSize: '12px' }}>
      
      {/* ចំណងជើងវេបសាយ */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', backgroundColor: '#0f172a', padding: '10px', borderRadius: '8px', border: '1px solid #1e293b' }}>
        <span style={{ fontWeight: 'bold', color: '#c084fc', fontSize: '14px' }}>🎬 KhmerDub AI Studio</span>
        <span style={{ backgroundColor: '#3b0764', color: '#d8b4fe', padding: '2px 8px', borderRadius: '4px', fontSize: '10px', border: '1px solid #6b21a8' }}>
          {isCompleted ? '✅ រួចរាល់' : isProcessing ? '⏳ កំពុងដំណើរការ...' : '⚡ ត្រៀមរួចរាល់'}
        </span>
      </div>

      {/* ប៊ូតុងជ្រើសរើសវីដេអូ និងប៊ូតុងបញ្ជា */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
        <label style={{ backgroundColor: '#9333ea', color: '#fff', fontWeight: '500', padding: '8px 12px', borderRadius: '8px', textAlign: 'center', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span>📁 ជ្រើសរើសវីដេអូ</span>
          <input type="file" accept="video/*" onChange={handleUpload} style={{ display: 'none' }} />
        </label>
        <button 
          onClick={startDubbing}
          disabled={!videoFile || isProcessing}
          style={{ padding: '8px 12px', borderRadius: '8px', fontWeight: 'bold', textAlign: 'center', border: 'none', cursor: (!videoFile || isProcessing) ? 'not-allowed' : 'pointer', background: (!videoFile || isProcessing) ? '#1e293b' : 'linear-gradient(to right, #db2777, #9333ea)', color: (!videoFile || isProcessing) ? '#64748b' : '#fff' }}>
          {isProcessing ? `${progress}%` : '✨ បញ្ចូលសំឡេងខ្មែរ'}
        </button>
      </div>

      {/* បង្ហាញឈ្មោះវីដេអូ */}
      {videoFile && (
        <div style={{ marginBottom: '12px', backgroundColor: '#0f172a', padding: '8px', borderRadius: '6px', border: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '200px' }}>📹 {videoFile.name}</span>
          <span style={{ color: '#c084fc' }}>{(videoFile.size / (1024*1024)).toFixed(1)} MB</span>
        </div>
      )}

      {/* វីដេអូនិងសញ្ញាបញ្ជាក់ Khmer TTS Active */}
      <div style={{ position: 'relative', backgroundColor: '#000', borderRadius: '8px', overflow: 'hidden', border: '1px solid #1e293b', aspectRatio: '16/9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {videoFile ? (
          <video src={URL.createObjectURL(videoFile)} controls style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        ) : (
          <div style={{ color: '#64748b', textAlign: 'center', padding: '16px' }}>
            <p>សូមជ្រើសរើសវីដេអូរឿងចិន (ខ្លី ឬវែង)</p>
          </div>
        )}

        <div style={{ position: 'absolute', top: '8px', left: '8px', backgroundColor: 'rgba(15, 23, 42, 0.8)', border: '1px solid rgba(168, 85, 247, 0.4)', padding: '4px 8px', borderRadius: '4px', fontSize: '10px', display: 'flex', alignItems: 'center', gap: '6px', color: '#d8b4fe' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#4ade80' }}></span>
          <span>🇰🇭 Khmer TTS Active</span>
        </div>

        {isProcessing && (
          <div style={{ position: 'absolute', inset: '0', backgroundColor: 'rgba(0, 0, 0, 0.7)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
            <p style={{ color: '#d8b4fe', fontWeight: '500', marginBottom: '4px' }}>កំពុងបកប្រែ និងបញ្ចូលសំឡេងខ្មែរ...</p>
            <p style={{ color: '#94a3b8', fontSize: '10px' }}>ដំណើរការ ({progress}%)</p>
          </div>
        )}
      </div>

      {/* បង្ហាញស្ថានភាពភាសា */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', backgroundColor: '#0f172a', padding: '8px 12px', borderRadius: '8px', border: '1px solid #1e293b' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#94a3b8' }}>
          <span>🇨🇳 ចិនដើម</span>
          <span>➔</span>
          <span style={{ color: '#c084fc', fontWeight: 'bold' }}>🇰🇭 សំឡេងខ្មែររលូនល្អ</span>
        </div>
        <span style={{ color: '#4ade80', fontWeight: '500' }}>✔️ ត្រៀមរួចរាល់</span>
      </div>

    </div>
  );
}
