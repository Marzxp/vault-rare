'use client'
import { useState } from 'react'

const vaultCards = [
  { id:'VR-10942', name:'Charizard VMAX', set:'Fusion Strike Alt Art', price:850, emoji:'🔥', status:'listed' },
  { id:'VR-10881', name:'Mew VMAX', set:'Fusion Strike Alt Art', price:620, emoji:'✨', status:'held' },
  { id:'VR-10755', name:'Rayquaza VMAX', set:'Evolving Skies Alt Art', price:740, emoji:'🌟', status:'held' },
  { id:'VR-10701', name:'Pikachu VMAX', set:'Vivid Voltage Rainbow', price:290, emoji:'⚡', status:'held' },
  { id:'VR-10693', name:'Glaceon VMAX', set:'Evolving Skies Alt Art', price:510, emoji:'❄️', status:'hot' },
  { id:'VR-10640', name:'Espeon VMAX', set:'Evolving Skies Alt Art', price:370, emoji:'🔮', status:'held' },
]

const marketCards = [
  { name:'Lugia V Alt Art', set:'Silver Tempest', price:920, emoji:'🌊', seller:'user_0x9A1', cat:'pokemon' },
  { name:'Umbreon VMAX Alt Art', set:'Evolving Skies', price:680, emoji:'🌸', seller:'user_0x3F7', cat:'pokemon' },
  { name:'Charizard VMAX Alt Art', set:'Fusion Strike', price:850, emoji:'🔥', seller:'Vault Rare', cat:'pokemon' },
  { name:'LeBron James Rookie', set:'2003 Topps Chrome PSA 10', price:1200, emoji:'🏀', seller:'user_0x2B4', cat:'sports' },
  { name:'Mike Trout Auto RC', set:'2011 Topps Update', price:540, emoji:'⚾', seller:'Vault Rare', cat:'sports' },
  { name:'Patrick Mahomes RC', set:'2017 Panini Prizm', price:480, emoji:'🏈', seller:'user_0x7C2', cat:'sports' },
]

