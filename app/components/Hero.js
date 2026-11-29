import React from "react";
import Link from "next/link";
import { Sparkles, LayoutDashboard, Share2, PlusCircle } from "lucide-react";

const Hero = () => {
  return (
    <div className="bg-green-100 min-w-full min-h-[91vh] flex flex-col justify-center items-center px-6 py-12 text-center">
      {/* Top Fun Tag for Creators & Celebrities */}
      <div className="bg-yellow-300 text-green-950 border-2 border-green-900 px-5 py-1.5 rounded-full font-bold text-sm md:text-base flex items-center gap-2 -rotate-2 shadow-sm mb-6">
        <Sparkles size={18} />
        <span>Built for Creators, Celebrities & Giveaway Hosts! 🌟</span>
      </div>

      {/* Main Fancy Heading */}
      <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-green-950 max-w-4xl leading-tight">
        Host Hype Giveaways, Share Your Link &{" "}
        <span className="bg-yellow-400 text-green-950 px-4 py-1 rounded-2xl border-2 border-green-900 inline-block rotate-2 shadow-md">
          Pick Lucky Fans!
        </span>{" "}
        🎁
      </h1>

      {/* Sub-text Explaining the Platform */}
      <p className="text-green-900 text-lg md:text-xl max-w-2xl mt-5 font-medium">
        Got followers waiting for a giveaway? Register your account, set up your
        giveaway form from your personal admin dashboard, and drop the magic
        link to your fans! 🚀✨
      </p>

      {/* 3 Action Buttons Below Heading */}
      <div className="flex flex-wrap justify-center items-center gap-4 mt-8">
        <button className="bg-yellow-400 hover:bg-yellow-300 text-green-950 font-heading font-bold text-lg px-7 py-3.5 rounded-full border-2 border-green-950 shadow-md hover:scale-105 transition cursor-pointer flex items-center gap-2">
          <PlusCircle size={22} />
          Create a Giveaway
        </button>

        <Link href="https://main-gull-3262.accounts.dev/sign-in">
          <button  className="bg-green-800 hover:bg-green-700 text-white font-heading font-bold text-lg px-7 py-3.5 rounded-full border-2 border-green-950 shadow-md hover:scale-105 transition cursor-pointer flex items-center gap-2">
            <LayoutDashboard size={22} />
            Admin Dashboard
          </button>
        </Link>

        <button className="bg-white hover:bg-yellow-100 text-green-950 font-heading font-bold text-lg px-7 py-3.5 rounded-full border-2 border-green-950 shadow-md hover:scale-105 transition cursor-pointer flex items-center gap-2">
          <Share2 size={22} />
          How It Works
        </button>
      </div>

      {/* 3 Simple Steps Cards for Giveaway Hosts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 max-w-4xl w-full">
        {/* Step 1 */}
        <div className="bg-white p-6 rounded-3xl border-2 border-green-900 shadow-md -rotate-1 hover:rotate-0 transition">
          <div className="text-4xl mb-2">👑</div>
          <h3 className="font-heading font-bold text-xl text-green-950">
            1. Get Your Dashboard
          </h3>
          <p className="text-green-800 text-sm mt-1">
            Register as a host and design your custom giveaway structure in
            seconds.
          </p>
        </div>

        {/* Step 2 */}
        <div className="bg-yellow-300 p-6 rounded-3xl border-2 border-green-900 shadow-md rotate-1 hover:rotate-0 transition">
          <div className="text-4xl mb-2">🔗</div>
          <h3 className="font-heading font-bold text-xl text-green-950">
            2. Share Entry Link
          </h3>
          <p className="text-green-900 text-sm mt-1">
            Get a secret link to post on your socials so fans can fill out the
            entry form.
          </p>
        </div>

        {/* Step 3 */}
        <div className="bg-white p-6 rounded-3xl border-2 border-green-900 shadow-md -rotate-1 hover:rotate-0 transition">
          <div className="text-4xl mb-2">🎉</div>
          <h3 className="font-heading font-bold text-xl text-green-950">
            3. Draw Lucky Winner
          </h3>
          <p className="text-green-800 text-sm mt-1">
            Once entries are in, pull a random lucky winner straight from your
            dashboard!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
