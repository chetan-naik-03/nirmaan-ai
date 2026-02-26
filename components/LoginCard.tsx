"use client";

export default function LoginCard() {
  return (
    <div className="bg-white text-[#14213D] w-96 p-8 rounded-xl shadow-2xl">

      <h2 className="text-2xl font-bold mb-6 text-center">
        Login to NIRMAAN.AI
      </h2>

      <form className="space-y-4">

        <div>
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FCA311]"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Password</label>
          <input
            type="password"
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FCA311]"
            placeholder="Enter your password"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#14213D] text-white py-2 rounded-lg hover:opacity-90 transition"
        >
          Login
        </button>

      </form>

      <p className="text-sm text-center mt-4">
        Don’t have an account?{" "}
        <span className="text-[#FCA311] cursor-pointer">
          Sign Up
        </span>
      </p>

    </div>
  );
}