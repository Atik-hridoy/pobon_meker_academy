const base = import.meta.env.VITE_API_URL || 'http://localhost:8080';

/** Base API request with optional bearer token */
export async function apiRequest(path, {token, ...options} = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? {Authorization: 'Bearer ' + token} : {}),
    ...options.headers,
  };
  const response = await fetch(base + path, {...options, headers});
  if (!response.ok) {
    const txt = await response.text();
    throw new Error('Request failed: ' + response.status + ' ' + txt);
  }
  return response.json();
}

/** GET all courses */
export async function getCourses() {
  return apiRequest('/api/courses');
}

/** POST enroll user in course */
export function enrollInCourse(enrollment) {
  return apiRequest('/api/enroll', {
    method: 'POST',
    body: JSON.stringify(enrollment),
  });
}

/** POST set topic progress (completed/undone) */
export function setTopicProgress(progress) {
  return apiRequest('/api/topic-progress/set', {
    method: 'POST',
    body: JSON.stringify(progress),
  });
}

/** GET topic progress status */
export function getTopicProgress(progress) {
  return apiRequest('/api/topic-progress', {
    method: 'POST',
    body: JSON.stringify(progress),
  });
}

/** GET all batches */
export function getBatches() {
  return apiRequest('/api/batches');
}

/** POST create a new batch */
export function createBatch(batch) {
  return apiRequest('/api/batches/new', {
    method: 'POST',
    body: JSON.stringify(batch),
  });
}

/** POST enroll user in batch */
export function enrollInBatch(enrollment) {
  return apiRequest('/api/batch-enroll', {
    method: 'POST',
    body: JSON.stringify(enrollment),
  });
}