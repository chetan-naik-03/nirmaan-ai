export default function HowItWorks() {
  const steps = [
    "Create Project & Enter Plot Data",
    "Load State-Specific Regulations",
    "Calculate Buildable Envelope",
    "Generate Parametric Layout (JSON Model)",
    "Run Rule Validation Engine",
    "Optional AI Optimization",
    "Human Review & Approval",
    "Generate DXF / DWG Export",
  ];

  return (
    <section className="bg-[#E5E5E5] py-16 px-8">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-3xl font-bold text-[#14213D] mb-10">
          How NIRMAAN.AI Works
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-4"
            >
              <div className="bg-[#FCA311] text-black font-bold w-8 h-8 flex items-center justify-center rounded-full text-sm">
                {index + 1}
              </div>

              <p className="text-[#14213D] text-sm">
                {step}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}