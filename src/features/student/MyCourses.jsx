import React from 'react';
import CourseArt from '../../components/CourseArt.jsx';
import {PageHeading, Empty} from '../portal/PortalUI.jsx';
import {useAcademy} from '../../hooks/useAcademy';
import {enrollInCourse} from '../../services/api';

export default function MyCourses(props) {
  const userId = props.userId;
  const {courses, enrolled, toggleTopic, getProgress, loadCourseProgress} = useAcademy(userId);
  const myCourses = courses.filter(c => enrolled.includes(c.id));

  return (
    <>
      <PageHeading title="My courses" description="Review your course topics and track your learning." />
      <div className="learning-grid">
        {myCourses.map(c => (
          <article className="learning-card" key={c.id}>
            <CourseArt design={c.design} />
            <div>
              <h3>{c.bn || c.title}</h3>
              <p>
                {c.topics.filter((_, i) => getProgress(c.id, i)).length} of {c.topics.length} topics reviewed
              </p>
              <progress max={Math.max(1, c.topics.length)} value={
                c.topics.filter((_, i) => getProgress(c.id, i)).length
              } />
              <a className="button wide" href={`#/student/learn/${c.id}`}>Open course</a>
            </div>
          </article>
        ))}
      </div>
      {!myCourses.length && (
        <Empty title="No saved courses yet">
          <a className="button" href="#/student/courses">Explore courses</a>
        </Empty>
      )}
    </>
  );
}