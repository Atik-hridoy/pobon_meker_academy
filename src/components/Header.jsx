import React from 'react';
export function Brand(){return <a className="brand" href="#/home" aria-label="Pabon Maker Academy home"><img className="brand-icon" src="/images/logo/pabon-logo.svg" alt="" width="48" height="48"/><span>Pabon<span className="brand-accent"> Maker</span><small>ACADEMY</small></span></a>}
export default function Header({route}){
 const nav=[['home','Home'],['courses','Courses'],['live','Live classes'],['board','Circuit lab']];
 return <header className="header"><div className="container header-inner"><Brand/><nav aria-label="Main navigation">{nav.map(([id,label])=><a key={id} className={route===id?'active':''} href={'#/'+id}>{label}</a>)}</nav><div className="header-actions"><a className="instructor-link" href="#/instructor">Teach</a><a className="button small" href="#/dashboard">My learning</a></div></div></header>;
}
