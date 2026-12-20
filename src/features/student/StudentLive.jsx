import React from 'react';
import {PageHeading,Empty} from '../portal/PortalUI.jsx';
import {formatDate} from '../../services/portalData.js';
export default function StudentLive({academy:a}){
 const batches=a.batches.filter(b=>b.status==='published');
 return <><PageHeading title="Live classes" description="Find an upcoming workshop and save a demo reservation."/><div className="workshop-grid">{batches.map(b=>{const booked=a.bookings.includes(b.id);return <article className="portal-panel workshop-card" key={b.id}><span className="pill">Upcoming workshop</span><h2>{b.title}</h2><p>{a.courses.find(c=>c.id===b.courseId)?.title||'Training course'}</p><div className="schedule-item"><strong>{formatDate(b.date)}</strong><small>Bangladesh time · Capacity {b.capacity}</small></div><p>{b.description}</p><button className="button wide" disabled={booked} onClick={()=>a.book(b.id)}>{booked?'Demo seat reserved':'Reserve demo seat'}</button></article>})}</div>{!batches.length&&<Empty title="No upcoming workshops yet" description="Published batches appear here when the instructor schedules a session."/>}<p className="fineprint">Demo reservations do not guarantee admission or provide live video access.</p></>
}
