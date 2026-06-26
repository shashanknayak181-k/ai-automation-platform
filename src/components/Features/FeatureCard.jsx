function FeatureCard({ feature }) {
  return (
    <div
      className="
      rounded-3xl
      border
      border-white/10
      bg-white/5
      backdrop-blur-xl
      p-8
      transition-all
      duration-300
      hover:-translate-y-2
      hover:border-[#FFC801]
      hover:shadow-2xl
    "
    >
      <div className="text-5xl">{feature.icon}</div>

      <h3 className="mt-6 text-2xl font-bold text-white">
        {feature.title}
      </h3>

      <p className="mt-4 leading-7 text-gray-400">
        {feature.description}
      </p>
    </div>
  );
}

export default FeatureCard;