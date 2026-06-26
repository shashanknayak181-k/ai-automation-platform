import DashboardCard from "./DashboardCard";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0B0F14]">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-24 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#FFC801]/10 blur-[140px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-28 pb-20 text-center">

        {/* Badge */}

        <div className="mb-8 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl">

          <p className="text-sm text-[#FFC801] tracking-widest uppercase">

            AI Powered Platform

          </p>

        </div>

        {/* Heading */}

        <h1 className="heading max-w-5xl text-5xl font-bold leading-tight text-white md:text-7xl">

          Build AI That

          <br />

          Thinks Faster.

        </h1>

        {/* Description */}

        <p className="body-text mt-8 max-w-2xl text-lg leading-8 text-gray-400">

          Transform workflows, automate repetitive tasks,
          and connect your entire business with intelligent
          AI automation.

        </p>

        {/* Buttons */}

        <div className="mt-12 flex flex-col gap-5 sm:flex-row">

          <button className="primary-btn">

            Get Started

          </button>

          <button className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-xl transition duration-300 hover:border-[#FFC801] hover:text-[#FFC801]">

            Watch Demo

          </button>

        </div>

        {/* Dashboard */}

        <div className="mt-20 w-full">

          <DashboardCard />

        </div>

      </div>
    </section>
  );
}

export default Hero;