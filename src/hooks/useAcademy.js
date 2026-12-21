import { useEffect, useState } from 'react';
import { getCourses, enrollInCourse, setTopicProgress, getTopicProgress } from '../services/api';

/** @typedef {Object} Course */
/** @property {string} id */
/** @property {string} title */
/** @property {string} bn */
/** @property {string} level */
/** @property {string} category */
/** @property {number} lessons */
/** @property {string} design */
/** @property {string} description */
/** @property {string[]} topics */

/** @typedef {Object} Enrollment */
/** @property {string} course_id */
/** @property {string} user_id */

/** @typedef {Object} TopicProgress */
/** @property {string} course_id */
/** @property {number} topic_index */
/** @property {string} user_id */
/** @property {boolean} completed */

/** Hook that provides the academy state (courses, enrollments, topic progress) */
export function useAcademy(userId) {
  const [courses, setCourses] = useState([]);
  const [enrolled, setEnrolled] = useState([]);
  const [topicProgress, setTopicProgress] = useState(new Map());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }
    // Fetch courses from real API
    getCourses().then(courses => {
      setCourses(courses);
      setLoading(false);
    }).catch(err => {
      console.error('Failed to fetch courses:', err);
      setLoading(false);
    });
  }, [userId]);

  /** Enroll a user in a course */
  const enroll = async (courseId) => {
    if (!userId) return;
    const result = await enrollInCourse({course_id: courseId, user_id: userId});
    if (result.status === 'enrolled') {
      setEnrolled(prev => [...new Set([...prev, courseId])]);
    }
    return result;
  };

  /** Set topic as reviewed/undone */
  const toggleTopic = async (courseId, topicIndex) => {
    if (!userId) return;
    const key = courseId + ':' + topicIndex;

    // Check current status
    const currentProgress = topicProgress.get(key);
    const newCompleted = currentProgress === undefined ? false : !currentProgress;

    // Update via API
    await setTopicProgress({course_id: courseId, topic_index: topicIndex, user_id: userId, completed: newCompleted});

    // Update local state
    const nextProgress = new Map(topicProgress);
    nextProgress.set(key, newCompleted);
    setTopicProgress(nextProgress);

    return newCompleted;
  };

  /** Get topic progress status */
  const getProgress = (courseId, topicIndex) => {
    return topicProgress.get(courseId + ':' + topicIndex) || false;
  };

  /** Load progress for a specific course */
  const loadCourseProgress = async (courseId) => {
    if (!userId) return;
    const result = await getTopicProgress({course_id: courseId, topic_index: 0, user_id: userId, completed: false});
    if (result.completed) {
      // Already completed
    }
  };

  return {
    courses,
    enrolled,
    topicProgress,
    loading,
    enroll,
    toggleTopic,
    getProgress,
    loadCourseProgress,
  };
}