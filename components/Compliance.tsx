export default function Compliance() {
  return (
    <section
      id="compliance"
      className="bg-black text-white py-24 px-8"
    >
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl font-bold text-[#FCA311] mb-6">
          Built for Regulatory Confidence
        </h2>

        <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-16">
          Enforces Goa & Maharashtra building regulations through
          deterministic logic, rule versioning, and hard-rule blocking.
          No compliance bypass without authorization.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="border border-[#FCA311] p-8 rounded-xl">
            <h3 className="text-xl font-semibold mb-4 text-[#FCA311]">
              Hard Rule Enforcement
            </h3>
            <p className="text-gray-400">
              Minimum plot size, setbacks, FSI limits, fire access,
              and height restrictions strictly validated.
            </p>
          </div>

          <div className="border border-[#FCA311] p-8 rounded-xl">
            <h3 className="text-xl font-semibold mb-4 text-[#FCA311]">
              State-Specific Logic
            </h3>
            <p className="text-gray-400">
              Separate regulatory frameworks for Goa and Maharashtra
              with configurable rule sets.
            </p>
          </div>

          <div className="border border-[#FCA311] p-8 rounded-xl">
            <h3 className="text-xl font-semibold mb-4 text-[#FCA311]">
              Full Audit Traceability
            </h3>
            <p className="text-gray-400">
              Every rule execution, override, and design change
              is logged and version-controlled.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}