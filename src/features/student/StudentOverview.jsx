import React from 'react';
import CourseCard from '../courses/CourseCard.jsx';
import CourseArt from '../../components/CourseArt.jsx';
import {PageHeading,SectionHeading} from '../portal/PortalUI.jsx';
import {formatDate} from '../../services/portalData.js';
export default function StudentOverview({academy:a}){
 const selected=a.courses.filter(c=>a.enrolled.includes(c.id));
 const sessions=a.batches.filter(b=>a.bookings.includes(b.id));
 const primary=selected[0]||a.published[0];
 const topics=selected.flatMap(c=>c.topics.map((_,i)=>c.id+':'+i));
 const reviewed=topics.filter(id=>a.done.includes(id)).length;
 const pct=topics.length?Math.round(reviewed/topics.length*100):0;
 return <div className="learner-overview"><PageHeading title="My learning" description="Your courses, upcoming classes and learning progress."/><div className="learner-grid">
 <section className="learner-main">
 {primary&&<article className="learning-focus"><div className="learning-focus-image"><CourseArt design={primary.design}/></div><div className="learning-focus-body"><div className="focus-label">{selected.length?'Continue learning':'Start with a course'}</div><h2>{primary.bn||primary.title}</h2><p>{primary.description}</p><div className="focus-meta">{primary.level} · {primary.lessons} planned lessons</div><a className="button" href={selected.length?'#/student/learn/'+primary.id:'#/student/course/'+primary.id}>{selected.length?'Continue course':'Explore course'}</a></div></article>}
 <SectionHeading title="Your courses"><a href="#/student/learning" className="text-link">My courses</a></SectionHeading>
 {selected.length?<div className="portal-course-grid">{selected.map(c=><CourseCard key={c.id} course={c} detailBase="student/learn"/>)}</div>:<div className="portal-panel learner-empty"><h3>Save your first course</h3><p>Explore training courses and choose a skill to work on.</p><a href="#/student/courses" className="secondary-button">Browse catalogue</a></div>}
 <section className="lab-shortcut"><div><h3>Circuit practice</h3><p>Sketch a circuit using the electronic component library.</p></div><a href="#/student/board" className="secondary-button">Open circuit lab</a></section>
 </section>
 <aside className="learner-aside">
 <div className="portal-panel progress-panel"><h2>Learning progress</h2><div className="progress-value"><strong>{pct}%</strong><span>{topics.length?reviewed+" of "+topics.length+" topics reviewed":"No topics started yet"}</span></div><progress aria-label="Topic review progress" max="100" value={pct}/><dl className="progress-list"><div><dt>Saved courses</dt><dd>{selected.length}</dd></div><div><dt>Reviewed topics</dt><dd>{reviewed}</dd></div><div><dt>Booked workshops</dt><dd>{sessions.length}</dd></div></dl></div>
 <section className="portal-panel agenda-panel"><SectionHeading title="Your schedule"/>{sessions.length?sessions.map(b=><div className="schedule-item" key={b.id}><strong>{b.title}</strong><small>{formatDate(b.date)} (BD time)</small></div>):<div className="agenda-empty"><h3>No upcoming bookings</h3><p>Reserve a seat in a published workshop to add it to your schedule.</p></div>}<a href="#/student/live" className="text-link">View live classes</a></section>
 </aside></div></div>
}
