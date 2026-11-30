// @refresh reset
import {useState,useEffect,useRef} from 'react';import{Bell,Droplet,ClipboardPlus,FileText,CalendarDays,ArrowUpRight,Clock,ChevronRight,User,HeartPulse,RotateCcw,Info,Check}from'lucide-react';import{Shell,Card,Button,Header,Badge,Success}from'./components/UI';import{ReportsHome,categories,Selection,Preview,Explainer,InsulinHistory}from'./pages/Reports';import{initialData,loadData,STORAGE_KEY,validateReadingFields,validateDose,recordDose,recordReading}from'./lib/model.js';import type{Data,Category,Dose,Reading}from'./lib/types';
const format=(date:string)=>new Date(date).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'});const localNow=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)};
export default function App(){const[data,setData]=useState<Data>(()=>loadData(localStorage));const[screen,setScreen]=useState('today');const[trail,setTrail]=useState<string[]>([]);const[selectedDose,setSelectedDose]=useState('noon');const[doseValue,setDoseValue]=useState('6');const[doseError,setDoseError]=useState('');const[value,setValue]=useState('');const[date,setDate]=useState(localNow);const[error,setError]=useState('');const[glucoseErrors,setGlucoseErrors]=useState({value:'',date:''});const[saved,setSaved]=useState<Reading|null>(null);const[selected,setSelected]=useState<Category[]>(categories);const[reset,setReset]=useState(false);const[storageError,setStorageError]=useState(false);const content=useRef<HTMLElement>(null);const dialog=useRef<HTMLDialogElement>(null);
useEffect(()=>{try{localStorage.setItem(STORAGE_KEY,JSON.stringify(data));setStorageError(false)}catch{setStorageError(true)}},[data]);useEffect(()=>{content.current?.scrollTo(0,0);content.current?.focus()},[screen]);useEffect(()=>{if(reset)dialog.current?.showModal();else dialog.current?.close()},[reset]);
function go(s:string){
  if(s===screen)return;
  setTrail(['today','schedule','reports','profile'].includes(s)?[]:[...trail,screen]);
  setScreen(s);
  setError('');
  if(s==='glucose'&&screen!=='glucose-history'){
    setGlucoseErrors({value:'',date:''});
    if(!value)setDate(localNow());
  }
}
function back(){
  setScreen(trail.at(-1)||'today');
  setTrail(t=>t.slice(0,-1));
  setError('');
}
function log(d:Dose){
  setSelectedDose(d.id);
  setDoseValue(String(d.units));
  setDoseError('');
  go('dose');
}
const dose=data.doses.find(d=>d.id===selectedDose)!;const next=data.doses.find(d=>d.status!=='Taken');const readings=[...data.readings].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));const latest=readings[0];
function save(){
  const errors=validateReadingFields(value,date);
  setGlucoseErrors(errors);
  if(errors.value||errors.date){
    document.getElementById(errors.value?'glucose':'measurement-date')?.focus();
    return;
  }
  const reading={id:crypto.randomUUID(),value:Number(value),date};
  setData(current=>recordReading(current,reading));
  setSaved(reading);
  setValue('');
  setDate(localNow());
}
const active=['today'].includes(screen)?'today':['schedule','dose','dose-saved','insulin-history'].includes(screen)?'schedule':screen==='profile'?'profile':['glucose','glucose-history'].includes(screen)?'today':'reports';
function rows(list:Reading[]){return <div className="reading-list">{list.map(r=><div className={'reading-row '+(r.id===saved?.id?'just-saved':'')} key={r.id}><span><strong>{r.value}</strong> <small>mmol/L</small></span><span className="reading-date"><time dateTime={r.date}>{format(r.date)}</time>{r.id===saved?.id&&<small>Just saved</small>}</span></div>)}</div>}
return <Shell active={active} go={go}><main ref={content} tabIndex={-1} className="content"><div key={screen} className="screen-enter">{storageError&&<p role="alert" className="error">Browser storage is unavailable. Changes will last for this session only.</p>}
{screen==='today'&&<><div className="greeting">Welcome back, Alex </div><p className="small-label">Version 2 · Fictional test scenario</p><div className="title-row"><h1>Today</h1><button className="icon-button" aria-label="View dose reminders" onClick={()=>go('schedule')}><Bell size={23}/><span className="notification-dot"/></button></div><Card className="next-dose"><div className="card-top"><span className="card-label">Next Scheduled Injection</span><Badge status={next?.status||'Taken'}/></div>{next?<><div className="dose-time">{next.time}</div><p className="dose-description">{next.name} <span>· {next.units} units</span></p><Button onClick={()=>log(next)}>Record Injection <ArrowUpRight size={17}/></Button></>:<><h2>All doses recorded</h2><Button onClick={()=>go('insulin-history')}>View Insulin History</Button></>}</Card><Card className="latest-card"><div className="card-top"><h2>Latest Glucose Reading</h2><Droplet className="coral" size={25}/></div>{latest?<><div className="glucose-value">{latest.value} <span>mmol/L</span></div><p className="small-label">{format(latest.date)}</p></>:<p>No readings yet.</p>}</Card><div className="quick-actions"><button onClick={()=>go('glucose')}><ClipboardPlus size={29}/><span>Record Glucose Reading</span><ArrowUpRight size={14}/></button><button onClick={()=>go('reports')}><FileText size={29}/><span>Doctor Summary</span><ArrowUpRight size={14}/></button></div></>}
{screen==='schedule'&&<><Header title="Insulin Schedule"/><div className="schedule-date"><CalendarDays size={18}/><strong>Wednesday, November 4</strong><span>2026</span></div>{data.doses.map(d=><Card key={d.id} className={'dose-card '+(d.status==='Due'?'due-card':'')}><div className="card-top"><span className="small-label"><Clock size={13}/>{d.time}</span><Badge status={d.status}/></div><h2>{d.name}</h2><p>{d.units} units</p>{d.status!=='Taken'&&<Button secondary={d.status!=='Due'} onClick={()=>log(d)}>Record Injection <ChevronRight size={16}/></Button>}</Card>)}<button className="text-link" onClick={()=>go('insulin-history')}>View Insulin History <ChevronRight size={16}/></button></>}
{screen==='dose'&&<><Header title="Record Injection" back={back}/><Card className={'dose-review '+(doseError?'dose-invalid':'')}><div className="review-icon"><HeartPulse size={40}/></div><span className="section-caption">SELECTED SCHEDULED INJECTION</span><h2>{dose.name}</h2><label className="field-label" htmlFor="dose-value">Dosage</label><div className={'dose-entry '+(doseError?'invalid':'')}><input id="dose-value" inputMode="decimal" value={doseValue} onChange={e=>{setDoseValue(e.target.value);if(doseError)setDoseError(validateDose(e.target.value,dose.units))}} onBlur={()=>setDoseError(validateDose(doseValue,dose.units))} aria-invalid={!!doseError} aria-describedby={doseError?'dose-error dose-expected':'dose-expected'}/><span>units</span></div><p id="dose-expected" className="small-label">Scheduled dose: {dose.units} units</p>{doseError&&<p id="dose-error" className="error dose-error" role="alert"><Info size={16}/><span>{doseError}</span></p>}<div className="detail-row"><span>Scheduled time</span><strong>{dose.time}</strong></div></Card><div className="info-note"><Info size={19}/><span>Confirm only after you have completed this injection.</span></div><Button disabled={dose.status==='Taken'} onClick={()=>{const message=validateDose(doseValue,dose.units);setDoseError(message);if(message){document.getElementById('dose-value')?.focus();return}setData(d=>recordDose(d,dose.id,new Date().toISOString()));go('dose-saved')}}>{dose.status==='Taken'?'Already Recorded':'Confirm Injection'}</Button><Button secondary onClick={back}>Cancel</Button></>}
{screen==='dose-saved'&&<Success title="Dose Recorded"><Card><h2>{dose.name}</h2><div className="confirmation-value">{dose.units} <span>units</span></div><p>Scheduled {dose.time}</p>{dose.completed&&<p>Recorded {format(dose.completed)}</p>}<Badge status="Taken"/></Card><Button onClick={()=>go('schedule')}>Return to Schedule</Button><Button secondary onClick={()=>go('insulin-history')}>View Insulin History</Button></Success>}
{screen==='glucose'&&<>
  <Header title="Record Glucose Reading" back={back}/>
  {saved&&<p className="save-feedback" role="status"><Check size={18}/> Reading saved · {saved.value} mmol/L</p>}
  <form onSubmit={e=>{e.preventDefault();save()}} noValidate>
    <label className="field-label" htmlFor="glucose">Glucose value (mmol/L)</label>
    <div className={'glucose-input '+(glucoseErrors.value?'invalid':'')}>
      <input id="glucose" inputMode="decimal" value={value}
        onChange={e=>{setValue(e.target.value);setGlucoseErrors(errors=>({...errors,value:''}))}}
        aria-invalid={!!glucoseErrors.value} aria-describedby={glucoseErrors.value?'glucose-error glucose-units':'glucose-units'}/>
      <span>mmol/L</span><Droplet size={22} className="coral"/>
    </div>
    {glucoseErrors.value&&<p id="glucose-error" className="error" role="alert">{glucoseErrors.value}</p>}
    <p id="glucose-units" className="help-text">Enter the number shown on your meter in mmol/L, for example 6.2.</p>
    <label className="field-label" htmlFor="measurement-date">Date and time</label>
    <input className="datetime" id="measurement-date" type="datetime-local" value={date}
      onChange={e=>{setDate(e.target.value);setGlucoseErrors(errors=>({...errors,date:''}))}}
      aria-invalid={!!glucoseErrors.date} aria-describedby={glucoseErrors.date?'date-error':undefined}/>
    {glucoseErrors.date&&<p id="date-error" className="error" role="alert">{glucoseErrors.date}</p>}
    <button type="submit" className="button">Save Reading <Check size={17}/></button>
  </form>
  <div className="section-heading"><h2>Recent Readings</h2></div>
  {rows(saved?[saved,...readings.filter(r=>r.id!==saved.id).slice(0,2)]:readings.slice(0,3))}
  <button className="text-link" onClick={()=>go('glucose-history')}>View All Glucose History <ChevronRight size={16}/></button>
</>}
{screen==='reports'&&<>
  <Selection selected={selected} setSelected={s=>{setSelected(s);setError('')}} error={error}
    generate={()=>selected.length?go('preview'):setError('Select at least one type of information.')}/>
  <ReportsHome go={go}/>
</>}
{screen==='preview'&&<Preview data={data} selected={selected} back={back} format={format}/>}
{screen==='explainer'&&<Explainer back={back}/>}{screen==='insulin-history'&&<InsulinHistory data={data} format={format} back={back}/>}
{screen==='history'&&<><Header title="History & Trends" back={back}/><Button onClick={()=>go('glucose-history')}><Droplet size={19}/>Glucose History & Trends</Button><Button secondary onClick={()=>go('insulin-history')}><CalendarDays size={19}/>Insulin History</Button></>}
{screen==='glucose-history'&&<><Header title="Glucose History" back={back}/>{latest?<><Card><div className="card-top"><h2>Latest reading</h2><Droplet className="coral" size={23}/></div><div className="glucose-value">{latest.value} <span>mmol/L</span></div><p className="small-label">{format(latest.date)}</p></Card><Card><h2>Recent trend</h2><Trend readings={readings}/><p className="small-label">Oldest → newest · mmol/L</p></Card><div className="section-heading"><h2>All Measurements</h2><span>{readings.length} entries</span></div>{rows(readings)}</>:<Card>No readings yet. Add your first measurement to see your history.</Card>}<Button onClick={()=>go('glucose')}>Record Glucose Reading</Button></>}
{screen==='profile'&&<><Header title="Profile"/><Card className="profile-card"><div className="avatar"><User size={36}/></div><h2>Alex Morgan</h2><p>Type 1 Diabetes</p></Card><Card><h2>Personal information</h2><div className="detail-row"><span>Age</span><strong>35 years</strong></div><div className="detail-row"><span>Preferred unit</span><strong>mmol/L</strong></div></Card><Card><h2>About GlucoCare</h2><p>Phase 3 · Version 2 · Educational demonstration. All patient information is fictional. Do not enter real health information or use this website for treatment decisions.</p><p>Track your insulin, glucose readings, and medical information in one place.</p></Card><Button secondary onClick={()=>setReset(true)}><RotateCcw size={17}/>Restore Initial Data</Button></>}
</div></main><dialog ref={dialog} onCancel={()=>setReset(false)} onClick={e=>{if(e.target===e.currentTarget)setReset(false)}}><div className="modal-content"><div className="review-icon"><RotateCcw size={25}/></div><h2>Restore initial data?</h2><p>Your added entries will be removed and the original records restored. This cannot be undone.</p><Button onClick={()=>{setData(initialData());setSelected(categories);setValue('');setDate(localNow());setSaved(null);setGlucoseErrors({value:'',date:''});setError('');setDoseError('');setTrail([]);setReset(false);setScreen('today')}}>Restore Initial Data</Button><Button secondary onClick={()=>setReset(false)}>Keep My Entries</Button></div></dialog></Shell>}
function Trend({readings}:{readings:Reading[]}){const list=readings.slice(0,10).reverse();const values=list.map(r=>r.value);const min=Math.min(...values)-1,max=Math.max(...values)+1;const points=values.map((v,i)=>[20+i*260/Math.max(1,values.length-1),110-(v-min)/(max-min)*85]);return <svg className="trend" viewBox="0 0 300 140" role="img" aria-label={'Glucose trend, oldest to newest: '+values.join(', ')+' mmol/L'}><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#abdcd1" stopOpacity=".5"/><stop offset="1" stopColor="#abdcd1" stopOpacity="0"/></linearGradient></defs>{[30,70,110].map(y=><line key={y} x1="15" x2="285" y1={y} y2={y} stroke="#e2eeeb" strokeDasharray="4 4"/>)}<polygon points={`20,120 ${points.map(p=>p.join(',')).join(' ')} ${points.at(-1)![0]},120`} fill="url(#area)"/><polyline points={points.map(p=>p.join(',')).join(' ')} fill="none" stroke="#087669" strokeWidth="2.5" strokeLinejoin="round"/>{points.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="4" fill="#087669" stroke="white" strokeWidth="2"/><text x={x} y={y-10} textAnchor="middle" fill="#526b66" fontSize="10">{values[i]}</text></g>)}</svg>}
