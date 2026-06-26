function DashboardCard() {
  return (
    <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl">

      {/* Header */}

      <div className="flex items-center gap-2 border-b border-white/10 px-6 py-4">

        <div className="h-3 w-3 rounded-full bg-red-400"></div>

        <div className="h-3 w-3 rounded-full bg-yellow-400"></div>

        <div className="h-3 w-3 rounded-full bg-green-400"></div>

      </div>

      {/* Body */}

      <div className="grid gap-6 p-8 md:grid-cols-3">

        {/* Left */}

        <div className="rounded-2xl bg-[#172B36] p-6">

          <h3 className="text-left text-lg font-semibold text-white">

            AI Requests

          </h3>

          <p className="mt-6 text-5xl font-bold text-[#FFC801]">

            12.4K

          </p>

          <p className="mt-3 text-left text-gray-400">

            +28% this month

          </p>

        </div>

        {/* Middle */}

        <div className="rounded-2xl bg-[#172B36] p-6">

          <h3 className="text-left text-lg font-semibold text-white">

            Workflow Success

          </h3>

          <div className="mt-8 h-3 rounded-full bg-white/10">

            <div className="h-3 w-[86%] rounded-full bg-[#FFC801]"></div>

          </div>

          <p className="mt-5 text-left text-gray-400">

            86% Automation

          </p>

        </div>

        {/* Right */}

        <div className="rounded-2xl bg-[#172B36] p-6">

          <h3 className="text-left text-lg font-semibold text-white">

            Live Metrics

          </h3>

          <div className="mt-8 space-y-4">

            <div className="flex justify-between">

              <span className="text-gray-400">

                AI Models

              </span>

              <span className="text-white">

                12

              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-gray-400">

                Active Users

              </span>

              <span className="text-white">

                1.8K

              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-gray-400">

                API Calls

              </span>

              <span className="text-white">

                86K

              </span>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default DashboardCard;