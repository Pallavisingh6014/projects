import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';

export default function CourseDetail() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolled, setEnrolled] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api
      .get(`/courses/${slug}`)
      .then(({ data }) => setCourse(data.data?.course ?? null))
      .catch(() => setCourse(null))
      .finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    setEnrolled(false);
    if (!course || user?.role !== 'student') return;

    api
      .get(`/enrollments/${course._id}`)
      .then(({ data }) => setEnrolled(data.data.enrolled))
      .catch(() => setMessage('Could not check enrollment'));
  }, [course, user]);

  async function handleEnroll() {
    setMessage('');
    try {
      await api.post(`/enrollments/${course._id}`);
      setEnrolled(true);
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
    }
  }

  if (loading) return <p className="p-8">Loading course...</p>;
  if (!course) return <p className="p-8">Course not found</p>;

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Link to="/" className="text-sm font-medium text-indigo-600">
        &larr; Back to courses
      </Link>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm capitalize text-slate-500">
          {course.category?.name || 'General'} · {course.level}
        </p>
        <h1 className="mt-2 text-3xl font-bold">{course.title}</h1>
        <p className="mt-2 text-slate-600">{course.shortDescription}</p>
        <p className="mt-4 text-sm">
          Instructor: {course.instructor?.name || 'Instructor'}
        </p>
        <p className="mt-4 whitespace-pre-line">{course.description}</p>

        <div className="mt-6">
          {!user && (
            <Link to="/login" className="font-medium text-indigo-600">
              Log in to enroll
            </Link>
          )}
          {user?.role === 'student' && (
            <button
              type="button"
              onClick={handleEnroll}
              disabled={enrolled}
              className="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white disabled:bg-emerald-600"
            >
              {enrolled ? 'Enrolled ✓' : 'Enroll'}
            </button>
          )}
          {user && user.role !== 'student' && (
            <p className="text-sm text-slate-500">Only students can enroll.</p>
          )}
          {message && <p className="mt-2 text-sm text-red-600">{message}</p>}
        </div>
      </div>
    </main>
  );
}