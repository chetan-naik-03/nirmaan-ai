import LoginCard from "@/components/LoginCard";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Compliance from "@/components/Compliance";
import Modules from "@/components/Modules";
import HowItWorks from "@/components/HowItWorks";
import Philosophy from "@/components/Philosophy";
import Navbar from "@/components/Navbar";
export default function Home() {
  return (
    <main className="bg-white text-primary">
    <Navbar />
      {/* HERO */}
      <section className="bg-[#14213D] text-white min-h-screen flex items-center px-8">
  <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">

    {/* LEFT SIDE */}
    <div>
      <h1 className="text-5xl font-bold leading-tight">
        Intelligent Building Design.
        <br />
        Compliance. Cost.
        <br />
        <span className="text-[#FCA311]">
          Construction Readiness.
        </span>
      </h1>

      <p className="mt-6 text-lg text-gray-300 max-w-xl">
        Rule-driven, parametric, and audit-ready system
        for real estate planning in Goa & Maharashtra.
      </p>

      <div className="mt-8 space-x-4">
        

        <button className="border border-white px-6 py-3 rounded">
          View Architecture
        </button>
      </div>
    </div>

    {/* RIGHT SIDE */}
    <div className="hidden md:flex justify-center">
      <LoginCard />
    </div>

  </div>
</section>
        
      <Philosophy />
      <HowItWorks />
      <Modules />
      <Compliance />
      <FinalCTA />
      <Footer />
    </main>
  );
}