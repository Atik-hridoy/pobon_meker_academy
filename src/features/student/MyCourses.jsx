import React from 'react';
import CourseArt from '../../components/CourseArt.jsx';
import {PageHeading,Empty} from '../portal/PortalUI.jsx';
export default function MyCourses({academy:a}){
 const courses=a.courses.filter(c=>a.enrolled.includes(c.id));
 return <><PageHeading title="My courses" description="Review your course topics and track your learning."/><div className="learning-grid">{courses.map(c=>{const reviewed=c.topics.filter((_,i)=>a.done.includes(c.id+':'+i)).length;return <article className="learning-card" key={c.id}><CourseArt design={c.design}/><div><h3>{c.bn||c.title}</h3><p>{reviewed} of {c.topics.length} topics reviewed</p><progress max={Math.max(1,c.topics.length)} value={reviewed}/><a className="button wide" href={'#/student/learn/'+c.id}>Open course</a></div></article>})}</div>{!courses.length&&<Empty title="No saved courses yet"><a className="button" href="#/student/courses">Explore courses</a></Empty>}</>
}
