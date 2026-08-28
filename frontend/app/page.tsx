interface Course {
  id: number;
  documentId: string;
  title: string;
  Description?: string;
  description?: string;
}

async function getCourses(): Promise<Course[]> {
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
  const res = await fetch(`${strapiUrl}/api/courses`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch courses from Strapi');
  }

  const json = await res.json();
  return json.data || [];
}

export default async function HomePage() {
  const courses = await getCourses();

  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Available Courses</h1>
      <hr style={{ margin: '1rem 0' }} />

      {courses.length === 0 ? (
        <p>No courses found.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {courses.map((course) => (
            <li
              key={course.id}
              style={{
                border: '1px solid #ddd',
                padding: '1rem',
                marginBottom: '1rem',
                borderRadius: '6px',
              }}
            >
              <h2>{course.title}</h2>
              <p>{course.Description || course.description}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}