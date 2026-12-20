import React from 'react';
import PortalShell from './PortalShell.jsx';
import StudentOverview from '../student/StudentOverview.jsx';
import MyCourses from '../student/MyCourses.jsx';
import LearningView from '../student/LearningView.jsx';
import StudentLive from '../student/StudentLive.jsx';
import InstructorOverview from '../instructor/InstructorOverview.jsx';
import ManageCourses from '../instructor/ManageCourses.jsx';
import CourseEditor from '../instructor/CourseEditor.jsx';
import ManageBatches from '../instructor/ManageBatches.jsx';
import BatchEditor from '../instructor/BatchEditor.jsx';
import Students from '../instructor/Students.jsx';
import Classroom from '../instructor/Classroom.jsx';
import Catalogue from '../courses/Catalogue.jsx';
import CourseDetail from '../courses/CourseDetail.jsx';
import CircuitBoard from '../classroom/CircuitBoard.jsx';
export default function PortalRoutes({route,academy:a}){
 const instructor=route.startsWith('instructor'),role=instructor?'instructor':'student';
 const id=route.split('/').at(-1);
 let page;
 if(route==='instructor')page=<InstructorOverview academy={a}/>;
 else if(route==='instructor/courses')page=<ManageCourses academy={a}/>;
 else if(route.startsWith('instructor/courses/'))page=<CourseEditor key={route} course={a.courses.find(c=>c.id===id)} academy={a}/>;
 else if(route==='instructor/courses/new')page=<CourseEditor academy={a}/>;
 else if(route==='instructor/batches')page=<ManageBatches academy={a}/>;
 else if(route.startsWith('instructor/batches/'))page=<BatchEditor key={route} batch={a.batches.find(b=>b.id===id)} academy={a}/>;
 else if(route==='instructor/batches/new')page=<BatchEditor academy={a}/>;
 else if(route==='instructor/students')page=<Students academy={a}/>;
 else if(route==='instructor/classroom')page=<Classroom academy={a}/>;
 else if(route.endsWith('/board'))page=<CircuitBoard/>;
 else if(route==='student/courses')page=<Catalogue courses={a.published} detailBase="student/course"/>;
 else if(route.startsWith('student/course/'))page=<CourseDetail course={a.published.find(c=>c.id===id)} enrolled={a.enrolled.includes(id)} onEnroll={a.enroll} catalogueLink="#/student/courses"/>;
 else if(route==='student/learning')page=<MyCourses academy={a}/>;
 else if(route.startsWith('student/learn/'))page=<LearningView key={route} course={a.courses.find(c=>c.id===id)} academy={a}/>;
 else if(route==='student/live')page=<StudentLive academy={a}/>;
 else page=<StudentOverview academy={a}/>;
 return <PortalShell role={role} route={route}>{page}</PortalShell>
}
