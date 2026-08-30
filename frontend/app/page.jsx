import Link from 'next/link';

async function getCourses() {
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
  const res = await fetch(`${strapiUrl}/api/courses`, { cache: 'no-store' });
  const data = await res.json();
  return data.data || [];
}

export default async function HomePage() {
  const courses = await getCourses();

  return (
    <main style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <h1>Available Courses</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
        {courses.map((course) => {
          const courseData = course.attributes || course;
          const courseId = course.documentId || course.id;

          return (
            <div
              key={courseId}
              style={{
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '16px',
              }}
            >
              <h2>{courseData.title}</h2>
              <p style={{ color: '#666' }}>{courseData.Description || courseData.description}</p>
              
              <Link
                href={`/courses/${courseId}`}
                style={{
                  display: 'inline-block',
                  marginTop: '10px',
                  color: '#0070f3',
                  textDecoration: 'none',
                  fontWeight: 'bold',
                }}
              >
                View Course &rarr;
              </Link>
            </div>
          );
        })}
      </div>
    </main>
  );
}