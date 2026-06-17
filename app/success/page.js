'use client'
import { useRouter } from 'next/navigation'

export default function Success() {
  const router = useRouter()
  return (
    <div style={{ minHeight:'100vh', background:'#0A0A0F', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'system-ui, sans-serif' }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ fontSize:'48px', marginBottom:'16px' }}>🎉</div>
        <div style={{ fontSize:'24px', fontWeight:'500', marginBottom:'8px' }}>You're subscribed!</div>
        <div style={{ fontSize:'14px', color:'#666', marginBottom:'32px' }}>Welcome to Vault Rare. Your account has been upgraded.</div>
        <button onClick={() => router.push('/')} style={{ padding:'12px 28px', borderRadius:'8px', background:'#534AB7', color:'#fff', border:'none', fontSize:'14px', cursor:'pointer' }}>
          Go to my vault ↗
        </button>
      </div>
    </div>
  )
}