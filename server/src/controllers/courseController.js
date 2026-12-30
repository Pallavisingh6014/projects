import {
  createCourse,
  deleteCourse,
  getCourseBySlug,
  getInstructorCourses,
  getPublishedCourses,
  updateCourse,
} from '../services/courseService.js';

export async function create(req, res) {
  const course = await createCourse(req.user._id, req.body);
  res.status(201).json({ success: true, data: { course } });
}

export async function listPublished(req, res) {
  const courses = await getPublishedCourses({
    category: req.query.category,
    level: req.query.level,
    search: req.query.q,
  });
  res.json({ success: true, data: { courses } });
}

export async function getBySlug(req, res) {
  const course = await getCourseBySlug(req.params.slug);
  res.json({ success: true, data: { course } });
}

export async function listMine(req, res) {
  const courses = await getInstructorCourses(req.user._id);
  res.json({ success: true, data: { courses } });
}

export async function update(req, res) {
  const course = await updateCourse(req.params.courseId, req.user._id, req.body);
  res.json({ success: true, data: { course } });
}

export async function remove(req, res) {
  await deleteCourse(req.params.courseId, req.user._id);
  res.json({ success: true, message: 'Course deleted' });
}
