import React from 'react';
export function PageHeading({title,description,children}){return <div className="portal-heading"><div><h1>{title}</h1>{description&&<p>{description}</p>}</div>{children}</div>}
export function Stats({items}){return <div className="portal-stats">{items.map(({label,value,icon,note})=><article className="metric" key={label}><div className="metric-top"><span>{label}</span><i>{icon}</i></div><strong>{value}</strong>{note&&<small>{note}</small>}</article>)}</div>}
export function SectionHeading({title,children}){return <div className="portal-section-heading"><h2>{title}</h2>{children}</div>}
export function Status({status}){return <span className={'status-label '+status}>{status==='published'?'Published':status==='draft'?'Draft':status}</span>}
export function Empty({title,description,children}){return <div className="portal-empty"><h3>{title}</h3>{description&&<p>{description}</p>}{children}</div>}
