import React from 'react';
import {useRoute} from './hooks/useRoute.js';
import {useAcademy} from './hooks/useAcademy.js';
import Header, {Brand} from './components/Header.jsx';
import Home from './components/Home.jsx';
import Catalogue from './features/courses/Catalogue.jsx';
import CourseDetail from './features/courses/CourseDetail.jsx';
import Live from './features/classroom/Live.jsx';
import CircuitBoard from './features/classroom/CircuitBoard.jsx';
import PortalRoutes from './features/portal/PortalRoutes.jsx';
import Welcome from './components/Welcome.jsx';
export default function App() {
  const route = useRoute();
  // Default userId for demo - in production this would come from Firebase auth
  const userId = 'demo-user-123';
  const a = useAcademy(userId);
  if (route === 'welcome') return <Welcome />;
  if (route === 'dashboard' || route.startsWith('student') || route.startsWith('instructor'))
    return <PortalRoutes route={route} academy={a} />;
  let page;
  if (route.startsWith('course/')) {
    const id = route.split('/')[1];
    page = <CourseDetail course={a.published.find(c => c.id === id)} enrolled={a.enrolled.includes(id)} onEnroll={a.enroll} />;
  } else if (route === 'courses') page = <Catalogue courses={a.published} />;
  else if (route === 'live') page = <Live academy={a} />;
  else if (route === 'board') page = <CircuitBoard />;
  else page = <Home courses={a.published} />;
  return (
    <>
      <Header route={route} />
      {page}
      <footer>
        <div className="container footer-inner">
          <Brand />
          <span>© {new Date().getFullYear()} Pabon Maker Academy</span>
          <span>Development preview</span>
        </div>
      </footer>
    </>
  );
}