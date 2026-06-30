const features = [
  {
    title: "Live AI Teacher",
    description: "Learn from an AI mentor that teaches like a real teacher.",
  },
  {
    title: "Ask Doubts",
    description: "Raise your hand anytime and ask questions by voice.",
  },
  {
    title: "Learning Memory",
    description: "AI remembers your strengths and weak areas.",
  },
  {
    title: "Interactive Whiteboard",
    description: "AI explains concepts visually using a smart whiteboard.",
  },
  {
    title: "Voice Classroom",
    description: "Talk naturally instead of typing.",
  },
  {
    title: "Personal Roadmap",
    description: "Every student gets a customized learning journey.",
  },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <h2 className="mb-12 text-center text-4xl font-bold">
        Features
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

        {features.map((feature) => (

          <div
            key={feature.title}
            className="rounded-xl bg-white p-8 shadow"
          >
            <h3 className="mb-3 text-2xl font-semibold">
              {feature.title}
            </h3>

            <p className="text-gray-600">
              {feature.description}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}