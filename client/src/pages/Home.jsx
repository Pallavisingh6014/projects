import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/categories')
      .then(({ data }) => setCategories(data.data?.categories ?? []))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    const params = {};
    if (category) params.category = category;
    if (search.trim()) params.q = search.trim();

    api
      .get('/courses', { params })
      .then(({ data }) => {
        if (active) setCourses(data.data?.courses ?? []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load courses');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [category, search]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Explore Courses</h1>
          <p className="mt-1 text-sm text-slate-600">
            Browse approved courses on LearnHub.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <input
            type="search"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="">All categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && <p className="mt-8 text-sm text-slate-500">Loading courses...</p>}
      {error && (
        <p className="mt-8 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {!loading && !error && courses.length === 0 && (
        <p className="mt-8 text-sm text-slate-500">No approved courses found yet.</p>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Link
            key={course._id}
            to={`/courses/${course.slug}`}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300"
          >
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{course.category?.name || 'General'}</span>
              <span className="capitalize">{course.level}</span>
            </div>
            <h2 className="mt-2 text-lg font-semibold text-slate-900">
              {course.title}
            </h2>
            <p className="mt-1 line-clamp-2 text-sm text-slate-600">
              {course.shortDescription}
            </p>
            <div className="mt-4 flex items-center justify-between text-sm font-medium">
              <span className="text-slate-500">
                {course.instructor?.name || 'Instructor'}
              </span>
              <span className="text-indigo-600">
                {course.price ? `$${course.price}` : 'Free'}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
