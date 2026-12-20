import React,{useEffect,useRef,useState}from 'react';
import {Brand}from './Header.jsx';
import {useDemoUser}from '../hooks/useDemoUser.js';

function Reveal({delay=0,children,className=''}){
 const ref=useRef(null);
 const [show,setShow]=useState(false);
 useEffect(()=>{
  const el=ref.current;
  if(!el||!('IntersectionObserver'in window)){setShow(true);return;}
  const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setShow(true);io.disconnect();}},{threshold:.15,rootMargin:'0px 0px -40px 0px'});
  io.observe(el);
  return()=>io.disconnect();
 },[]);
 return <div ref={ref} className={'reveal'+(show?' is-in':'')+' '+className} style={delay?{'--rv-delay':delay+'ms'}:undefined}>{children}</div>;
}

export default function Welcome(){
 const videoSrc=import.meta.env.VITE_WELCOME_VIDEO_URL||'';
 const mediaRef=useRef(null);
 const [user,signIn]=useDemoUser();
 const [tab,setTab]=useState('signin');
 const [role,setRole]=useState('student');
 const [name,setName]=useState('');
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [status,setStatus]=useState(null);

 useEffect(()=>{
  const media=mediaRef.current;
  if(!media)return;
  let raf=0;
  const set=()=>{
   const y=Math.min(window.scrollY,window.innerHeight);
   media.style.transform=`translate3d(0,${y*.28}px,0) scale(${1.04+y*.00012})`;
  };
  const onScroll=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(set);};
  window.addEventListener('scroll',onScroll,{passive:true});
  set();
  return()=>{window.removeEventListener('scroll',onScroll);cancelAnimationFrame(raf);};
 },[]);

 const submit=e=>{
  e.preventDefault();
  signIn({name:name||(role==='instructor'?'Pabon Maker':'Guest Student'),role,email});
  setStatus('ok');
  setTimeout(()=>{location.hash=role==='student'?'/dashboard':'/instructor';},900);
 };

 const skip=r=>{
  signIn({name:r==='instructor'?'Pabon Maker':'Guest Student',role:r,email:'guest@example.com'});
  location.hash=r==='student'?'#/dashboard':'#/instructor';
 };

 return <main className="welcome">
  <div className={'welcome-media'+(videoSrc?'':' is-image')} aria-hidden="true">
   <div className="welcome-media-parallax" ref={mediaRef}>
    {videoSrc
     ?<video className="welcome-media-bg" src={videoSrc} autoPlay muted loop playsInline poster="/images/workshop.webp"/>
     :<img className="welcome-media-bg" src="/images/workshop.webp" alt=""/>}
   </div>
   <div className="welcome-scrim"/>
  </div>

  <div className="welcome-frame welcome-hero-frame">
   <div className="welcome-brand welcome-enter" style={{animationDelay:'.05s'}}><Brand/></div>
   <div className="welcome-content">
    <div className="hero-category welcome-enter" style={{animationDelay:'.15s'}}><span/>Practical electronics academy</div>
    <h1 className="welcome-enter" style={{animationDelay:'.25s'}}>Welcome to Pabon Maker Academy</h1>
    <p className="welcome-bn welcome-enter" lang="bn" style={{animationDelay:'.35s'}}>স্বাগতম · হাতে-কলমে ইলেকট্রনিক্স রিপেয়ারিং শিখুন</p>
    <p className="welcome-copy welcome-enter" style={{animationDelay:'.45s'}}>Scroll down and sign in to continue — students enter the learning portal, instructors open the teaching studio.</p>
    <div className="scroll-cue welcome-enter" style={{animationDelay:'.6s'}}><a href="#welcome-sign"><span>Scroll down to sign in</span><i aria-hidden="true">⌄</i></a></div>
   </div>
  </div>

  <section className="welcome-sign" id="welcome-sign">
   <div className="sign-shade" aria-hidden="true"/>
   <div className="sign-frame">
    <Reveal className="sign-pitch">
     <div className="sign-eyebrow">Member access</div>
     <h2>Sign in to continue learning</h2>
     <p lang="bn">স্বাগতম · আপনার হাতে-কলমে শেখার যাত্রা শুরু করুন</p>
     <p className="sign-copy">One workspace for students and instructors — saved courses, live classes, circuit lab and teaching tools, all in your browser.</p>
     <ul className="sign-features">
      <li><i aria-hidden="true">✓</i>Live classes &amp; saved courses</li>
      <li><i aria-hidden="true">✓</i>Hands-on circuit lab</li>
      <li><i aria-hidden="true">✓</i>Progress kept on this device</li>
     </ul>
    </Reveal>
    <Reveal delay={120} className="sign-card-wrap">
     <div className="sign-card">
      <div className="sign-tabs" role="tablist">
       <button type="button" role="tab" aria-selected={tab==='signin'} className={tab==='signin'?'active':''} onClick={()=>{setTab('signin');setStatus(null);}}>Sign in</button>
       <button type="button" role="tab" aria-selected={tab==='signup'} className={tab==='signup'?'active':''} onClick={()=>{setTab('signup');setStatus(null);}}>Sign up</button>
       <span className="sign-tab-slide" aria-hidden="true" data-tab={tab}/>
      </div>
      <div className="sign-roles" role="group" aria-label="Choose role">
       <button type="button" className={role==='student'?'active':''} onClick={()=>setRole('student')}>
        <span className="role-icon small" aria-hidden="true">S</span>
        <span><strong>Student</strong><small>Learning portal</small></span>
       </button>
       <button type="button" className={role==='instructor'?'active':''} onClick={()=>setRole('instructor')}>
        <span className="role-icon small pm" aria-hidden="true">PM</span>
        <span><strong>Instructor</strong><small>Teaching studio</small></span>
       </button>
      </div>
      <form onSubmit={submit} noValidate>
       {tab==='signup'&&<label className="field">
        <span>Name <em lang="bn">নাম</em></span>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name" required/>
       </label>}
       <label className="field">
        <span>Email <em lang="bn">ইমেইল</em></span>
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/>
       </label>
       <label className="field">
        <span>Password <em lang="bn">পাসওয়ার্ড</em></span>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" required/>
       </label>
       <button className="sign-submit" type="submit">{status==='ok'?'Opening '+role+' portal…':(tab==='signin'?'Sign in to continue':'Create account')}</button>
       {status==='ok'&&<p className="sign-status" role="status">Redirecting to your {role} workspace…</p>}
      </form>
      <div className="sign-alt">
       <button type="button" className="button ghost small" onClick={()=>skip(role)}>Skip — continue as guest</button>
      </div>
      <p className="fineprint">Local demo · not signed in — forms open the workspace without creating an account.</p>
     </div>
    </Reveal>
   </div>
  </section>

  <div className="welcome-tail">
   <div className="welcome-frame tail-frame">
    <Reveal className="welcome-foot-reveal">
     <div className="welcome-foot">
      <a className="button ghost" href="#/home">Browse public site</a>
      <a className="text-link light" href="#/courses">or explore courses first</a>
     </div>
    </Reveal>
    <p className="fineprint">Pabon Maker Academy · practical electronics, hands-on</p>
   </div>
  </div>
 </main>;
}
