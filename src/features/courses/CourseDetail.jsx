import React from 'react';
import CourseArt from '../../components/CourseArt.jsx';
export default function CourseDetail({course, enrolled, onEnroll, catalogueLink = "#/courses"}) {
  if (!course) return (
    <div className="container section">
      <h1>Course not found</h1>
      <a href={catalogueLink}>Browse courses</a>
    </div>
  );
  return (
    <main className="container section detail">
      <a href={catalogueLink} className="text-link">← All courses</a>
      <div className="detail-grid">
        <div>
          <div className="pill">{course.level}</div>
          <h1>{course.bn || course.title}</h1>
          <h2 className="subtitle">{course.title}</h2>
          <p>{course.description}</p>
          <div className="detail-facts">
            <span>▤ {course.lessons} lessons planned</span>
            <span>● Practical training</span>
          </div>
          <h2>Course curriculum</h2>
          <div className="lesson-list">
            {course.topics.map((t, i) => (
              <div key={t}>
                <span className="lesson-number">
                  {String(i + 1).padStart(2, '0')}
                </span>{t}
              </div>
            ))}
          </div>
        </div>
        <aside className="detail-box">
          {course.previewUrl ? (
            <video className="course-preview-video" src={course.previewUrl} controls preload="none" />
          ) : (
            <CourseArt design={course.design} />
          )}
          <div className="detail-pad">
            <h3>Course preview</h3>
            <p>
              {course.previewUrl ? 'Watch the instructor\'s preview.' : 'Preview video will be added by the instructor.'}
            </p>
            {course.price !== "" && course.price != null && (
              <h3>৳{course.price} <small>Indicative price</small></h3>
            )}
            <button
              className="button wide"
              disabled={enrolled}
              onClick={() => onEnroll(course.id)}
            >
              {enrolled ? 'Added to My learning' : 'Save demo enrollment'}
            </button>
            <p className="fineprint">Demo only · No payment or course access granted.</p>
            {enrolled && (
              <a className="text-link" href={
                catalogueLink === "#/student/courses" ? "#/student/learning" : "#/dashboard"
              }>
                Open My learning ↗
              </a>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}