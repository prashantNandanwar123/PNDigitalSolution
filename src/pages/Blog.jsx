import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import { posts } from '../data/blog';

export default function Blog() {
  useSEO({ title: 'Blog', description: 'Insights on websites, software, AI automation and digital growth from PN Digital Solution.', path: '/blog' });
  return (
    <>
      <PageHero title="Blog" text="Practical ideas on websites, software, automation and growth. Sample articles shown." />
      <section className="pb-24"><div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.07}><Link to={`/blog/${p.slug}`} className="glass block h-full p-6 transition hover:-translate-y-1 hover:border-brand-cyan/50">
            <p className="text-xs font-semibold text-brand-link">{p.tag}</p><h2 className="mt-2 text-xl font-bold">{p.title}</h2><p className="mt-3 text-sm text-slate-600">{p.excerpt}</p><p className="mt-4 text-sm font-semibold text-brand-link">Read article</p>
          </Link></Reveal>
        ))}
      </div></section>
    </>
  );
}
