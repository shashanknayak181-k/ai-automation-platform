function Trusted() {
  const companies = [
    "OpenAI",
    "Google",
    "Microsoft",
    "Meta",
    "Amazon",
    "NVIDIA",
  ];

  return (
    <section className="bg-[#0B0F14] py-20">
      <div className="mx-auto max-w-7xl px-6">

        <p className="mb-12 text-center text-sm uppercase tracking-[0.35em] text-gray-500">
          Trusted by innovators worldwide
        </p>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {companies.map((company) => (
            <div
              key={company}
              className="flex h-20 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-lg font-semibold text-gray-300 backdrop-blur-xl transition-all duration-300 hover:border-[#FFC801] hover:text-[#FFC801]"
            >
              {company}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Trusted;