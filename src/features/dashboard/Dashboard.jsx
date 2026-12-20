import React from 'react';
import CourseCard from '../courses/CourseCard.jsx';
export default function Dashboard({courses,enrolled}){
 const selected=courses.filter(c=>enrolled.includes(c.id));
 return <main className="container section"><span className="eyebrow">Student space</span><h1>My learning</h1><p className="lead">Keep track of the courses you want to learn.</p><div className="notice">You are viewing a local demo. Firebase login and verified enrollment are not connected yet.</div><div className="dashboard-stats"><div className="panel"><span>Saved courses</span><h2>{selected.length}</h2></div><div className="panel"><span>Live classes booked</span><h2>0</h2></div><div className="panel"><span>Completed lessons</span><h2>0</h2></div></div><h2>Your courses</h2>{selected.length?<div className="course-grid">{selected.map(c=><CourseCard key={c.id} course={c}/>)}</div>:<div className="empty"><h3>Start learning something new</h3><p>Save a course from the catalogue to see it here.</p><a className="button" href="#/courses">Explore courses</a></div>}</main>
}
