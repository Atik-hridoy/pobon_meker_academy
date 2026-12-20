import React from 'react';
import CourseArt from '../../components/CourseArt.jsx';
export default function CourseCard({course,detailBase="course"}){
 const path='#/'+detailBase+'/'+course.id;
 return <article className="course-card"><a className="art-link" href={path} aria-label={course.title}><CourseArt design={course.design}/></a><div className="course-body">
  <div className="course-meta"><span>{course.category}</span><span>{course.level}</span></div>
  <a className="course-title" href={path}>{course.bn || course.title}</a>{course.bn&&course.title!==course.bn&&<p className="course-english">{course.title}</p>}
  <p className="course-description">{course.description}</p>
  <div className="course-bottom"><span>{course.lessons} planned lessons</span><a href={path} className="text-link">View course</a></div>
 </div></article>;
}
