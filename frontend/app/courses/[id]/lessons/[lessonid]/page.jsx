import Link from 'next/link';

async function getLesson(lessonid) {
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
  const res = await fetch(`${strapiUrl}/api/lessons/${lessonid}`, { cache: 'no-store' });
  const data = await res.json();
  return data.data;
}

export default async function LessonPage({ params }) {
  const { id, lessonid } = await params;
  const lesson = await getLesson(lessonid);

  const lessonData = lesson?.attributes || lesson || {};

  return (
    <main style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <Link 
        href={`/courses/${id}`} 
        style={{ display: 'inline-block', marginBottom: '20px', color: '#0070f3', textDecoration: 'none' }}
      >
        &larr; Back to Course
      </Link>

      <h1>{lessonData.title}</h1>
    </main>
  )
}