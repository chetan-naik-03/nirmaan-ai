export default function Modules() {
  const modules = [
    {
      title: "Rule & Compliance Engine",
      desc: "State-specific hard rules with version control and deterministic validation logic.",
    },
    {
      title: "Parametric Design Generator",
      desc: "Automatically generates layouts using plot geometry and regulatory constraints.",
    },
    {
      title: "CAD Export Engine",
      desc: "Approved JSON models converted into DXF/DWG for AutoCAD compatibility.",
    },
    {
      title: "Cost & BOQ Module",
      desc: "Area-based and component-wise cost estimation with scenario analysis.",
    },
    {
      title: "AI Advisory Engine",
      desc: "Optimization suggestions without overriding compliance logic.",
    },
    {
      title: "Audit & Version Control",
      desc: "Complete traceability of rule execution, overrides, and design versions.",
    },
  ];

  return (
    <section id="modules" className="bg-[#14213D] py-24 px-8 text-white">
      <div className="max-w-7xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-16">
          Core System Modules
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {modules.map((module, index) => (
            <div
              key={index}
              className="bg-[#1f2d4d] p-8 rounded-xl border border-transparent hover:border-[#FCA311] hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-4 text-[#FCA311]">
                {module.title}
              </h3>

              <p className="text-gray-300">
                {module.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}