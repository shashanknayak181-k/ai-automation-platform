import BentoGrid from "./BentoGrid";

function Features() {
  return (
    <section className="bg-[#0B0F14] py-32">
      <div className="mx-auto max-w-7xl px-6">

        <p className="mb-4 text-center uppercase tracking-[0.3em] text-[#FFC801]">
          FEATURES
        </p>

        <h2 className="heading text-center text-5xl font-bold text-white">
          Everything You Need
        </h2>

        <p className="mx-auto mt-8 mb-20 max-w-2xl text-center text-lg leading-8 text-gray-400">
          Powerful AI tools designed to automate your workflow,
          improve productivity and accelerate innovation.
        </p>

        <BentoGrid />

      </div>
    </section>
  );
}

export default Features;