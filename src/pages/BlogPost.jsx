import { Link, useParams } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import { posts } from '../data/blog';
import CTASection from '../components/common/CTASection';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const p = posts.find((x) => x.slug === slug);
  useSEO({ title: p?.title || 'Article', description: p?.excerpt || 'Blog article', path: `/blog/${slug}` });
  if (!p) return <NotFound />;
  return (
    <>
      <article className="container-x max-w-3xl pb-10 pt-36">
        <Link to="/blog" className="text-sm text-brand-link hover:underline">Back to blog</Link>
        <p className="mt-6 text-sm font-semibold text-brand-link">{p.tag}</p>
        <h1 className="mt-2 text-4xl font-extrabold">{p.title}</h1>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-slate-600">{p.body.map((t, i) => <p key={i}>{t}</p>)}</div>
      </article>
      <CTASection />
    </>
  );
}