const s = {
  shell: { display:'flex', height:'100vh', overflow:'hidden' },
  sidebar: { width:'220px', borderRight:'1px solid #1a1a2e', padding:'20px 12px', display:'flex', flexDirection:'column', gap:'4px', background:'#0D0D15', flexShrink:0 },
  logo: { fontSize:'18px', fontWeight:'500', padding:'0 10px', marginBottom:'12px', letterSpacing:'-0.5px' },
  logoSpan: { color:'#7F77DD' },
  navBtn: (active) => ({
    display:'flex', alignItems:'center', gap:'10px', padding:'9px 10px',
    borderRadius:'8px', border:'none', background: active ? '#1a1938' : 'transparent',
    color: active ? '#9b95f0' : '#666', cursor:'pointer', fontSize:'13px', width:'100%', textAlign:'left',
  }),
  main: { flex:1, display:'flex', flexDirection:'column', overflow:'hidden' },
  topbar: { padding:'12px 24px', borderBottom:'1px solid #1a1a2e', display:'flex', alignItems:'center', justifyContent:'space-between', background:'#0D0D15' },
  walletChip: { background:'#1a1938', borderRadius:'999px', padding:'6px 14px', fontSize:'13px', color:'#9b95f0', cursor:'pointer', border:'1px solid #2a2a4a' },
  content: { flex:1, overflow:'auto', padding:'24px', background:'#0A0A0F' },
  mets: { display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'12px', marginBottom:'20px' },
  met: { background:'#0D0D15', border:'1px solid #1a1a2e', borderRadius:'12px', padding:'16px' },
  metL: { fontSize:'12px', color:'#555', marginBottom:'4px' },
  metV: { fontSize:'22px', fontWeight:'500' },
  cols: { display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:'16px' },
  panel: { background:'#0D0D15', border:'1px solid #1a1a2e', borderRadius:'12px', padding:'16px', marginBottom:'16px' },
  panelHd: { fontSize:'13px', fontWeight:'500', color:'#aaa', marginBottom:'12px', display:'flex', justifyContent:'space-between', alignItems:'center' },
  cr: { display:'flex', alignItems:'center', gap:'10px', padding:'9px 0', borderBottom:'1px solid #111', cursor:'pointer' },
  ct: { width:'36px', height:'48px', borderRadius:'6px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'18px', flexShrink:0, background:'#1a1a2e' },
  crName: { fontSize:'13px', fontWeight:'500', color:'#ddd' },
  crSub: { fontSize:'11px', color:'#555' },
  tag: (type) => {
    const colors = { listed:['#1a3a5c','#4a9eff'], held:['#1a1a2e','#444'], hot:['#3a2a0a','#f5a623'] }
    const [bg, color] = colors[type] || colors.held
    return { fontSize:'10px', padding:'2px 8px', borderRadius:'999px', background:bg, color, display:'inline-block', marginTop:'2px' }
  },
  buyBtn: { padding:'5px 14px', borderRadius:'999px', background:'#534AB7', color:'#fff', border:'none', fontSize:'12px', cursor:'pointer' },
  fpill: (active) => ({ fontSize:'12px', padding:'5px 12px', borderRadius:'999px', border:'1px solid', borderColor: active ? '#534AB7' : '#222', background: active ? '#534AB7' : 'transparent', color: active ? '#fff' : '#666', cursor:'pointer' }),
  addBtn: { width:'100%', padding:'10px', borderRadius:'8px', border:'1px dashed #222', background:'transparent', color:'#555', fontSize:'13px', cursor:'pointer', marginTop:'8px' },
  pageHd: { fontSize:'20px', fontWeight:'500', marginBottom:'4px' },
  pageSub: { fontSize:'13px', color:'#555', marginBottom:'20px' },
  portToggle: { display:'flex', background:'#0D0D15', border:'1px solid #1a1a2e', borderRadius:'8px', padding:'3px', marginBottom:'16px', width:'fit-content' },
  ptab: (active) => ({ padding:'7px 18px', borderRadius:'6px', border:'none', background: active ? '#1a1938' : 'transparent', color: active ? '#9b95f0' : '#555', cursor:'pointer', fontSize:'13px' }),
  valBanner: (type) => ({ background: type==='pokemon' ? '#1a1938' : '#0a2a1a', borderRadius:'12px', padding:'14px 18px', marginBottom:'16px', display:'flex', justifyContent:'space-between', alignItems:'center' }),
  psaBox: { background:'#1a1938', borderRadius:'8px', padding:'10px 12px', marginBottom:'12px' },
  psaGrades: { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'8px', marginBottom:'12px' },
  psaGradeBox: { background:'#0D0D15', borderRadius:'8px', padding:'10px', textAlign:'center' },
  recBox: { display:'flex', alignItems:'center', gap:'8px', background:'#0a2a1a', borderRadius:'8px', padding:'10px 12px', fontSize:'12px', color:'#5DCAA5' },
  toast: { position:'fixed', bottom:'24px', left:'50%', transform:'translateX(-50%)', background:'#fff', color:'#000', padding:'10px 20px', borderRadius:'999px', fontSize:'13px', zIndex:999, pointerEvents:'none', whiteSpace:'nowrap' },
}

export default function Home() {
  const [screen, setScreen] = useState('vault')
  const [filter, setFilter] = useState('all')
  const [portTab, setPortTab] = useState('pokemon')
  const [toast, setToast] = useState(null)
  const [cards, setCards] = useState(vaultCards)

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(null), 2500)
  }

  const navItems = [
    { id:'vault', label:'Vault', icon:'🏛' },
    { id:'market', label:'Marketplace', icon:'🏪' },
    { id:'portfolio', label:'Portfolio', icon:'📊' },
    { id:'psa', label:'PSA Estimator', icon:'🏆' },
    { id:'admin', label:'Admin', icon:'⚙️' },
    { id:'pricing', label:'Pricing', icon:'💳' },
  ]

  const filteredMarket = marketCards.filter(c =>
    filter === 'all' || c.cat === filter || (filter === 'vr' && c.seller === 'Vault Rare')
  )

  return (
    <div style={s.shell}>

      {/* SIDEBAR */}
      <div style={s.sidebar}>
        <div style={s.logo}><span style={s.logoSpan}>Vault</span>Rare</div>
        {navItems.map(n => (
          <button key={n.id} style={s.navBtn(screen===n.id)} onClick={() => setScreen(n.id)}>
            <span>{n.icon}</span> {n.label}
          </button>
        ))}
        <div style={{ marginTop:'auto', paddingTop:'16px', borderTop:'1px solid #1a1a2e' }}>
          <div style={{ fontSize:'11px', color:'#444', padding:'0 10px', marginBottom:'6px' }}>Your plan</div>
          <div style={{ background:'#1a1938', borderRadius:'8px', padding:'10px', marginBottom:'8px' }}>
            <div style={{ fontSize:'13px', fontWeight:'500', color:'#9b95f0' }}>Tracker Pro</div>
            <div style={{ fontSize:'11px', color:'#666' }}>$2.99 / month</div>
          </div>
          <button style={{ width:'100%', padding:'8px', borderRadius:'8px', background:'#534AB7', color:'#fff', border:'none', fontSize:'12px', cursor:'pointer' }} onClick={() => showToast('Upgrade flow coming soon!')}>
            Upgrade to Elite ↗
          </button>
        </div>
      </div>

      {/* MAIN */}
      <div style={s.main}>

        {/* TOPBAR */}
        <div style={s.topbar}>
          <div style={{ fontSize:'14px', color:'#555' }}>
            {navItems.find(n => n.id === screen)?.label}
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:'14px' }}>
            <div style={s.walletChip} onClick={() => showToast('Wallet: $2,340')}>💰 $2,340.00</div>
            <div style={{ width:'30px', height:'30px', borderRadius:'50%', background:'#1a1938', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'12px', color:'#9b95f0', fontWeight:'500' }}>JK</div>
          </div>
        </div>

        {/* CONTENT */}
        <div style={s.content}>

          {/* VAULT */}
          {screen === 'vault' && (
            <div>
              <div style={s.pageHd}>My vault</div>
              <div style={s.pageSub}>Cards stored in Japan · instant A2A transfers</div>
              <div style={s.mets}>
                <div style={s.met}><div style={s.metL}>Cards in vault</div><div style={s.metV}>{cards.length}</div></div>
                <div style={s.met}><div style={s.metL}>Portfolio value</div><div style={s.metV}>$4,180</div></div>
                <div style={s.met}><div style={s.metL}>Active listings</div><div style={s.metV}>{cards.filter(c=>c.status==='listed').length}</div></div>
                <div style={s.met}><div style={s.metL}>30d profit</div><div style={{...s.metV, color:'#5DCAA5'}}>+$620</div></div>
              </div>
              <div style={s.cols}>
                <div style={s.panel}>
                  <div style={s.panelHd}>Vault cards</div>
                  {cards.map((c,i) => (
                    <div key={i} style={s.cr} onClick={() => showToast(`${c.name} — tap to list in full build`)}>
                      <div style={s.ct}>{c.emoji}</div>
                      <div style={{ flex:1 }}>
                        <div style={s.crName}>{c.name}</div>
                        <div style={s.crSub}>{c.id} · {c.set}</div>
                      </div>
                      <div style={{ textAlign:'right' }}>
                        <div style={{ fontSize:'13px', fontWeight:'500' }}>${c.price.toLocaleString()}</div>
                        <span style={s.tag(c.status)}>{c.status === 'listed' ? 'Listed' : c.status === 'hot' ? '↑ Trending' : 'In vault'}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={s.panel}>
                    <div style={s.panelHd}>Recent activity</div>
                    {[
                      { icon:'🔄', title:'Sold · Umbreon VMAX Alt Art', sub:'A2A to buyer_0x4F2 · 2h ago', amt:'+$480', pos:true },
                      { icon:'➕', title:'Acquired · Mew VMAX Alt Art', sub:'Proxy via Mercari JP · 3d ago', amt:'−$390', pos:false },
                      { icon:'🏷', title:'Listed · Charizard VMAX', sub:'Flash sale · $850 fixed', amt:'Pending', pos:false },
                    ].map((a,i) => (
                      <div key={i} style={{ display:'flex', alignItems:'center', gap:'10px', padding:'8px 0', borderBottom:'1px solid #111' }}>
                        <div style={{ width:'32px', height:'32px', borderRadius:'8px', background:'#1a1938', display:'flex', alignItems:'center', justifyContent:'center' }}>{a.icon}</div>
                        <div style={{ flex:1 }}>
                          <div style={{ fontSize:'13px', color:'#ddd' }}>{a.title}</div>
                          <div style={{ fontSize:'11px', color:'#555' }}>{a.sub}</div>
                        </div>
                        <div style={{ fontSize:'13px', fontWeight:'500', color: a.pos ? '#5DCAA5' : '#555' }}>{a.amt}</div>
                      </div>
                    ))}
                  </div>
                  <div style={s.panel}>
                    <div style={s.panelHd}>Quick actions</div>
                    <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
                      <button style={{ ...s.buyBtn, width:'100%', padding:'10px', borderRadius:'8px', fontSize:'13px' }} onClick={() => showToast('Select a card to list it')}>🏷 List a card for sale</button>
                      <button style={{ width:'100%', padding:'10px', borderRadius:'8px', border:'1px solid #1a1a2e', background:'transparent', color:'#888', fontSize:'13px', cursor:'pointer' }} onClick={() => showToast('Submission form coming soon')}>📦 Submit card to vault</button>
                      <button style={{ width:'100%', padding:'10px', borderRadius:'8px', border:'1px solid #1a1a2e', background:'transparent', color:'#888', fontSize:'13px', cursor:'pointer' }} onClick={() => setScreen('psa')}>🏆 Estimate PSA grades</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MARKET */}
          {screen === 'market' && (
            <div>
              <div style={s.pageHd}>Flash marketplace</div>
              <div style={s.pageSub}>Live listings · instant A2A settlement</div>
              <div style={{ background:'linear-gradient(135deg,#1a1260,#534AB7)', borderRadius:'12px', padding:'20px 24px', marginBottom:'16px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <div>
                  <div style={{ fontSize:'11px', color:'#AFA9EC', textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:'4px' }}>Featured drop</div>
                  <div style={{ fontSize:'18px', fontWeight:'500', marginBottom:'4px' }}>Pikachu Illustrator — Vault Rare exclusive</div>
                  <div style={{ fontSize:'13px', color:'#AFA9EC' }}>1 available · vault verified · instant transfer</div>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:'16px' }}>
                  <div style={{ fontSize:'40px', opacity:0.7 }}>⚡</div>
                  <button style={{ padding:'8px 18px', borderRadius:'999px', background:'#fff', color:'#534AB7', border:'none', fontSize:'13px', fontWeight:'500', cursor:'pointer' }} onClick={() => showToast('Added to watchlist!')}>Watch drop</button>
                </div>
              </div>
              <div style={{ display:'flex', gap:'8px', marginBottom:'16px', flexWrap:'wrap' }}>
                {[['all','All'],['pokemon','Pokémon'],['sports','Sports'],['vr','VR picks']].map(([f,l]) => (
                  <button key={f} style={s.fpill(filter===f)} onClick={() => setFilter(f)}>{l}</button>
                ))}
              </div>
              <div style={s.panel}>
                {filteredMarket.map((c,i) => (
                  <div key={i} style={{ display:'flex', alignItems:'center', gap:'12px', padding:'10px 0', borderBottom:'1px solid #111' }}>
                    <div style={s.ct}>{c.emoji}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:'13px', fontWeight:'500', color:'#ddd' }}>
                        {c.name} {c.seller==='Vault Rare' && <span style={{ fontSize:'10px', background:'#1a1938', color:'#9b95f0', padding:'2px 7px', borderRadius:'999px', marginLeft:'6px' }}>VR pick</span>}
                      </div>
                      <div style={{ fontSize:'11px', color:'#555' }}>{c.set} · @{c.seller}</div>
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
                      <span style={{ fontSize:'15px', fontWeight:'500' }}>${c.price.toLocaleString()}</span>
                      <button style={s.buyBtn} onClick={() => showToast(`${c.name} added to vault!`)}>Buy now</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PORTFOLIO */}
          {screen === 'portfolio' && (
            <div>
              <div style={s.pageHd}>My portfolio</div>
              <div style={s.pageSub}>Personal collection tracker · live market pricing</div>
              <div style={s.portToggle}>
                <button style={s.ptab(portTab==='pokemon')} onClick={() => setPortTab('pokemon')}>🃏 Pokémon</button>
                <button style={s.ptab(portTab==='sports')} onClick={() => setPortTab('sports')}>🏆 Sports</button>
              </div>
              {portTab === 'pokemon' && (
                <div>
                  <div style={s.valBanner('pokemon')}>
                    <div>
                      <div style={{ fontSize:'12px', color:'#7F77DD', marginBottom:'2px' }}>Pokémon collection value</div>
                      <div style={{ fontSize:'22px', fontWeight:'500', color:'#9b95f0' }}>$1,820</div>
                      <div style={{ fontSize:'12px', color:'#7F77DD', marginTop:'2px' }}>↑ $140 this month</div>
                    </div>
                    <div style={{ textAlign:'right' }}>
                      <div style={{ fontSize:'12px', color:'#7F77DD' }}>15 cards tracked</div>
                      <div style={{ fontSize:'12px', color:'#7F77DD', marginTop:'2px' }}>Avg: $121 / card</div>
                    </div>
                  </div>
                  <div style={s.cols}>
                    <div style={s.panel}>
                      <div style={s.panelHd}>Pokémon cards</div>
                      {[{n:'Umbreon VMAX',s:'Evolving Skies',p:320,e:'🌸'},{n:'Sylveon VMAX',s:'Evolving Skies',p:180,e:'💜'}].map((c,i)=>(
                        <div key={i} style={s.cr}>
                          <div style={s.ct}>{c.e}</div>
                          <div style={{ flex:1 }}><div style={s.crName}>{c.n}</div><div style={s.crSub}>{c.s}</div></div>
                          <div style={{ fontSize:'13px', fontWeight:'500' }}>${c.p.toLocaleString()}</div>
                        </div>
                      ))}
                      <button style={s.addBtn} onClick={() => showToast('Add card coming in full build')}>+ Add Pokémon card</button>
                    </div>
                    <div style={s.panel}>
                      <div style={s.panelHd}>Stats</div>
                      {[['Total invested','$1,240'],['Current value','$1,820'],['Unrealised gain','+$580'],['Best performer','Charizard VMAX']].map(([l,v],i)=>(
                        <div key={i} style={{ display:'flex', justifyContent:'space-between', fontSize:'13px', padding:'7px 0', borderBottom:'1px solid #111' }}>
                          <span style={{ color:'#555' }}>{l}</span>
                          <span style={{ fontWeight:'500', color: v.startsWith('+') ? '#5DCAA5' : '#ddd' }}>{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {portTab === 'sports' && (
                <div>
                  <div style={s.valBanner('sports')}>
                    <div>
                      <div style={{ fontSize:'12px', color:'#5DCAA5', marginBottom:'2px' }}>Sports collection value</div>
                      <div style={{ fontSize:'22px', fontWeight:'500', color:'#5DCAA5' }}>$2,650</div>
                      <div style={{ fontSize:'12px', color:'#5DCAA5', marginTop:'2px' }}>↑ $310 this month</div>
                    </div>
                  </div>
                  <div style={s.panel}>
                    {[{n:'Kobe Bryant Rookie',s:'1996 Topps Chrome',p:890,e:'🏀'},{n:'Shohei Ohtani Auto',s:'2018 Bowman Chrome',p:760,e:'⚾'},{n:'Lionel Messi RC',s:'2004 Panini',p:1000,e:'⚽'}].map((c,i)=>(
                      <div key={i} style={s.cr}>
                        <div style={s.ct}>{c.e}</div>
                        <div style={{ flex:1 }}><div style={s.crName}>{c.n}</div><div style={s.crSub}>{c.s}</div></div>
                        <div style={{ fontSize:'13px', fontWeight:'500' }}>${c.p.toLocaleString()}</div>
                      </div>
                    ))}
                    <button style={s.addBtn} onClick={() => showToast('Add card coming in full build')}>+ Add sports card</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* PSA */}
          {screen === 'psa' && (
            <div>
              <div style={s.pageHd}>AI PSA grade estimator</div>
              <div style={s.pageSub}>Tracker Pro feature · PSA 8, 9, and 10 estimates via Claude + eBay data</div>
              <div style={{ display:'flex', gap:'10px', marginBottom:'16px' }}>
                <input defaultValue="Charizard VMAX Alt Art" style={{ flex:1, padding:'10px 14px', borderRadius:'8px', border:'1px solid #1a1a2e', background:'#0D0D15', color:'#fff', fontSize:'13px' }} />
                <select style={{ padding:'10px 12px', borderRadius:'8px', border:'1px solid #1a1a2e', background:'#0D0D15', color:'#fff', fontSize:'13px' }}>
                  <option>Pokémon</option><option>Sports</option>
                </select>
                <button style={{ ...s.buyBtn, padding:'10px 20px', fontSize:'13px' }} onClick={() => showToast('Estimating grades...')}>✨ Estimate grades</button>
              </div>
              <div style={s.panel}>
                <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'14px' }}>
                  <div style={{ ...s.ct, width:'44px', height:'58px', fontSize:'22px' }}>🔥</div>
                  <div>
                    <div style={{ fontSize:'14px', fontWeight:'500' }}>Charizard VMAX Alt Art</div>
                    <div style={{ fontSize:'12px', color:'#555' }}>Fusion Strike · AI estimates based on recent eBay sold data</div>
                  </div>
                  <div style={{ marginLeft:'auto', fontSize:'11px', background:'#534AB7', color:'#EEEDFE', padding:'3px 8px', borderRadius:'999px' }}>AI</div>
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:'13px', marginBottom:'12px', paddingBottom:'10px', borderBottom:'1px solid #111' }}>
                  <span style={{ color:'#555' }}>Raw (ungraded) estimate</span>
                  <span style={{ fontWeight:'500' }}>$850</span>
                </div>
                <div style={s.psaGrades}>
                  {[['PSA 8','$420–$480','High confidence','#5DCAA5'],['PSA 9','$780–$920','High confidence','#5DCAA5'],['PSA 10','$2,100–$2,800','Medium confidence','#BA7517']].map(([g,v,c,col])=>(
                    <div key={g} style={s.psaGradeBox}>
                      <div style={{ fontSize:'12px', color:'#555', marginBottom:'4px' }}>{g}</div>
                      <div style={{ fontSize:'15px', fontWeight:'500' }}>{v}</div>
                      <div style={{ fontSize:'11px', color:col, marginTop:'3px' }}>{c}</div>
                    </div>
                  ))}
                </div>
                <div style={s.recBox}>✅ Strong PSA 9 and 10 premium detected — worth grading</div>
              </div>
            </div>
          )}

          {/* ADMIN */}
          {screen === 'admin' && (
            <div>
              <div style={s.pageHd}>Admin panel</div>
              <div style={s.pageSub}>Manage vault submissions and inventory</div>
              <div style={s.cols}>
                <div style={s.panel}>
                  <div style={s.panelHd}>Pending submissions</div>
                  {[{e:'🌊',n:'Lugia V Alt Art',s:'Silver Tempest · NM · @collector88'},{e:'🏀',n:'LeBron James Rookie PSA 10',s:'2003 Topps Chrome · @hoop_king'}].map((c,i)=>(
                    <div key={i} style={{ display:'flex', alignItems:'center', gap:'12px', padding:'10px 0', borderBottom:'1px solid #111' }}>
                      <div style={s.ct}>{c.e}</div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:'13px', fontWeight:'500', color:'#ddd' }}>{c.n}</div>
                        <div style={{ fontSize:'11px', color:'#555' }}>{c.s}</div>
                      </div>
                      <span style={{ fontSize:'11px', background:'#3a2a0a', color:'#f5a623', padding:'3px 8px', borderRadius:'999px' }}>Pending</span>
                      <div style={{ display:'flex', gap:'6px' }}>
                        <button style={{ fontSize:'12px', padding:'5px 12px', borderRadius:'6px', border:'1px solid #222', background:'transparent', color:'#888', cursor:'pointer' }} onClick={() => showToast('Rejected')}>Reject</button>
                        <button style={{ ...s.buyBtn, fontSize:'12px', padding:'5px 12px', borderRadius:'6px' }} onClick={() => showToast('Card confirmed in vault!')}>Confirm</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={s.panel}>
                  <div style={s.panelHd}>Month 12 targets</div>
                  {[['Tracker Pro','550 users'],['Elite users','150 users'],['Run rate','$14,270/mo'],['Year 1 total','$72K']].map(([l,v])=>(
                    <div key={l} style={{ display:'flex', justifyContent:'space-between', fontSize:'13px', padding:'7px 0', borderBottom:'1px solid #111' }}>
                      <span style={{ color:'#555' }}>{l}</span>
                      <span style={{ fontWeight:'500', color:'#9b95f0' }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PRICING */}
          {screen === 'pricing' && (
            <div>
              <div style={s.pageHd}>Subscription tiers</div>
              <div style={s.pageSub}>Three tiers — free to try, $2.99 for collectors, $19.99 for vault users</div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'14px' }}>
                {[
                  { name:'Explorer', price:'$0', period:'/mo', badge:'Free', perks:['Track up to 15 cards','Live market prices','Public profile link'], nope:['PSA estimator','A2A transfers','Vault storage'] },
                  { name:'Tracker Pro', price:'$2.99', period:'/mo', badge:'Most popular', featured:true, perks:['Unlimited tracking','Live JP price feeds','AI PSA estimator','A2A instant transfers','P2P escrow (3%)','Community + offers'], nope:['Physical vault storage'] },
                  { name:'Ultra Vault Elite', price:'$19.99', period:'/mo', badge:'Power users', perks:['Everything in Tracker Pro','Physical vault storage','Flash marketplace','Consolidated JP shipping','PSA pop report overlay','Featured drops early access','VR sourcing requests'], nope:[] },
                ].map((t,i) => (
                  <div key={i} style={{ ...s.panel, border: t.featured ? '2px solid #534AB7' : '1px solid #1a1a2e' }}>
                    <div style={{ fontSize:'11px', background: t.featured ? '#1a1938' : '#111', color: t.featured ? '#9b95f0' : '#555', padding:'3px 10px', borderRadius:'999px', display:'inline-block', marginBottom:'10px' }}>{t.badge}</div>
                    <div style={{ fontSize:'16px', fontWeight:'500', marginBottom:'4px' }}>{t.name}</div>
                    <div style={{ fontSize:'24px', fontWeight:'500', color:'#9b95f0', marginBottom:'14px' }}>{t.price}<span style={{ fontSize:'13px', fontWeight:'400', color:'#555' }}>{t.period}</span></div>
                    {t.perks.map(p => <div key={p} style={{ fontSize:'12px', color:'#888', padding:'3px 0', display:'flex', gap:'6px' }}><span style={{ color:'#5DCAA5' }}>✓</span>{p}</div>)}
                    {t.nope.map(p => <div key={p} style={{ fontSize:'12px', color:'#333', padding:'3px 0', display:'flex', gap:'6px' }}><span>✗</span>{p}</div>)}
                    <button style={{ width:'100%', padding:'10px', borderRadius:'8px', marginTop:'14px', background: t.featured ? '#534AB7' : 'transparent', border: t.featured ? 'none' : '1px solid #222', color: t.featured ? '#fff' : '#555', fontSize:'13px', cursor:'pointer' }} onClick={() => showToast(`${t.name} selected!`)}>
                      {t.price === '$0' ? 'Get started free' : `Start ${t.name}`} ↗
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {toast && <div style={s.toast}>{toast}</div>}
    </div>
  )
}