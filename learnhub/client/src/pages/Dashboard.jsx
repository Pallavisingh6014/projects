import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';

export default function Dashboard() {
  const { user, loading: authLoading, logout } = useAuth();
  const navigate = useNavigate();

  const [myCourses, setMyCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('beginner');
  const [statusMsg, setStatusMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/login', { replace: true });
      return;
    }

    api
      .get('/categories')
      .then(({ data }) => {
        const list = data.data?.categories ?? [];
        setCategories(list);
        if (list[0]?._id) setCategory((prev) => prev || list[0]._id);
      })
      .catch(() => setCategories([]));

    if (user.role === 'instructor' || user.role === 'admin') {
      api
        .get('/courses/mine')
        .then(({ data }) => setMyCourses(data.data?.courses ?? []))
        .catch(() => setMyCourses([]));
    }
  }, [user, authLoading, navigate]);

  async function handleCreateCourse(e) {
    e.preventDefault();
    setError('');
    setStatusMsg('');

    try {
      const { data } = await api.post('/courses', {
        title,
        shortDescription,
        description,
        category: category || undefined,
        level,
        price: 0,
      });
      const created = data.data?.course;
      if (created) {
        setMyCourses((prev) => [created, ...prev]);
      }
      setTitle('');
      setShortDescription('');
      setDescription('');
      setStatusMsg('Draft course created.');
    } catch (err) {
      setError(err.message || 'Could not create course');
    }
  }

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  if (authLoading || !user) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 text-sm text-slate-500">
        Loading dashboard...
      </main>
    );
  }

  const isInstructor = user.role === 'instructor' || user.role === 'admin';

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">
            Signed in as <strong>{user.name}</strong> ({user.role})
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Browse courses
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Log out
          </button>
        </div>
      </div>

      {statusMsg && (
        <p className="mt-5 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {statusMsg}
        </p>
      )}
      {error && (
        <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {isInstructor ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Create a Course</h2>
            <form onSubmit={handleCreateCourse} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Short summary
                </label>
                <input
                  type="text"
                  required
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">Level</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Full description
                </label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Save draft course
              </button>
            </form>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Your Courses</h2>
            {myCourses.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500">No courses created yet.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {myCourses.map((course) => (
                  <li
                    key={course._id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-medium text-slate-900">{course.title}</p>
                      <p className="text-xs text-slate-500 capitalize">
                        Status: {course.status || 'draft'}
                      </p>
                    </div>
                    <Link
                      to={`/courses/${course.slug}`}
                      className="text-indigo-600 hover:underline"
                    >
                      View
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      ) : (
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Student Workspace</h2>
          <p className="mt-2 text-sm text-slate-600">
            Your session is active. Head back to the catalog to inspect course details.
          </p>
          <Link
            to="/"
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Go to course catalog
          </Link>
        </section>
      )}
    </main>
  );
}
