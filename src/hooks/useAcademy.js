import {useLocalList} from './useLocalList.js';
import {initialCourses,uuid} from '../services/portalData.js';

// The web portal is a browser-local demo. Keep the state contract used by the
// student and instructor views in one place so the app also works without the
// optional backend API running.
export function useAcademy(){
 const [courses,setCourses]=useLocalList('pabon-catalogue-v3',initialCourses);
 const [enrolled,setEnrolled]=useLocalList('pabon-demo-enrollments');
 const [batches,setBatches]=useLocalList('pabon-batches-v3');
 const [bookings,setBookings]=useLocalList('pabon-bookings-v3');
 const [done,setDone]=useLocalList('pabon-lessons-v3');
 const enroll=id=>setEnrolled(ids=>ids.includes(id)?ids:[...ids,id]);
 const saveCourse=c=>setCourses(all=>c.id?all.map(a=>a.id===c.id?c:a):[...all,{...c,id:uuid()}]);
 const toggleCourse=id=>setCourses(all=>all.map(c=>c.id===id?{...c,status:c.status==='published'?'draft':'published'}:c));
 const saveBatch=b=>setBatches(all=>b.id?all.map(a=>a.id===b.id?b:a):[...all,{...b,id:uuid()}]);
 const toggleBatch=id=>setBatches(all=>all.map(b=>b.id===id?{...b,status:b.status==='published'?'draft':'published'}:b));
 const book=id=>setBookings(ids=>ids.includes(id)?ids:[...ids,id]);
 const toggleDone=id=>setDone(ids=>ids.includes(id)?ids.filter(i=>i!==id):[...ids,id]);
 return {courses,published:courses.filter(c=>c.status==='published'),enrolled,batches,bookings,done,enroll,saveCourse,toggleCourse,saveBatch,toggleBatch,book,toggleDone};
}
