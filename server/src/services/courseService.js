
import Course from '../models/Course.js';
import AppError from '../utils/AppError.js';

const COURSE_FIELDS = [
  'title',
  'shortDescription',
  'description',
  'category',
  'thumbnail',
  'price',
  'level',
  'teachingLanguage',
];

function pickCourseFields(data) {
  return Object.fromEntries(
    COURSE_FIELDS
      .filter((field) => data[field] !== undefined)
      .map((field) => [field, data[field]]),
  );
}

// Create a new course for an instructor.
export async function createCourse(instructorId, data) {
  const courseData = pickCourseFields(data);

  return Course.create({
    ...courseData,
    instructor: instructorId,
    status: 'draft',
  });
}

// Get approved courses for the public course catalogue.
export async function getPublishedCourses(filters = {}) {
  const query = { status: 'approved' };

  if (filters.category) {
    query.category = filters.category;
  }

  if (filters.level) {
    query.level = filters.level;
  }

  if (filters.search) {
    query.$text = { $search: filters.search };
  }

  return Course.find(query)
    .populate('instructor', 'name')
    .populate('category', 'name')
    .sort({ createdAt: -1 });
}

// Find one approved course using its slug.
export async function getCourseBySlug(slug) {
  const course = await Course.findOne({
    slug,
    status: 'approved',
  })
    .populate('instructor', 'name')
    .populate('category', 'name');

  if (!course) {
    throw new AppError('Course not found', 404);
  }

  return course;
}

// Get all courses belonging to one instructor.
export async function getInstructorCourses(instructorId) {
  return Course.find({ instructor: instructorId })
    .populate('category', 'name')
    .sort({ updatedAt: -1 });
}

// Update a course owned by the instructor.
export async function updateCourse(courseId, instructorId, data) {
  const course = await Course.findOne({
    _id: courseId,
    instructor: instructorId,
  });

  if (!course) {
    throw new AppError('Course not found', 404);
  }

  if (!['draft', 'rejected'].includes(course.status)) {
    throw new AppError(
      'Only draft or rejected courses can be edited',
      400,
    );
  }

  Object.assign(course, pickCourseFields(data));

  return course.save();
}

// Delete a course owned by the instructor.
export async function deleteCourse(courseId, instructorId) {
  const course = await Course.findOne({
    _id: courseId,
    instructor: instructorId,
  });

  if (!course) {
    throw new AppError('Course not found', 404);
  }

  if (course.status === 'approved') {
    throw new AppError(
      'Approved courses cannot be deleted',
      400,
    );
  }

  await course.deleteOne();

  return course;
}
