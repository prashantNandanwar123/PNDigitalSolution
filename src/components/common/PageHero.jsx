export default function PageHero({ title, text }) {
  return (
    <section className="relative overflow-hidden pb-14 pt-36 sm:pt-44">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-brand-blue/10 blur-3xl" />
      <div className="container-x relative max-w-4xl text-center">
        <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
        {text && <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">{text}</p>}
      </div>
    </section>
  );
}
