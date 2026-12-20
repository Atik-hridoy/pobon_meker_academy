import React from 'react';
import {PageHeading,Status,Empty} from '../portal/PortalUI.jsx';
import {formatDate} from '../../services/portalData.js';
export default function ManageBatches({academy:a}){
 return <><PageHeading title="Live batches" description="Schedule workshops and manage student registration."><a className="button" href="#/instructor/batches/new">+ Schedule batch</a></PageHeading><div className="portal-panel">{a.batches.map(b=><div className="course-manage-row" key={b.id}><span className="row-icon">◉</span><div className="manage-title"><strong>{b.title}</strong><small>{formatDate(b.date)} · {a.bookings.includes(b.id)?1:0} demo booking / {b.capacity} seats</small></div><Status status={b.status}/><div className="action-group"><a className="secondary-button" href={'#/instructor/batches/edit/'+b.id}>Edit</a><button className="secondary-button" onClick={()=>a.toggleBatch(b.id)}>{b.status==='published'?'Unpublish':'Publish'}</button></div></div>)}{!a.batches.length&&<Empty title="No batches scheduled" description="Create your first live batch. Students will see it after publication."/>}</div></>
}
