export default function Problem() {
  const problems = [
    {
      emoji: "😰",
      title: "Overwhelmed",
      description: "15 pages of legal jargon. You don't know what's safe and what's not.",
    },
    {
      emoji: "💸",
      title: "Too Expensive",
      description: "Lawyers charge $200-500/hour. For a $5,000 project, that's not worth it.",
    },
    {
      emoji: "⏰",
      title: "No Time",
      description: "Client says 'sign today'. You can't wait days for a lawyer review.",
    },
  ];

  const stats = [
    { value: "72%", label: "of freelancers have no legal training" },
    { value: "$3,200", label: "average loss from contract issues/year" },
    { value: "73%", label: "experienced late or unpaid invoices" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            The NDA Problem Every Freelancer Faces
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {problems.map((problem, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">{problem.emoji}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{problem.title}</h3>
              <p className="text-gray-600">{problem.description}</p>
            </div>
          ))}
        </div>
        <div className="bg-blue-50 rounded-xl p-8">
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl font-bold text-blue-600">{stat.value}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}