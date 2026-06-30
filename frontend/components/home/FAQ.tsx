const faqs = [
  {
    question: "Is AI Mentor free?",
    answer: "Yes, the MVP is free to use.",
  },
  {
    question: "Can I ask doubts by speaking?",
    answer: "Yes. Voice interaction is one of our core features.",
  },
  {
    question: "Does AI remember my progress?",
    answer: "Yes. AI Mentor builds a personalized learning profile.",
  },
];

export default function FAQ() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">

      <h2 className="mb-12 text-center text-4xl font-bold">
        Frequently Asked Questions
      </h2>

      <div className="space-y-6">

        {faqs.map((faq) => (

          <div
            key={faq.question}
            className="rounded-xl bg-white p-6 shadow"
          >
            <h3 className="text-xl font-semibold">
              {faq.question}
            </h3>

            <p className="mt-3 text-gray-600">
              {faq.answer}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}