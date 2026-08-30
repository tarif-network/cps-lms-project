'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ManagerPage() {
  const [courses, setCourses] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedInstructor, setSelectedInstructor] = useState('');
  const [user, setUser] = useState(null);

  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (!token || !storedUser) {
      window.location.href = '/login';
      return;
    }

    const parsedUser = JSON.parse(storedUser);
    if (parsedUser.roleType !== 'manager' && parsedUser.roleType !== 'content_manager') {
      window.location.href = '/';
      return;
    }

    setUser(parsedUser);

    fetch(`${strapiUrl}/api/courses?populate=*`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setCourses(data.data || []));

    fetch(`${strapiUrl}/api/users?filters[roleType][$eq]=instructor`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setInstructors(Array.isArray(data) ? data : []));
  }, [strapiUrl]);

  async function handleCreateCourse(e) {
    e.preventDefault();
    const token = localStorage.getItem('token');

    const res = await fetch(`${strapiUrl}/api/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        data: {
          title: title.trim(),
          Description: description.trim(),
          instructor: selectedInstructor || null,
        },
      }),
    });

    const result = await res.json();
    if (result.data) {
      setCourses((prev) => [...prev, result.data]);
      setTitle('');
      setDescription('');
      setSelectedInstructor('');
    }
  }

  return (
    <main style={{ maxWidth: '850px', margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <h1>Content Manager Dashboard</h1>
      <p style={{ color: '#666', marginTop: '-10px' }}>Manager: {user?.username}</p>

      <section style={{ margin: '30px 0', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h2 style={{ marginTop: 0, fontSize: '1.25rem' }}>Create New Course</h2>
        <form onSubmit={handleCreateCourse} style={{ display: 'grid', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold', fontSize: '0.9rem' }}>Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Course title"
              style={{ width: '100%', padding: '8px 10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold', fontSize: '0.9rem' }}>Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Course description"
              style={{ width: '100%', padding: '8px 10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold', fontSize: '0.9rem' }}>Assign Instructor</label>
            <select
              value={selectedInstructor}
              onChange={(e) => setSelectedInstructor(e.target.value)}
              style={{ width: '100%', padding: '8px 10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            >
              <option value="">-- Select Instructor --</option>
              {instructors.map((ins) => (
                <option key={ins.id} value={ins.documentId || ins.id}>
                  {ins.username} ({ins.email})
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            style={{
              padding: '10px 18px',
              backgroundColor: '#0070f3',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              fontWeight: 'bold',
              cursor: 'pointer',
              width: 'max-content',
            }}
          >
            Create Course
          </button>
        </form>
      </section>

      <section>
        <h2>All Platform Courses</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
          {courses.filter(Boolean).map((course) => {
            const data = course.attributes || course;
            const courseId = course.documentId || course.id;
            const assignedInstructor = data.instructor?.username || data.instructor?.data?.attributes?.username || 'Unassigned';

            return (
              <div
                key={courseId}
                style={{
                  padding: '16px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <h3 style={{ margin: '0 0 4px 0', fontSize: '1.1rem' }}>{data.title}</h3>
                  <p style={{ margin: '0 0 6px 0', color: '#666', fontSize: '0.95rem' }}>{data.Description || data.description}</p>
                  <span style={{ fontSize: '0.85rem', color: '#444', backgroundColor: '#f0f0f0', padding: '3px 8px', borderRadius: '4px' }}>
                    Instructor: {assignedInstructor}
                  </span>
                </div>
                <Link
                  href={`/instructor/courses/${courseId}/lessons`}
                  style={{
                    color: '#0070f3',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    fontSize: '0.9rem',
                    marginLeft: '16px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Manage Lessons &rarr;
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}