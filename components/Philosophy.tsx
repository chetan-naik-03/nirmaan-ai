export default function Philosophy() {
  return (
    <section className="py-14 px-8 bg-white text-[#14213D]">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-6">
          Rules First. AI Second. Humans Always.
        </h2>

        <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-16">
          NIRMAAN.AI follows a deterministic, rule-driven architecture.
          AI assists — but never overrides compliance. 
          Human approval remains mandatory.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="p-6 border rounded-lg hover:shadow-xl transition">
            <div className="text-4xl mb-4 text-[#FCA311]">⚖</div>
            <h3 className="text-xl font-semibold mb-2">
              Deterministic Rule Engine
            </h3>
            <p className="text-gray-600">
              Hard rules block violations. Every regulation is version-controlled
              and state-specific.
            </p>
          </div>

          <div className="p-6 border rounded-lg hover:shadow-xl transition">
            <div className="text-4xl mb-4 text-[#FCA311]">📐</div>
            <h3 className="text-xl font-semibold mb-2">
              Parametric Design Intelligence
            </h3>
            <p className="text-gray-600">
              Layouts are generated using rule-constrained parameters,
              not manual drafting.
            </p>
          </div>

          <div className="p-6 border rounded-lg hover:shadow-xl transition">
            <div className="text-4xl mb-4 text-[#FCA311]">👨‍⚖️</div>
            <h3 className="text-xl font-semibold mb-2">
              Human Approval & Audit
            </h3>
            <p className="text-gray-600">
              Every action is logged. Final decisions remain with licensed
              professionals.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}