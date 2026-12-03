import PageHero from './PageHero';
import useSEO from '../../hooks/useSEO';

export default function LegalPage({ title, path, sections }) {
  useSEO({ title, description: `${title} for PN Digital Solution.`, path });
  return (
    <>
      <PageHero title={title} text="Template content. Have it reviewed by a legal professional before publishing." />
      <section className="pb-24">
        <div className="container-x max-w-3xl space-y-8">
          {sections.map(([h, p]) => (
            <div key={h}><h2 className="text-xl font-bold">{h}</h2><p className="mt-2 leading-relaxed text-slate-600">{p}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
