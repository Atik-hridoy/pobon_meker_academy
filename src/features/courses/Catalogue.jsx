import React,{useMemo,useState} from 'react';
import {categories} from '../../services/courses.js';
import CourseCard from './CourseCard.jsx';
export default function Catalogue({courses,compact=false,detailBase="course"}){
 const [category,setCategory]=useState(categories[0]);
 const [query,setQuery]=useState('');
 const filtered=useMemo(()=>courses.filter(c=>(category===categories[0]||c.category===category)&&[c.title,c.bn,c.category].join(' ').toLowerCase().includes(query.trim().toLowerCase())),[courses,category,query]);
 return <section className="container section catalogue" id="courses"><div className="section-heading"><div><h2>{compact?'Find your next skill':'Explore training courses'}</h2><p>Practical courses for beginners and experienced technicians.</p></div><div className="filters">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={c===category?'selected':''}>{c}</button>)}</div><span>{filtered.length} {filtered.length===1?'course':'courses'}</span></div><div className="course-grid">{filtered.map(c=><CourseCard key={c.id} course={c} detailBase={detailBase}/>)}</div>{!filtered.length&&<div className="empty">No courses match your search.</div>}</section>;
}
