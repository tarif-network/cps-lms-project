import Link from 'next/link';

async function getCourse(id) {
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
  const res = await fetch(`${strapiUrl}/api/courses/${id}?populate=*`, { cache: 'no-store' });
  const data = await res.json();
  return data.data;
}

export default async function CourseDetailPage({ params }) {
  const { id } = await params;
  const course = await getCourse(id);

  const courseData = course?.attributes || course || {};
  const lessons = courseData.lessons?.data || courseData.lessons || [];

  return (
    <main style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <Link href="/" style={{ display: 'inline-block', marginBottom: '20px', color: '#0070f3', textDecoration: 'none' }}>
        &larr; Back to Courses
      </Link>

      <h1>{courseData.title}</h1>
      <p style={{ fontSize: '1.1rem', color: '#555', lineHeight: '1.6' }}>
        {courseData.description || courseData.Description}
      </p>

      <hr style={{ margin: '30px 0', border: 'none', borderTop: '1px solid #eee' }} />

      <h2>Lessons</h2>
      {lessons.length > 0 ? (
        <div style={{ display: 'grid', gap: '10px' }}>
          {lessons.map((lesson) => {
            const lessonData = lesson.attributes || lesson;
            const lessonId = lesson.documentId || lesson.id;
            return (
              <Link
                key={lessonId}
                href={`/courses/${id}/lessons/${lessonId}`}
                style={{
                  padding: '14px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  color: '#0f172a',
                  fontWeight: '500',
                  backgroundColor: '#f8fafc',
                }}
              >
                {lessonData.title}
              </Link>
            );
          })}
        </div>
      ) : (
        <p style={{ color: '#64748b' }}>No lessons available for this course yet.</p>
      )}
    </main>
  );
}