import React from 'react';
import {PageHeading} from '../portal/PortalUI.jsx';
import {formatDate} from '../../services/portalData.js';
export default function Classroom({academy:a}){
 return <><PageHeading title="Teaching classroom" description="Prepare a class or open your interactive teaching board."/><div className="lesson-layout"><div className="portal-panel"><div className="lesson-screen"><div className="lesson-screen-icon">◉</div><h2>Live classroom preview</h2><p>Camera, microphone and student video are not connected.</p></div><h3>Teaching tools</h3><a href="#/instructor/board" className="button">Open circuit whiteboard</a></div><aside className="portal-panel"><h3>Scheduled sessions</h3>{a.batches.length?a.batches.map(b=><div className="schedule-item" key={b.id}><strong>{b.title}</strong><small>{formatDate(b.date)} · {b.status}</small></div>):<p>No sessions scheduled.</p>}<a href="#/instructor/batches/new" className="text-link">Schedule a class</a></aside></div></>
}
