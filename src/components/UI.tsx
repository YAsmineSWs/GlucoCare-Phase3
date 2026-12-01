import {ArrowLeft,Check,Clock,AlertCircle,Home,CalendarDays,FileText,User,HeartPulse,Syringe} from 'lucide-react';import type {ReactNode} from 'react';
export function Card({children,className=''}:{children:ReactNode;className?:string}){return <section className={'card '+className}>{children}</section>}
export function Button({children,onClick,secondary=false,disabled=false}:{children:ReactNode;onClick?:()=>void;secondary?:boolean;disabled?:boolean}){return <button type="button" disabled={disabled} onClick={onClick} className={'button '+(secondary?'secondary':'')}>{children}</button>}
export function Badge({status}:{status:string}){const Icon=status==='Taken'?Check:status==='Due'?AlertCircle:Clock;return <span className={'badge '+status.toLowerCase()}><Icon size={12}/>{status==='Taken'?'Completed':status==='Upcoming'?'Scheduled':status}</span>}
export function Header({title,back,subtitle}:{title:string;back?:()=>void;subtitle?:string}){return <header className="page-header">{back&&<button type="button" className="back icon-button" aria-label="Go back" onClick={back}><ArrowLeft size={23}/></button>}<h1>{title}</h1>{subtitle&&<p>{subtitle}</p>}</header>}
export function Success({title,children}:{title:string;children:ReactNode}){return <div className="success-view"><div className="success-icon" aria-hidden="true">
  <Syringe className="recorded-syringe" size={25}/>
  <Check className="recorded-check" size={37} strokeWidth={3}/>
</div><h1 tabIndex={-1}>{title}</h1><p role="status">{title==='Dose Recorded'?'Your insulin injection has been successfully recorded.':'Your glucose measurement has been saved.'}</p>{children}</div>}
const tabs = [
  { key: 'today', label: 'Today', Icon: Home },
  { key: 'schedule', label: 'Schedule', Icon: CalendarDays },
  { key: 'reports', label: 'Reports', Icon: FileText },
  { key: 'profile', label: 'Profile', Icon: User },
];

export function Shell({children,active,go}:{children:ReactNode;active:string;go:(screen:string)=>void}){
  return (
    <div className="workspace">
      <div className="app-shell">
        <div className="app-brand"><HeartPulse className="brand-heart" size={21} aria-hidden="true"/><span>GlucoCare</span></div>
        {children}
        <nav aria-label="Main navigation">
          {tabs.map(({key,label,Icon})=>(
            <button type="button" key={key} onClick={()=>go(key)}
              className={active===key?'active':''} aria-current={active===key?'page':undefined}>
              <Icon size={22} aria-hidden="true"/><span>{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
