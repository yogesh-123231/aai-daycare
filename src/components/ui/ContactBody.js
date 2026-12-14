
export default function ContactBody() {
  const rows = [
    ["Address", "Government Polytechnical College Road, near Panchayat Samiti, Ramwadi, Pen, Dist. Raigad 402107"],
    ["Phone", "97666 28593, 79779 16049, 90045 89001"],
    ["Email", "aaidaycare@gmail.com"],
  ];
  return (
    <section className="wrap py-[clamp(2rem,6svh,5rem)]">
      <dl className="mx-auto grid max-w-[46em] gap-4">
        {rows.map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-violet/15 bg-white p-6">
            <dt className="font-heading font-bold text-violet">{k}</dt>
            <dd className="mt-1 text-lg">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
