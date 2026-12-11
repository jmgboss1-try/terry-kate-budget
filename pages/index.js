import { useState, useEffect, useMemo, useRef } from "react";
import Head from "next/head";

const PHOTO = "data:image/jpeg;base64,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";

const C = {
  bg:'#0D1117', surf:'#161B27', surf2:'#1E2538', surf3:'#252B40',
  border:'#2A3050', text:'#E8EAF6', muted:'#6B7590', faint:'#1A1F30',
  income:'#00C896', expense:'#FF6B6B', saving:'#4DA6FF',
  me:'#4DA6FF', partner:'#FF7EB3', success:'#00C896',
};
const DEFAULT_CATS = {
  수입:['급여','부업/프리랜서','이자/배당','기타수입'],
  지출:['식비','교통','주거','통신','의료','쇼핑','문화/여가','교육','기타지출'],
  '저축/투자':['적금','예금','주식/펀드','청약','기타저축'],
};
const DEFAULT_PAYS = ['신용카드','체크카드','현금','계좌이체','간편결제','-'];
const PAY_COLORS = {'신용카드':'#A78BFA','체크카드':'#60A5FA','현금':'#FB923C','계좌이체':'#34D399','간편결제':'#F472B6','-':C.muted};
const TYPE_C = {수입:C.income,지출:C.expense,'저축/투자':C.saving};
const TYPE_ICON = {수입:'income',지출:'expense','저축/투자':'saving'};
const ICONS = {
  income:(<><path d="M12 3v12"/><path d="m6 11 6 6 6-6"/><path d="M4 21h16"/></>),
  expense:(<><path d="M12 21V9"/><path d="m6 13 6-6 6 6"/><path d="M4 3h16"/></>),
  saving:(<><path d="m3 9 9-6 9 6"/><path d="M4 9v11"/><path d="M20 9v11"/><path d="M8 12v5"/><path d="M12 12v5"/><path d="M16 12v5"/><path d="M2 20h20"/></>),
  card:(<><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></>),
  cash:(<><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/></>),
  trend:(<><path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/></>),
  calendar:(<><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></>),
  dashboard:(<><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></>),
  ledger:(<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></>),
  analysis:(<><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></>),
  settings:(<><path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/></>),
  download:(<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></>),
  folder:(<><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></>),
  refresh:(<><path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></>),
  check:(<><path d="M20 6 9 17l-5-5"/></>),
};
const Icon=({name,size=16,color})=>(<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color||'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display:'inline-block',verticalAlign:'-2px',flexShrink:0}} aria-hidden="true">{ICONS[name]||null}</svg>);
const TypeIcon=({type,size=15})=>(<Icon name={TYPE_ICON[type]||'cash'} size={size}/>);
const WEEK_DAYS = ['일','월','화','수','목','금','토'];
const PIE_C = ['#A78BFA','#60A5FA','#FB923C','#34D399','#F472B6','#FBBF24','#818CF8','#F87171'];
const fmt = n => (n||0).toLocaleString('ko-KR');
const fmtShort = n => n>=100000000?`${(n/100000000).toFixed(1)}억`:n>=10000?`${Math.round(n/10000)}만`:fmt(n);

function getDays(y,m){
  const first=new Date(y,m-1,1).getDay();
  const total=new Date(y,m,0).getDate();
  const arr=Array(first).fill(null).concat([...Array(total)].map((_,i)=>i+1));
  while(arr.length%7!==0) arr.push(null);
  return arr;
}
function getWeeks(y,m,txns){
  const total=new Date(y,m,0).getDate();
  const weeks=[]; let wn=1,ws=1;
  for(let d=1;d<=total;d++){
    const dow=new Date(y,m-1,d).getDay();
    if(d===total||dow===6){
      const wt=txns.filter(t=>{const td=parseInt(t.date.split('-')[2]);return td>=ws&&td<=d;});
      weeks.push({n:wn,label:`${ws}~${d}일`,
        income:wt.filter(t=>t.type==='수입').reduce((s,t)=>s+t.amount,0),
        expense:wt.filter(t=>t.type==='지출').reduce((s,t)=>s+t.amount,0),
        saving:wt.filter(t=>t.type==='저축/투자').reduce((s,t)=>s+t.amount,0),
        me:wt.filter(t=>t.user==='나'), partner:wt.filter(t=>t.user==='배우자'),
      });
      wn++;ws=d+1;
    }
  }
  return weeks;
}
const emptyForm=(cats)=>({date:new Date().toISOString().slice(0,10),type:'지출',category:(cats['지출']||[])[0]||'식비',desc:'',pay:'신용카드',amount:''});

let warnedAt=0;
function warnOnce(msg){ const now=Date.now(); if(now-warnedAt<60000) return; warnedAt=now; if(typeof window!=='undefined') window.alert(msg); }
async function apiGet(key){ try{ const r=await fetch(`/api/data?key=${key}`); const j=await r.json(); if(!r.ok){ warnOnce('가계부 저장소에 연결하지 못했어요. 지금 보이는 내역이 최신이 아닐 수 있어요.'); return null; } return j.data; }catch{ return null; } }
// 저장 비밀번호: 처음 저장할 때 한 번 묻고 이 기기에 기억한다
const KEY_LS='tk_write_key';
let memKey=null;
function getWriteKey(){ if(memKey!==null) return memKey; try{ memKey=localStorage.getItem(KEY_LS)||''; }catch{ memKey=''; } return memKey; }
function setWriteKey(k){ memKey=k; try{ if(k) localStorage.setItem(KEY_LS,k); else localStorage.removeItem(KEY_LS); }catch{} }
function postData(key,value,wk){ return fetch('/api/data',{method:'POST',headers:{'Content-Type':'application/json','X-Budget-Key':encodeURIComponent(wk)},body:JSON.stringify({key,value})}); }
async function apiSet(key,value){
  try{
    let wk=getWriteKey();
    let r=await postData(key,value,wk);
    if(r.status===401){
      // 다른 저장 요청이 그 사이 비밀번호를 받았으면 그걸로 다시 시도
      if(getWriteKey()&&getWriteKey()!==wk){ wk=getWriteKey(); r=await postData(key,value,wk); }
    }
    if(r.status===401){
      const input=window.prompt(wk?'저장 비밀번호가 맞지 않아요. 다시 입력해 주세요.':'저장하려면 가계부 비밀번호를 입력해 주세요. 이 기기에서는 한 번만 물어봐요.');
      if(!input||!input.trim()){ setWriteKey(''); window.alert('비밀번호 없이 저장하지 않았어요.'); return false; }
      wk=input.trim(); setWriteKey(wk);
      r=await postData(key,value,wk);
      if(r.status===401){ setWriteKey(''); window.alert('비밀번호가 맞지 않아 저장하지 못했어요.'); return false; }
    }
    if(r.status===503){ const j=await r.json().catch(()=>({})); if(j.error==='write key not configured'){ warnOnce('저장 잠금이 아직 설정되지 않아 저장할 수 없어요. 서버 설정(BUDGET_WRITE_KEY)을 확인해 주세요.'); return false; } }
    if(!r.ok) throw new Error(String(r.status));
    return true;
  }catch{ warnOnce('저장 실패: 방금 입력한 내용이 서버에 저장되지 않았어요. 잠시 후 다시 시도해 주세요.'); return false; }
}

function exportCSV(txns){
  const header='날짜,구분,카테고리,내용,결제수단,금액,기록자';
  const rows=txns.sort((a,b)=>a.date.localeCompare(b.date)).map(t=>`${t.date},${t.type},${t.category},"${t.desc}",${t.pay},${t.amount},${t.user==='나'?'Terry':'Kate'}`);
  const csv='\uFEFF'+header+'\n'+rows.join('\n');
  const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a'); const now=new Date();
  a.href=url; a.download=`TerryKate_가계부_${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}.csv`;
  a.click(); URL.revokeObjectURL(url);
}

const Card=({children,style={}})=>(
  <div style={{background:C.surf,borderRadius:16,border:`1px solid ${C.border}`,padding:'16px 18px',...style}}>{children}</div>
);
const Tag=({text,color,small})=>(
  <span style={{fontSize:small?9:10,fontWeight:700,padding:small?'1px 5px':'2px 7px',borderRadius:5,background:color+'22',color,whiteSpace:'nowrap'}}>{text}</span>
);
const SectionTitle=({children})=>(
  <div style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:'uppercase',letterSpacing:1,marginBottom:10}}>{children}</div>
);

