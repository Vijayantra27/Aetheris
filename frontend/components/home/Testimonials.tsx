const testimonials = [
  {
    name: "Harshini",
    feedback:
      "This feels like having a personal teacher available anytime.",
  },
  {
    name: "Alex",
    feedback:
      "The AI explains concepts much better than videos.",
  },
  {
    name: "Priya",
    feedback:
      "I love being able to interrupt and ask doubts instantly.",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <h2 className="mb-12 text-center text-4xl font-bold">
        What Students Say
      </h2>

      <div className="grid gap-8 md:grid-cols-3">

        {testimonials.map((item) => (

          <div
            key={item.name}
            className="rounded-xl bg-white p-8 shadow"
          >
            <p className="italic text-gray-600">
              "{item.feedback}"
            </p>

            <h3 className="mt-6 text-xl font-bold">
              {item.name}
            </h3>

          </div>

        ))}

      </div>

    </section>
  );
}