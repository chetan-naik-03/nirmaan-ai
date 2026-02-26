export default function Footer() {
  return (
    <footer className="bg-[#14213D] text-gray-300 py-10 px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">

        <div className="mb-4 md:mb-0">
          <h3 className="text-xl font-bold text-white">
            NIRMAAN<span className="text-[#FCA311]">.AI</span>
          </h3>
          <p className="text-sm mt-2">
            Intelligent Building Design & Compliance System
          </p>
        </div>

        <div className="text-sm">
          © {new Date().getFullYear()} NIRMAAN.AI  
          All rights reserved.
        </div>

      </div>
    </footer>
  );
}