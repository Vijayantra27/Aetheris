interface LessonQuizProps {
  questions: string[];
}

export default function LessonQuiz({
  questions,
}: LessonQuizProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-5 text-2xl font-semibold">
        Quick Quiz
      </h2>

      <div className="space-y-5">

        {questions.map((question, index) => (
          <div key={index}>

            <p className="font-medium">
              {index + 1}. {question}
            </p>

            <input
              className="mt-2 w-full rounded-lg border p-3"
              placeholder="Your answer..."
            />

          </div>
        ))}

      </div>

    </div>
  );
}