import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api.js';

export default function CourseDetail() {
  const { slug } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    api
      .get(`/courses/${slug}`)
      .then(({ data }) => {
        if (active) setCourse(data.data?.course ?? null);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load course');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10 text-sm text-slate-500">
        Loading course...
      </main>
    );
  }

  if (error || !course) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10">
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error || 'Course not found'}
        </p>
        <Link to="/" className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:underline">
          Back to courses
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Link to="/" className="text-sm font-medium text-indigo-600 hover:underline">
        &larr; Back to courses
      </Link>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span className="rounded-full bg-slate-100 px-3 py-1">
            {course.category?.name || 'General'}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 capitalize">
            {course.level}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1">
            {course.teachingLanguage || 'English'}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold text-slate-900">{course.title}</h1>
        <p className="mt-2 text-slate-600">{course.shortDescription}</p>

        <div className="mt-4 flex items-center justify-between border-y border-slate-100 py-3 text-sm">
          <span className="text-slate-600">
            Instructor: <strong>{course.instructor?.name || 'Instructor'}</strong>
          </span>
          <span className="text-lg font-bold text-indigo-600">
            {course.price ? `$${course.price}` : 'Free'}
          </span>
        </div>

        <div className="mt-6 whitespace-pre-line text-sm leading-relaxed text-slate-700">
          {course.description}
        </div>
      </div>
    </main>
  );
}