export default function App(){
  const [user,setUser]=useState(null);
  const [txns,setTxns]=useState([]);
  const [cats,setCats]=useState(DEFAULT_CATS);
  const [pays,setPays]=useState(DEFAULT_PAYS);
  const [loading,setLoading]=useState(true);
  const [syncing,setSyncing]=useState(false);
  const [tab,setTab]=useState('dashboard');
  const [year,setYear]=useState(new Date().getFullYear());
  const [month,setMonth]=useState(new Date().getMonth()+1);
  const [viewMode,setViewMode]=useState('전체');
  const [selDay,setSelDay]=useState(null);
  const [showForm,setShowForm]=useState(false);
  const [form,setForm]=useState(null);
  const [saving2,setSaving2]=useState(false);
  const [lastSync,setLastSync]=useState(null);
  const [showSettings,setShowSettings]=useState(false);
  const [exportDone,setExportDone]=useState(false);
  const [isMobile,setIsMobile]=useState(false);
  const pollRef=useRef(null);

  useEffect(()=>{
    const check=()=>setIsMobile(window.innerWidth<768);
    check(); window.addEventListener('resize',check);
    return()=>window.removeEventListener('resize',check);
  },[]);

  const txnsRef=useRef(null);
  const catsRef=useRef(null);
  const paysRef=useRef(null);
  const loadAll=async()=>{
    const [t,c,p]=await Promise.all([apiGet('txns'),apiGet('cats'),apiGet('pays')]);
    if(t){const s=JSON.stringify(t);if(s!==txnsRef.current){txnsRef.current=s;setTxns(t);}}
    if(c){const s=JSON.stringify(c);if(s!==catsRef.current){catsRef.current=s;setCats(c);}}
    if(p){const s=JSON.stringify(p);if(s!==paysRef.current){paysRef.current=s;setPays(p);}}
    setLastSync(new Date());
  };
  useEffect(()=>{ loadAll().then(()=>setLoading(false)); pollRef.current=setInterval(loadAll,600000); return()=>clearInterval(pollRef.current); },[]);
  useEffect(()=>{ if(!form) setForm(emptyForm(cats)); },[cats]);

  const sync=async()=>{ setSyncing(true); await loadAll(); setTimeout(()=>setSyncing(false),600); };

  const monthTxns=useMemo(()=>txns.filter(t=>{const[y2,m2]=t.date.split('-').map(Number);return y2===year&&m2===month;}),[txns,year,month]);
  const filtered=useMemo(()=>{ if(viewMode==='나') return monthTxns.filter(t=>t.user==='나'); if(viewMode==='배우자') return monthTxns.filter(t=>t.user==='배우자'); return monthTxns; },[monthTxns,viewMode]);
  const stats=useMemo(()=>({ income:filtered.filter(t=>t.type==='수입').reduce((s,t)=>s+t.amount,0), expense:filtered.filter(t=>t.type==='지출').reduce((s,t)=>s+t.amount,0), saving:filtered.filter(t=>t.type==='저축/투자').reduce((s,t)=>s+t.amount,0), }),[filtered]);
  const dayMap=useMemo(()=>{const m={};filtered.forEach(t=>{const d=parseInt(t.date.split('-')[2]);if(!m[d])m[d]=[];m[d].push(t);});return m;},[filtered]);
  const weeks=useMemo(()=>getWeeks(year,month,filtered),[year,month,filtered]);
  const days=useMemo(()=>getDays(year,month),[year,month]);

  const addTxn=async()=>{
    if(!form||!form.desc||!form.amount)return;
    setSaving2(true);
    const nt={...form,id:Date.now()+Math.random(),user,amount:parseInt(String(form.amount).replace(/,/g,''))};
    const upd=[...txns,nt]; setTxns(upd); await apiSet('txns',upd);
    setSaving2(false);setShowForm(false);setForm(emptyForm(cats));
  };
  const delTxn=async(id)=>{const upd=txns.filter(t=>t.id!==id);setTxns(upd);await apiSet('txns',upd);};
  const prevMonth=()=>{if(month===1){setMonth(12);setYear(y=>y-1);}else setMonth(m=>m-1);setSelDay(null);};
  const nextMonth=()=>{if(month===12){setMonth(1);setYear(y=>y+1);}else setMonth(m=>m+1);setSelDay(null);};

  const userColor=user==='나'?C.me:C.partner;
  const partnerName=user==='나'?'배우자':'나';
  const userName=user==='나'?'Terry':'Kate';
  const partnerDisplay=user==='나'?'Kate':'Terry';

  // 분석 데이터
  const catMap=useMemo(()=>{const m={};filtered.filter(t=>t.type==='지출').forEach(t=>{m[t.category]=(m[t.category]||0)+t.amount;});return m;},[filtered]);
  const catData=useMemo(()=>Object.entries(catMap).sort((a,b)=>b[1]-a[1]),[catMap]);
  const catTotal=useMemo(()=>catData.reduce((s,[,v])=>s+v,0),[catData]);
  const payMap=useMemo(()=>{const m={};filtered.filter(t=>t.type==='지출'&&t.pay&&t.pay!=='-').forEach(t=>{m[t.pay]=(m[t.pay]||0)+t.amount;});return m;},[filtered]);
  const payData=useMemo(()=>Object.entries(payMap).sort((a,b)=>b[1]-a[1]),[payMap]);
  const payTotal=useMemo(()=>payData.reduce((s,[,v])=>s+v,0),[payData]);

  // ── 설정 화면 ─────────────────────────────────────────────────
  const SettingsScreen=()=>{
    const [lCats,setLCats]=useState(JSON.parse(JSON.stringify(cats)));
    const [lPays,setLPays]=useState([...pays]);
    const [newItem,setNewItem]=useState({수입:'',지출:'','저축/투자':'',pay:''});
    const [activeType,setActiveType]=useState('지출');
    const [saved,setSaved]=useState(false);
    const addCat=(type)=>{const v=newItem[type].trim();if(!v||lCats[type].includes(v))return;setLCats(c=>({...c,[type]:[...c[type],v]}));setNewItem(n=>({...n,[type]:''}));};
    const removeCat=(type,cat)=>setLCats(c=>({...c,[type]:c[type].filter(x=>x!==cat)}));
    const addPay=()=>{const v=newItem.pay.trim();if(!v||lPays.includes(v))return;setLPays(p=>[...p.filter(x=>x!=='-'),v,'-']);setNewItem(n=>({...n,pay:''}));};
    const removePay=(p)=>{if(p==='-')return;setLPays(pp=>pp.filter(x=>x!==p));};
    const saveSettings=async()=>{setCats(lCats);setPays(lPays);await Promise.all([apiSet('cats',lCats),apiSet('pays',lPays)]);setSaved(true);setTimeout(()=>{setSaved(false);setShowSettings(false);},1000);};
    return(
      <div style={{position:'fixed',inset:0,background:C.bg,zIndex:300,overflowY:'auto'}}>
        <div style={{maxWidth:700,margin:'0 auto',paddingBottom:80}}>
          <div style={{background:C.surf,borderBottom:`1px solid ${C.border}`,padding:'14px 20px',position:'sticky',top:0,zIndex:10,display:'flex',alignItems:'center',gap:10}}>
            <button onClick={()=>setShowSettings(false)} style={{background:'none',border:'none',fontSize:22,color:C.muted,padding:'0 4px',cursor:'pointer'}}>‹</button>
            <span style={{fontSize:16,fontWeight:800,display:'flex',alignItems:'center',gap:6}}><Icon name="settings" size={16}/> 커스터마이징</span>
          </div>
          <div style={{padding:'16px 20px'}}>
            <Card style={{marginBottom:12}}>
              <SectionTitle><Icon name="download" size={12}/> 데이터 백업</SectionTitle>
              <div style={{fontSize:12,color:C.muted,marginBottom:12}}>전체 거래내역을 CSV 파일로 저장해요. 한 달에 한 번 백업 추천!</div>
              <div style={{display:'flex',gap:10,alignItems:'center'}}>
                <button onClick={()=>{exportCSV(txns);setExportDone(true);setTimeout(()=>setExportDone(false),2500);}}
                  style={{padding:'10px 18px',borderRadius:10,border:`1px solid ${exportDone?C.success:C.saving}`,background:exportDone?C.success+'22':C.saving+'22',color:exportDone?C.success:C.saving,fontSize:13,fontWeight:700,cursor:'pointer'}}>
                  {exportDone?(<><Icon name="check" size={13}/> 다운로드 완료!</>):(<><Icon name="download" size={13}/> CSV 다운로드</>)}
                </button>
                <span style={{fontSize:11,color:C.muted}}>총 {txns.length}건 저장됨</span>
              </div>
            </Card>
            <Card style={{marginBottom:12}}>
              <SectionTitle><Icon name="folder" size={12}/> 카테고리 관리</SectionTitle>
              <div style={{display:'flex',gap:4,marginBottom:14,background:C.surf2,borderRadius:10,padding:3}}>
                {['수입','지출','저축/투자'].map(t=>(
                  <button key={t} onClick={()=>setActiveType(t)}
                    style={{flex:1,padding:'7px 4px',borderRadius:7,border:'none',background:activeType===t?C.surf:'transparent',color:activeType===t?TYPE_C[t]:C.muted,fontSize:12,fontWeight:700,cursor:'pointer'}}>
                    <TypeIcon type={t} size={13}/> {t}
                  </button>
                ))}
              </div>
              <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:12}}>
                {(lCats[activeType]||[]).map(cat=>(
                  <div key={cat} style={{display:'flex',alignItems:'center',gap:4,background:TYPE_C[activeType]+'22',border:`1px solid ${TYPE_C[activeType]}44`,borderRadius:8,padding:'5px 10px'}}>
                    <span style={{fontSize:12,color:TYPE_C[activeType],fontWeight:600}}>{cat}</span>
                    <button onClick={()=>removeCat(activeType,cat)} style={{background:'none',border:'none',color:C.muted,fontSize:16,lineHeight:1,padding:0,cursor:'pointer'}}>×</button>
                  </div>
                ))}
              </div>
              <div style={{display:'flex',gap:6}}>
                <input value={newItem[activeType]} onChange={e=>setNewItem(n=>({...n,[activeType]:e.target.value}))} onKeyDown={e=>e.key==='Enter'&&addCat(activeType)}
                  placeholder={`새 ${activeType} 카테고리`} style={{flex:1,background:C.surf2,border:`1px solid ${C.border}`,borderRadius:10,padding:'9px 12px',color:C.text,fontSize:13}}/>
                <button onClick={()=>addCat(activeType)} style={{padding:'9px 16px',borderRadius:10,border:`1px solid ${TYPE_C[activeType]}`,background:TYPE_C[activeType]+'22',color:TYPE_C[activeType],fontSize:13,fontWeight:700,cursor:'pointer'}}>+ 추가</button>
              </div>
            </Card>
            <Card style={{marginBottom:16}}>
              <SectionTitle><Icon name="card" size={12}/> 결제수단 관리</SectionTitle>
              <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:12}}>
                {lPays.map(p=>(
                  <div key={p} style={{display:'flex',alignItems:'center',gap:4,background:(PAY_COLORS[p]||C.muted)+'22',border:`1px solid ${(PAY_COLORS[p]||C.muted)}44`,borderRadius:8,padding:'5px 10px'}}>
                    <span style={{fontSize:12,color:PAY_COLORS[p]||C.text,fontWeight:600}}>{p}</span>
                    {p!=='-'&&<button onClick={()=>removePay(p)} style={{background:'none',border:'none',color:C.muted,fontSize:16,lineHeight:1,padding:0,cursor:'pointer'}}>×</button>}
                  </div>
                ))}
              </div>
              <div style={{display:'flex',gap:6}}>
                <input value={newItem.pay} onChange={e=>setNewItem(n=>({...n,pay:e.target.value}))} onKeyDown={e=>e.key==='Enter'&&addPay()}
                  placeholder="새 결제수단 (예: 삼성페이)" style={{flex:1,background:C.surf2,border:`1px solid ${C.border}`,borderRadius:10,padding:'9px 12px',color:C.text,fontSize:13}}/>
                <button onClick={addPay} style={{padding:'9px 16px',borderRadius:10,border:`1px solid ${C.saving}`,background:C.saving+'22',color:C.saving,fontSize:13,fontWeight:700,cursor:'pointer'}}>+ 추가</button>
              </div>
            </Card>
            <button onClick={saveSettings}
              style={{width:'100%',padding:14,borderRadius:12,background:saved?C.success:`linear-gradient(135deg,${userColor},${userColor}BB)`,border:'none',color:'white',fontSize:15,fontWeight:800,cursor:'pointer'}}>
              {saved?(<><Icon name="check" size={14}/> 저장 완료!</>):'설정 저장'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ── 로그인 화면 ────────────────────────────────────────────────
  if(!user) return (
    <>
      <Head><title>Terry & Kate 가계부</title></Head>
      <div style={{background:C.bg,minHeight:'100vh',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:24}}>
        <img src={PHOTO} style={{width:100,height:100,borderRadius:'50%',objectFit:'cover',marginBottom:18,border:'3px solid #2A3050',boxShadow:'0 0 32px rgba(77,166,255,0.3)'}} alt="family"/>
        <div style={{fontSize:30,fontWeight:900,color:C.text,marginBottom:6,letterSpacing:-1}}>Terry & Kate</div>
        <div style={{fontSize:14,color:C.muted,marginBottom:48}}>함께 관리하는 우리의 돈</div>
        <div style={{width:'100%',maxWidth:360,display:'flex',flexDirection:'column',gap:14}}>
          {['나','배우자'].map(u=>(
            <button key={u} onClick={()=>{setUser(u);if(!form)setForm(emptyForm(cats));}}
              style={{background:C.surf,border:`2px solid ${u==='나'?C.me:C.partner}`,borderRadius:20,padding:'20px 24px',display:'flex',alignItems:'center',gap:16,cursor:'pointer',color:C.text,width:'100%',textAlign:'left'}}>
              <div style={{width:54,height:54,borderRadius:'50%',background:(u==='나'?C.me:C.partner)+'22',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,fontWeight:900,color:u==='나'?C.me:C.partner,flexShrink:0}}>{u==='나'?'T':'K'}</div>
              <div>
                <div style={{fontSize:18,fontWeight:800,color:u==='나'?C.me:C.partner}}>{u==='나'?'Terry':'Kate'}</div>
                <div style={{fontSize:12,color:C.muted,marginTop:4}}>{u==='나'?'남편 계정으로 기록':'아내 계정으로 기록'}</div>
              </div>
            </button>
          ))}
        </div>
        <div style={{fontSize:12,color:C.faint,marginTop:40,textAlign:'center',lineHeight:2.2}}>각자 기기에서 계정 선택 후 기록하면<br/>데이터가 실시간으로 공유됩니다</div>
      </div>
    </>
  );

  if(!form) return <div style={{background:C.bg,minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',color:C.muted}}>불러오는 중...</div>;

  // ── 캘린더 컴포넌트 ────────────────────────────────────────────
  const CalendarGrid=()=>{
    const today2=new Date();
    const isThisMonth=today2.getFullYear()===year&&today2.getMonth()+1===month;
    return(
      <div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',marginBottom:4}}>
          {WEEK_DAYS.map((d,i)=>(
            <div key={d} style={{textAlign:'center',fontSize:10,fontWeight:700,color:i===0?C.expense:i===6?C.saving:C.muted,padding:'2px 0'}}>{d}</div>
          ))}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:2}}>
          {days.map((day,i)=>{
            if(!day)return <div key={i}/>;
            const dt=dayMap[day]||[];
            const expAmt=dt.filter(t=>t.type==='지출').reduce((s,t)=>s+t.amount,0);
            const incAmt=dt.filter(t=>t.type==='수입').reduce((s,t)=>s+t.amount,0);
            const savAmt=dt.filter(t=>t.type==='저축/투자').reduce((s,t)=>s+t.amount,0);
            const meHas=dt.some(t=>t.user==='나');
            const pHas=dt.some(t=>t.user==='배우자');
            const isToday=isThisMonth&&day===today2.getDate();
            const isSel=selDay===day;
            const dow=i%7;
            return(
              <div key={i} onClick={()=>setSelDay(isSel?null:day)}
                style={{minHeight:isMobile?50:58,borderRadius:8,padding:'3px 2px',cursor:'pointer',background:isSel?C.surf2:'transparent',border:`1px solid ${isSel?C.border:'transparent'}`,transition:'background 0.15s'}}>
                <div style={{fontSize:isMobile?10:11,fontWeight:isToday?900:400,textAlign:'center',marginBottom:1,color:isToday?'white':dow===0?C.expense:dow===6?C.saving:C.text,background:isToday?userColor:'transparent',borderRadius:isToday?4:0,padding:isToday?'0 2px':0}}>{day}</div>
                {expAmt>0&&<div style={{fontSize:isMobile?7:8,color:C.expense,textAlign:'center',lineHeight:1.4}}>-{fmtShort(expAmt)}</div>}
                {incAmt>0&&<div style={{fontSize:isMobile?7:8,color:C.income,textAlign:'center',lineHeight:1.4}}>+{fmtShort(incAmt)}</div>}
                {savAmt>0&&<div style={{fontSize:isMobile?7:8,color:C.saving,textAlign:'center',lineHeight:1.4}}>{fmtShort(savAmt)}</div>}
                <div style={{display:'flex',justifyContent:'center',gap:2,marginTop:1}}>
                  {meHas&&<div style={{width:3,height:3,borderRadius:'50%',background:C.me}}/>}
                  {pHas&&<div style={{width:3,height:3,borderRadius:'50%',background:C.partner}}/>}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{display:'flex',gap:12,justifyContent:'center',marginTop:10,flexWrap:'wrap'}}>
          {[[C.income,'수입'],[C.expense,'지출'],[C.saving,'저축']].map(([cl,lb])=>(
            <span key={lb} style={{fontSize:10,color:C.muted}}><span style={{color:cl}}>●</span> {lb}</span>
          ))}
          <span style={{fontSize:10,color:C.muted}}><span style={{color:C.me}}>●</span> Terry / <span style={{color:C.partner}}>●</span> Kate</span>
        </div>
      </div>
    );
  };

  // 선택날 상세
  const DayDetail=()=>(
    selDay?(
      <Card style={{marginTop:10}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
          <div style={{fontSize:13,fontWeight:700}}>{month}월 {selDay}일</div>
          <button onClick={()=>setSelDay(null)} style={{background:'none',border:'none',cursor:'pointer',color:C.muted,fontSize:16}}>✕</button>
        </div>
        {(dayMap[selDay]||[]).length===0
          ?<div style={{color:C.muted,fontSize:12,textAlign:'center',padding:'10px 0'}}>내역 없음</div>
          :(dayMap[selDay]||[]).map(t=>(
            <div key={t.id} style={{display:'flex',alignItems:'center',gap:8,padding:'7px 0',borderBottom:`1px solid ${C.border}`}}>
              <div style={{width:6,height:6,borderRadius:'50%',background:t.user==='나'?C.me:C.partner,flexShrink:0}}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:12,fontWeight:600,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{t.desc}</div>
                <div style={{fontSize:10,color:C.muted,display:'flex',gap:4,flexWrap:'wrap',marginTop:1}}>
                  <Tag text={t.user==='나'?'Terry':'Kate'} color={t.user==='나'?C.me:C.partner} small/>
                  <Tag text={t.type} color={TYPE_C[t.type]} small/>
                  <span>{t.category}</span>
                </div>
              </div>
              <div style={{fontSize:13,fontWeight:800,color:TYPE_C[t.type],flexShrink:0}}>{t.type==='수입'?'+':'-'}₩{fmt(t.amount)}</div>
            </div>
          ))
        }
      </Card>
    ):null
  );

  // 주간 요약
  const WeekSummary=()=>(
    <Card>
      <SectionTitle>주간 요약</SectionTitle>
      {weeks.map(w=>{
        const net=w.income-w.expense-w.saving;
        return(
          <div key={w.n} style={{padding:'9px 0',borderBottom:`1px solid ${C.border}`}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:3}}>
              <span style={{fontSize:11,fontWeight:700}}>{w.n}주 <span style={{color:C.muted,fontWeight:400,fontSize:10}}>({w.label})</span></span>
              <span style={{fontSize:12,fontWeight:800,color:net>=0?C.income:C.expense}}>{net>=0?'+':''}₩{fmt(Math.abs(net))}</span>
            </div>
            <div style={{display:'flex',gap:10,fontSize:10,flexWrap:'wrap'}}>
              {w.income>0&&<span style={{color:C.income}}>↑{fmt(w.income)}</span>}
              {w.expense>0&&<span style={{color:C.expense}}>↓{fmt(w.expense)}</span>}
              {w.saving>0&&<span style={{color:C.saving}}>저축 ₩{fmt(w.saving)}</span>}
              <div style={{marginLeft:'auto',display:'flex',gap:6}}>
                {w.me.length>0&&<span style={{color:C.me}}>● T {w.me.length}건</span>}
                {w.partner.length>0&&<span style={{color:C.partner}}>● K {w.partner.length}건</span>}
              </div>
            </div>
          </div>
        );
      })}
    </Card>
  );

  // 분석 패널
  const AnalysisPanel=({compact})=>{
    const meI=monthTxns.filter(t=>t.type==='수입'&&t.user==='나').reduce((s,t)=>s+t.amount,0);
    const meE=monthTxns.filter(t=>t.type==='지출'&&t.user==='나').reduce((s,t)=>s+t.amount,0);
    const meS=monthTxns.filter(t=>t.type==='저축/투자'&&t.user==='나').reduce((s,t)=>s+t.amount,0);
    const pI=monthTxns.filter(t=>t.type==='수입'&&t.user==='배우자').reduce((s,t)=>s+t.amount,0);
    const pE=monthTxns.filter(t=>t.type==='지출'&&t.user==='배우자').reduce((s,t)=>s+t.amount,0);
    const pS=monthTxns.filter(t=>t.type==='저축/투자'&&t.user==='배우자').reduce((s,t)=>s+t.amount,0);
    return(
      <div style={{display:'flex',flexDirection:'column',gap:10}}>
        <Card>
          <SectionTitle>Terry vs Kate</SectionTitle>
          {[['수입',meI,pI,C.income],['지출',meE,pE,C.expense],['저축',meS,pS,C.saving]].map(([lb,ma,pa,cl])=>{
            const tot=ma+pa; const mePct=tot>0?(ma/tot)*100:50;
            return(
              <div key={lb} style={{marginBottom:12}}>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:11,marginBottom:3}}>
                  <span style={{color:C.me,fontWeight:600}}>T ₩{fmtShort(ma)}</span>
                  <span style={{color:cl,fontWeight:700,fontSize:10}}>{lb}</span>
                  <span style={{color:C.partner,fontWeight:600}}>K ₩{fmtShort(pa)}</span>
                </div>
                <div style={{height:7,borderRadius:4,overflow:'hidden',display:'flex',background:C.surf2}}>
                  <div style={{width:`${mePct}%`,background:C.me,transition:'width 0.5s'}}/>
                  <div style={{flex:1,background:C.partner}}/>
                </div>
              </div>
            );
          })}
        </Card>
        <Card>
          <SectionTitle>카테고리별 지출</SectionTitle>
          {catData.length===0?<div style={{textAlign:'center',padding:'12px 0',color:C.muted,fontSize:12}}>내역 없음</div>
            :catData.slice(0,compact?5:20).map(([name,val],i)=>(
              <div key={name} style={{marginBottom:7}}>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:11,marginBottom:2}}>
                  <span>{name}</span><span style={{color:C.muted}}>₩{fmtShort(val)} {catTotal>0?`(${Math.round(val/catTotal*100)}%)`:''}</span>
                </div>
                <div style={{height:4,background:C.surf2,borderRadius:3,overflow:'hidden'}}>
                  <div style={{width:catTotal>0?`${val/catTotal*100}%`:'0%',height:'100%',background:PIE_C[i%PIE_C.length],borderRadius:3,transition:'width 0.5s'}}/>
                </div>
              </div>
            ))
          }
        </Card>
        <Card>
          <SectionTitle>결제수단별 지출</SectionTitle>
          {payData.length===0?<div style={{textAlign:'center',padding:'12px 0',color:C.muted,fontSize:12}}>내역 없음</div>
            :payData.map(([name,val],i)=>{
              const pct=payTotal>0?Math.round(val/payTotal*100):0;
              const pc=PAY_COLORS[name]||PIE_C[i];
              return(
                <div key={name} style={{marginBottom:7}}>
                  <div style={{display:'flex',justifyContent:'space-between',fontSize:11,marginBottom:2}}>
                    <span style={{color:pc,fontWeight:600}}>{name}</span><span style={{color:C.muted}}>₩{fmtShort(val)} ({pct}%)</span>
                  </div>
                  <div style={{height:4,background:C.surf2,borderRadius:3,overflow:'hidden'}}>
                    <div style={{width:`${pct}%`,height:'100%',background:pc,borderRadius:3,transition:'width 0.5s'}}/>
                  </div>
                </div>
              );
            })
          }
        </Card>
      </div>
    );
  };

  // 가계부 목록
  const LedgerList=({targetUser,maxItems})=>{
    const tc=targetUser==='나'?C.me:C.partner;
    const dn=targetUser==='나'?'Terry':'Kate';
    const userTxns=monthTxns.filter(t=>t.user===targetUser).sort((a,b)=>new Date(b.date)-new Date(a.date));
    const uInc=userTxns.filter(t=>t.type==='수입').reduce((s,t)=>s+t.amount,0);
    const uExp=userTxns.filter(t=>t.type==='지출').reduce((s,t)=>s+t.amount,0);
    const uSav=userTxns.filter(t=>t.type==='저축/투자').reduce((s,t)=>s+t.amount,0);
    const isMe=targetUser===user;
    const list=maxItems?userTxns.slice(0,maxItems):userTxns;
    return(
      <div>
        <div style={{display:'flex',gap:8,marginBottom:10,padding:'10px 14px',background:C.surf,borderRadius:12,border:`1px solid ${tc}33`,flexWrap:'wrap',alignItems:'center'}}>
          <div style={{width:8,height:8,borderRadius:'50%',background:tc,flexShrink:0}}/>
          <span style={{fontSize:13,fontWeight:700,color:tc,marginRight:'auto'}}>{dn}</span>
          <span style={{fontSize:11,color:C.income}}>↑₩{fmtShort(uInc)}</span>
          <span style={{color:C.border}}>|</span>
          <span style={{fontSize:11,color:C.expense}}>↓₩{fmtShort(uExp)}</span>
          <span style={{color:C.border}}>|</span>
          <span style={{fontSize:11,color:C.saving}}>저축 ₩{fmtShort(uSav)}</span>
        </div>
        {list.length===0?<div style={{textAlign:'center',padding:'32px 0',color:C.muted,fontSize:12}}>내역 없음</div>
          :list.map(t=>(
            <div key={t.id} style={{background:C.surf,borderRadius:12,border:`1px solid ${C.border}`,padding:'10px 13px',marginBottom:6,display:'flex',alignItems:'center',gap:10}}>
              <div style={{width:34,height:34,borderRadius:10,background:TYPE_C[t.type]+'22',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,color:TYPE_C[t.type]}}><TypeIcon type={t.type} size={15}/></div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13,fontWeight:700,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{t.desc}</div>
                <div style={{fontSize:10,color:C.muted,marginTop:2,display:'flex',gap:5,flexWrap:'wrap',alignItems:'center'}}>
                  <span>{t.date.slice(5)}</span>
                  <Tag text={t.type} color={TYPE_C[t.type]} small/>
                  <span>{t.category}</span>
                  {t.pay&&t.pay!=='-'&&<span style={{color:PAY_COLORS[t.pay]||C.muted}}>{t.pay}</span>}
                </div>
              </div>
              <div style={{textAlign:'right',flexShrink:0}}>
                <div style={{fontSize:14,fontWeight:800,color:TYPE_C[t.type]}}>{t.type==='수입'?'+':'-'}₩{fmt(t.amount)}</div>
                {isMe&&<button onClick={()=>delTxn(t.id)} style={{background:'none',border:'none',cursor:'pointer',color:C.muted,fontSize:10,marginTop:2}}>삭제</button>}
              </div>
            </div>
          ))
        }
      </div>
    );
  };

  // ── PC 대시보드 레이아웃 ───────────────────────────────────────
  const DesktopDashboard=()=>(
    <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:16,alignItems:'start'}}>
      {/* 왼쪽: 캘린더 */}
      <div>
        <Card style={{marginBottom:12}}>
          <SectionTitle><Icon name="calendar" size={12}/> 월간 캘린더</SectionTitle>
          <CalendarGrid/>
        </Card>
        <DayDetail/>
      </div>
      {/* 오른쪽: 주간 + 분석 */}
      <div style={{display:'flex',flexDirection:'column',gap:12}}>
        <WeekSummary/>
        <AnalysisPanel compact/>
      </div>
    </div>
  );

  // ── PC 가계부 레이아웃 ─────────────────────────────────────────
  const DesktopLedger=()=>(
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,alignItems:'start'}}>
      <div>
        <div style={{fontSize:13,fontWeight:700,color:C.me,marginBottom:10,display:'flex',alignItems:'center',gap:6}}><span style={{width:8,height:8,borderRadius:'50%',background:C.me,display:'inline-block'}}/>Terry</div>
        <LedgerList targetUser="나"/>
      </div>
      <div>
        <div style={{fontSize:13,fontWeight:700,color:C.partner,marginBottom:10,display:'flex',alignItems:'center',gap:6}}><span style={{width:8,height:8,borderRadius:'50%',background:C.partner,display:'inline-block'}}/>Kate</div>
        <LedgerList targetUser="배우자"/>
      </div>
    </div>
  );

  // ── PC 분석 레이아웃 ───────────────────────────────────────────
  const DesktopAnalysis=()=>(
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:16,alignItems:'start'}}>
      <AnalysisPanel/>
    </div>
  );

  // ── 모바일 탭 콘텐츠 ──────────────────────────────────────────
  const MobileContent=()=>{
    const TABS=[{key:'dashboard',label:'대시보드'},{key:'mine',label:userName},{key:'partner',label:partnerDisplay},{key:'analysis',label:'분석'}];
    return(
      <>
        <div style={{display:'flex',gap:3,background:C.surf,borderRadius:12,padding:4,marginBottom:12,border:`1px solid ${C.border}`}}>
          {TABS.map(({key,label})=>(
            <button key={key} onClick={()=>{setTab(key);setSelDay(null);}}
              style={{flex:1,background:tab===key?C.surf2:'transparent',border:tab===key?`1px solid ${C.border}`:'1px solid transparent',borderRadius:8,padding:'7px 2px',color:tab===key?C.text:C.muted,fontSize:tab===key?10:9,fontWeight:tab===key?700:400,cursor:'pointer'}}>
              {label}
            </button>
          ))}
        </div>
        <div className="fade" key={tab+month+year+viewMode}>
          {tab==='dashboard'&&(
            <div>
              <Card style={{marginBottom:10,padding:'12px 8px'}}><CalendarGrid/></Card>
              <DayDetail/>
              <div style={{marginTop:10}}><WeekSummary/></div>
            </div>
          )}
          {tab==='mine'&&<LedgerList targetUser={user}/>}
          {tab==='partner'&&<LedgerList targetUser={partnerName}/>}
          {tab==='analysis'&&<AnalysisPanel/>}
        </div>
      </>
    );
  };

  // ── PC 탭 콘텐츠 ──────────────────────────────────────────────
  const DesktopContent=()=>{
    const TABS=[{key:'dashboard',label:'대시보드'},{key:'ledger',label:'가계부'},{key:'analysis',label:'분석'}];
    return(
      <>
        <div style={{display:'flex',gap:4,marginBottom:16,borderBottom:`1px solid ${C.border}`,paddingBottom:0}}>
          {TABS.map(({key,label})=>(
            <button key={key} onClick={()=>setTab(key)}
              style={{padding:'10px 20px',background:'none',border:'none',borderBottom:tab===key?`2px solid ${userColor}`:'2px solid transparent',color:tab===key?C.text:C.muted,fontSize:13,fontWeight:tab===key?700:400,cursor:'pointer',marginBottom:-1}}>
              {label}
            </button>
          ))}
        </div>
        <div className="fade" key={tab+month+year+viewMode}>
          {tab==='dashboard'&&<DesktopDashboard/>}
          {tab==='ledger'&&<DesktopLedger/>}
          {tab==='analysis'&&<AnalysisPanel/>}
        </div>
      </>
    );
  };

  return(
    <>
      <Head>
        <title>Terry & Kate 가계부</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"/>
        <meta name="apple-mobile-web-app-capable" content="yes"/>
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"/>
        <meta name="apple-mobile-web-app-title" content="T&K 가계부"/>
        <meta name="theme-color" content="#0D1117"/>
        <link rel="manifest" href="/manifest.json"/>
        <link rel="apple-touch-icon" href="/icon-192.png"/>
      </Head>
      <div style={{background:C.bg,minHeight:'100vh',paddingBottom:isMobile?90:40}}>
        {showSettings&&<SettingsScreen/>}

        {/* 헤더 */}
        <div style={{background:C.surf,borderBottom:`1px solid ${C.border}`,padding:isMobile?'12px 16px':'14px 32px',position:'sticky',top:0,zIndex:50}}>
          <div style={{maxWidth:1400,margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between',gap:16,flexWrap:'wrap'}}>
            {/* 왼쪽: 로고 + 월 */}
            <div style={{display:'flex',alignItems:'center',gap:16}}>
              <div style={{display:'flex',alignItems:'center',gap:8}}>
                <img src={PHOTO} style={{width:32,height:32,borderRadius:'50%',objectFit:'cover',border:`2px solid ${userColor}33`}} alt=""/>
                <span style={{fontSize:isMobile?15:17,fontWeight:900,letterSpacing:-0.5}}>Terry & Kate</span>
                <span style={{fontSize:10,fontWeight:700,padding:'2px 7px',borderRadius:5,background:userColor+'22',color:userColor}}>{userName}</span>
              </div>
              <div style={{display:'flex',alignItems:'center',gap:2,background:C.surf2,border:`1px solid ${C.border}`,borderRadius:10,padding:'3px 4px'}}>
                <button onClick={prevMonth} style={{background:'none',border:'none',cursor:'pointer',color:C.muted,padding:'2px 7px',fontSize:14}}>‹</button>
                <span style={{fontSize:13,fontWeight:700,minWidth:74,textAlign:'center'}}>{year}년 {month}월</span>
                <button onClick={nextMonth} style={{background:'none',border:'none',cursor:'pointer',color:C.muted,padding:'2px 7px',fontSize:14}}>›</button>
              </div>
            </div>
            {/* 오른쪽: 필터 + 버튼들 */}
            <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}}>
              <div style={{display:'flex',gap:3,background:C.surf2,border:`1px solid ${C.border}`,borderRadius:10,padding:3}}>
                {['전체','나','배우자'].map(m=>(
                  <button key={m} onClick={()=>setViewMode(m)}
                    style={{padding:'4px 10px',borderRadius:7,border:'none',background:viewMode===m?C.surf:'transparent',color:viewMode===m?C.text:C.muted,fontSize:11,fontWeight:viewMode===m?700:400,cursor:'pointer'}}>
                    {m==='나'?'Terry':m==='배우자'?'Kate':m}
                  </button>
                ))}
              </div>
              {lastSync&&<span style={{fontSize:9,color:C.faint}}>{lastSync.toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})}</span>}
              <button onClick={sync} style={{background:C.surf2,border:`1px solid ${C.border}`,borderRadius:8,padding:'6px 10px',cursor:'pointer',color:C.muted,fontSize:12,display:'flex',alignItems:'center'}}><Icon name="refresh" size={14}/></button>
              <button onClick={()=>setShowSettings(true)} style={{background:C.surf2,border:`1px solid ${C.border}`,borderRadius:8,padding:'6px 10px',cursor:'pointer',color:C.muted,fontSize:13,display:'flex',alignItems:'center'}}><Icon name="settings" size={14}/></button>
              <button onClick={()=>setUser(null)} style={{background:C.surf2,border:`1px solid ${C.border}`,borderRadius:8,padding:'6px 10px',cursor:'pointer',color:C.muted,fontSize:11}}>전환</button>
              {!isMobile&&(
                <button onClick={()=>setShowForm(true)}
                  style={{background:`linear-gradient(135deg,${userColor},${userColor}AA)`,border:'none',borderRadius:10,padding:'8px 18px',cursor:'pointer',color:'white',fontSize:13,fontWeight:700}}>
                  + 거래 추가
                </button>
              )}
            </div>
          </div>
        </div>

        {loading
          ?<div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'60vh',color:C.muted}}>불러오는 중...</div>
          :<div style={{maxWidth:1400,margin:'0 auto',padding:isMobile?'12px 14px':'20px 32px'}}>
            {/* KPI 카드 */}
            <div style={{display:'grid',gridTemplateColumns:isMobile?'repeat(3,1fr)':'repeat(6,1fr)',gap:isMobile?8:12,marginBottom:isMobile?12:20}}>
              {[
                ['income','수입',stats.income,C.income],
                ['expense','지출',stats.expense,C.expense],
                ['saving','저축',stats.saving,C.saving],
                ['card','카드',filtered.filter(t=>t.type==='지출'&&t.pay==='신용카드').reduce((s,t)=>s+t.amount,0),'#A78BFA'],
                ['cash','현금',filtered.filter(t=>t.type==='지출'&&t.pay==='현금').reduce((s,t)=>s+t.amount,0),'#FB923C'],
                ['trend','저축률',stats.income>0?Math.round(stats.saving/stats.income*100):0,C.saving,'%'],
              ].map(([icon,lb,val,cl,unit])=>(
                <div key={lb} style={{background:C.surf,borderRadius:12,border:`1px solid ${C.border}`,padding:isMobile?'10px':'14px 16px'}}>
                  <div style={{fontSize:10,color:C.muted,fontWeight:600,marginBottom:4,display:'flex',alignItems:'center',gap:4}}><Icon name={icon} size={12}/>{lb}</div>
                  <div style={{fontSize:isMobile?12:16,fontWeight:800,color:cl,letterSpacing:-0.5}}>
                    {unit?`${val}${unit}`:`₩${isMobile?fmtShort(val):fmt(val)}`}
                  </div>
                </div>
              ))}
            </div>
            {/* 콘텐츠 */}
            {isMobile?<MobileContent/>:<DesktopContent/>}
          </div>
        }

        {/* 모바일 FAB */}
        {isMobile&&(
          <button onClick={()=>setShowForm(true)}
            style={{position:'fixed',bottom:24,right:18,width:56,height:56,borderRadius:'50%',background:`linear-gradient(135deg,${userColor},${userColor}AA)`,border:'none',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:`0 8px 24px ${userColor}44`,zIndex:100,fontSize:28,color:'white',cursor:'pointer'}}>+</button>
        )}

        {/* 거래 입력 모달 */}
        {showForm&&(
          <div onClick={e=>{if(e.target===e.currentTarget)setShowForm(false);}}
            style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.75)',zIndex:200,display:'flex',alignItems:isMobile?'flex-end':'center',justifyContent:'center',backdropFilter:'blur(4px)'}}>
            <div className={isMobile?'modal':''}
              style={{background:C.surf,borderRadius:isMobile?'22px 22px 0 0':'20px',padding:'24px 20px 36px',width:'100%',maxWidth:480,border:`1px solid ${C.border}`}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
                <div><div style={{fontSize:15,fontWeight:800}}>거래 추가</div><div style={{fontSize:11,color:userColor,marginTop:2}}>{userName} 기록</div></div>
                <button onClick={()=>setShowForm(false)} style={{background:C.surf2,border:'none',borderRadius:8,padding:'5px 9px',fontSize:16,color:C.muted,cursor:'pointer'}}>✕</button>
              </div>
              <div style={{display:'flex',gap:6,marginBottom:12}}>
                {['수입','지출','저축/투자'].map(t=>(
                  <button key={t} onClick={()=>setForm(f=>({...f,type:t,category:(cats[t]||[])[0]||''}))}
                    style={{flex:1,padding:'9px 4px',borderRadius:10,border:`2px solid ${form.type===t?TYPE_C[t]:C.border}`,background:form.type===t?TYPE_C[t]+'22':'transparent',color:form.type===t?TYPE_C[t]:C.muted,fontSize:12,fontWeight:700,cursor:'pointer'}}>
                    {t}
                  </button>
                ))}
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:10}}>
                <div>
                  <div style={{fontSize:11,color:C.muted,marginBottom:4,fontWeight:600}}>날짜</div>
                  <input type="date" value={form.date} onChange={e=>setForm(f=>({...f,date:e.target.value}))}
                    style={{width:'100%',background:C.surf2,border:`1px solid ${C.border}`,borderRadius:10,padding:'10px',color:C.text,fontSize:13}}/>
                </div>
                <div>
                  <div style={{fontSize:11,color:C.muted,marginBottom:4,fontWeight:600}}>카테고리</div>
                  <select value={form.category} onChange={e=>setForm(f=>({...f,category:e.target.value}))}
                    style={{width:'100%',background:C.surf2,border:`1px solid ${C.border}`,borderRadius:10,padding:'10px',color:C.text,fontSize:13,cursor:'pointer'}}>
                    {(cats[form.type]||[]).map(c=><option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div style={{marginBottom:10}}>
                <div style={{fontSize:11,color:C.muted,marginBottom:4,fontWeight:600}}>내용</div>
                <input placeholder="거래 내용을 입력하세요" value={form.desc} onChange={e=>setForm(f=>({...f,desc:e.target.value}))}
                  style={{width:'100%',background:C.surf2,border:`1px solid ${C.border}`,borderRadius:10,padding:'10px 12px',color:C.text,fontSize:13}}/>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:16}}>
                <div>
                  <div style={{fontSize:11,color:C.muted,marginBottom:4,fontWeight:600}}>금액 (원)</div>
                  <input type="number" placeholder="0" value={form.amount} onChange={e=>setForm(f=>({...f,amount:e.target.value}))}
                    style={{width:'100%',background:C.surf2,border:`1px solid ${C.border}`,borderRadius:10,padding:'10px 12px',color:C.text,fontSize:13}}/>
                </div>
                <div>
                  <div style={{fontSize:11,color:C.muted,marginBottom:4,fontWeight:600}}>결제수단</div>
                  <select value={form.pay} onChange={e=>setForm(f=>({...f,pay:e.target.value}))}
                    style={{width:'100%',background:C.surf2,border:`1px solid ${C.border}`,borderRadius:10,padding:'10px',color:C.text,fontSize:13,cursor:'pointer'}}>
                    {pays.map(p=><option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>
              <button onClick={addTxn} disabled={!form.desc||!form.amount||saving2}
                style={{width:'100%',padding:13,borderRadius:12,background:form.desc&&form.amount?`linear-gradient(135deg,${userColor},${userColor}BB)`:'#2A3050',border:'none',color:'white',fontSize:14,fontWeight:800,cursor:form.desc&&form.amount?'pointer':'not-allowed'}}>
                {saving2?'저장 중...':'✓  추가하기'}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
