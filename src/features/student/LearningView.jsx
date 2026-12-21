import React,{useState} from 'react';
import {PageHeading,Empty} from '../portal/PortalUI.jsx';

export default function LearningView({course,academy:a}){
 const [index,setIndex]=useState(()=>Math.max(0,course?.topics.findIndex((_,i)=>!a.done.includes(course.id+":"+i))??0));
 if(!course||!a.enrolled.includes(course.id))return <Empty title="Save this course first"><a href="#/student/courses" className="button">Browse courses</a></Empty>;
 const topic=course.topics[index],key=course.id+":"+index;
 return <><PageHeading title={course.title} description="Course workspace · demo content"><a href="#/student/learning" className="text-link">My courses</a></PageHeading><div className="lesson-layout"><div className="portal-panel"><div className="lesson-screen"><div className="lesson-screen-icon">▷</div><h2>{topic||'Curriculum pending'}</h2><p>Lesson video hasn't been uploaded yet.</p></div><h2>{topic||course.title}</h2><p>{course.description}</p>{topic&&<button className="button" onClick={()=>a.toggleDone(key)}>{a.done.includes(key)?'Undo reviewed status':'Mark topic reviewed'}</button>}</div><aside className="portal-panel"><h3>Course topics</h3><p>{course.topics.filter((_,i)=>a.done.includes(course.id+":"+i)).length} of {course.topics.length} reviewed</p><progress aria-label="Topic review progress" max={Math.max(1,course.topics.length)} value={course.topics.filter((_,i)=>a.done.includes(course.id+":"+i)).length}/>{course.topics.map((t,i)=><button key={i} className={'lesson-nav '+(index===i?'active':'')} onClick={()=>setIndex(i)}><span>{a.done.includes(course.id+':'+i)?'✓':'▷'}</span>{t}</button>)}</aside></div></>
}
