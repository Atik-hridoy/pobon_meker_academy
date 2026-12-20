import React from 'react';
import {PageHeading,Stats,Empty} from '../portal/PortalUI.jsx';
export default function Students({academy:a}){
 return <><PageHeading title="Students" description="Review enrollment activity in this browser's demo workspace."/><Stats items={[{label:'Demo students',value:a.enrolled.length||a.bookings.length?1:0,icon:'♙'},{label:'Course saves',value:a.enrolled.length,icon:'▤'},{label:'Live reservations',value:a.bookings.length,icon:'◉'}]}/><div className="portal-panel"><h2>Enrollment activity</h2>{a.enrolled.length||a.bookings.length?<div className="manage-row"><span className="workspace-avatar">S</span><div><strong>Local demo student</strong><small>{a.courses.filter(c=>a.enrolled.includes(c.id)).map(c=>c.title).join(', ')||'Live batch reservation'}</small></div><span className="pill">Demo only</span></div>:<Empty title="No enrollments yet" description="Demo course saves and live reservations appear here."/>}</div></>
}
