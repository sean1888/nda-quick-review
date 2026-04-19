export default function Features() {
  const features = [
    {
      emoji: "🚨",
      title: "Unlimited Liability",
      description: "You could be responsible for millions in damages",
      severity: "high",
    },
    {
      emoji: "⏰",
      title: "Infinite Confidentiality",
      description: "Your obligations never expire",
      severity: "high",
    },
    {
      emoji: "🔒",
      title: "Overbroad NDA Scope",
      description: "Everything you know becomes 'confidential'",
      severity: "medium",
    },
    {
      emoji: "⚔️",
      title: "Hidden Non-Compete",
      description: "You can't work for competitors for years",
      severity: "high",
    },
    {
      emoji: "📍",
      title: "Unfair Jurisdiction",
      description: "You'd have to sue in a distant court",
      severity: "medium",
    },
    {
      emoji: "💡",
      title: "IP Grabbing",
      description: "You lose rights to your own work",
      severity: "high",
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-50 border-red-200";
      case "medium":
        return "bg-orange-50 border-orange-200";
      default:
        return "bg-yellow-50 border-yellow-200";
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            What We Check For You
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Our AI identifies the most dangerous clauses in NDAs
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className={`rounded-xl p-6 border ${getSeverityColor(feature.severity)}`}>
              <div className="text-3xl mb-3">{feature.emoji}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}