import React from 'react';
import {Brand} from '../../components/Header.jsx';
import {useDemoUser} from '../../hooks/useDemoUser.js';
const menus={
 student:[['dashboard','My learning'],['student/courses','Explore courses'],['student/learning','My courses'],['student/live','Live classes'],['student/board','Circuit lab']],
 instructor:[['instructor','Teaching studio'],['instructor/courses','Courses'],['instructor/batches','Live batches'],['instructor/students','Students'],['instructor/classroom','Classroom'],['instructor/board','Circuit whiteboard']]
};
export default function PortalShell({role,route,children}){
 const [user,_,signOut]=useDemoUser();
 const instructor=role==='instructor';
 const navRoute=route.startsWith('student/course/')?'student/courses':route.startsWith('student/learn/')?'student/learning':route;
 const active=menus[role].filter(([r])=>r===navRoute||navRoute.startsWith(r+'/')).sort((a,b)=>b[0].length-a[0].length)[0];
 const doSignOut=e=>{e.preventDefault();signOut();location.hash='#/welcome'};
 return <div className={'portal-shell '+role}><aside className="portal-sidebar"><Brand/><div className="workspace-context"><span className="workspace-avatar">{user?.name?user.name.charAt(0):instructor?'P':'S'}</span><div><strong>{user?.name||(instructor?'Pabon Maker':'Student account')}</strong><small>{instructor?'Instructor studio':'Learning workspace'}</small></div></div><nav className="portal-nav" aria-label={role+' navigation'}>{menus[role].map(([r,label],i)=><a key={r} className={active?.[0]===r?'active':''} href={'#/'+r}><span className={'nav-mark nav-'+i} aria-hidden="true"/>{label}</a>)}</nav><div className="sidebar-end"><a href="#/home">Public website</a><a href="#/welcome" onClick={doSignOut}>Sign out</a><div className="demo-status">Local demo · active session</div></div></aside>
 <div className="portal-main"><header className="portal-top"><span className="portal-crumb">{instructor?'Instructor':'Student'} <span>/</span> {active?.[1]||'Workspace'}</span><div className="preview-role"><span>Preview as</span><div className="role-tabs" aria-label="Preview role"><a className={!instructor?'active':''} href="#/dashboard">Student</a><a className={instructor?'active':''} href="#/instructor">Instructor</a></div></div></header><div className="portal-content">{children}</div></div></div>
}
