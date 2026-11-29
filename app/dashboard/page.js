"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  Home,
  Settings,
  PlusCircle,
  Users,
  Gift,
  Lock,
  Copy,
  Sparkles,
  ArrowLeft,
  LogOut,
} from "lucide-react";
import { SignOutButton } from "@clerk/nextjs";

const DashboardPage = () => {
  // Simple state just to switch between "home" tab and "settings" tab
  const [activeTab, setActiveTab] = useState("home");

  // Simple state to show/hide the dummy registered users table when a draw is clicked
  const [showUsers, setShowUsers] = useState(true);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-green-100">
      {/* ================= LEFT SIDE NAVBAR ================= */}
      <div className="w-full md:w-72 bg-green-900 text-white border-b-4 md:border-b-0 md:border-r-4 border-yellow-400 p-6 flex flex-col justify-between">
        <div>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 mb-8">
            <img
              src="/logo.svg"
              alt="Luck Now Logo"
              className="w-10 h-10 hover:rotate-6 transition"
            />
            <h1 className="text-2xl font-heading font-extrabold tracking-wide">
              Luck <span className="text-yellow-400">Now!</span>
            </h1>
          </Link>

          {/* Create New Lucky Draw Button */}
          <button className="w-full bg-yellow-400 hover:bg-yellow-300 text-green-950 font-heading font-bold py-3 px-4 rounded-2xl border-2 border-green-950 shadow-md hover:scale-105 transition cursor-pointer flex items-center justify-center gap-2 mb-8">
            <PlusCircle size={20} />
            Create New Lucky Draw
          </button>

          {/* Sidebar Navigation Buttons */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setActiveTab("home")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-heading font-bold text-left cursor-pointer transition ${
                activeTab === "home"
                  ? "bg-green-800 text-yellow-300 border-2 border-yellow-400"
                  : "hover:bg-green-800 text-white"
              }`}
            >
              <Home size={20} />
              Home (Dashboard)
            </button>

            <button
              onClick={() => setActiveTab("settings")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-heading font-bold text-left cursor-pointer transition ${
                activeTab === "settings"
                  ? "bg-green-800 text-yellow-300 border-2 border-yellow-400"
                  : "hover:bg-green-800 text-white"
              }`}
            >
              <Settings size={20} />
              User Settings
            </button>
            <SignOutButton >
              <button
             
              className={`w-full flex items-center gap-3 px-4 py-3 bg-red-500 text-white  border-2 border-white rounded-xl font-heading font-bold text-left cursor-pointer transition `}
            >
             <LogOut/>
               Log Out 
            </button>
            </SignOutButton>
          </div>
        </div>

        {/* Back to Homepage Link */}
        <Link
          href="/"
          className="mt-8 flex items-center gap-2 text-yellow-300 hover:text-white font-semibold text-sm"
        >
          <ArrowLeft size={16} />
          Back to Main Website
        </Link>
      </div>

      {/* ================= RIGHT SIDE CONTENT ================= */}
      <div className="flex-1 p-6 md:p-10">
        {/* Top Greeting Bar */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <span className="bg-yellow-300 text-green-950 border-2 border-green-900 px-3 py-1 rounded-full font-bold text-xs inline-flex items-center gap-1 -rotate-1">
              <Sparkles size={14} /> Creator Admin Panel
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-green-950 mt-2">
              {activeTab === "home"
                ? "My Lucky Draws 🎁"
                : "User Settings ⚙️"}
            </h2>
          </div>

          <button className="bg-yellow-400 hover:bg-yellow-300 text-green-950 font-heading font-bold px-5 py-2.5 rounded-full border-2 border-green-950 shadow-md hover:scale-105 transition cursor-pointer flex items-center gap-2">
            <PlusCircle size={18} />
            + New Giveaway
          </button>
        </div>

        {/* ================= TAB 1: HOME (ALL LUCKY DRAWS & USERS) ================= */}
        {activeTab === "home" && (
          <div>
            {/* Simple Top Stats (Static Numbers) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-white p-5 rounded-2xl border-2 border-green-900 shadow-sm">
                <p className="text-green-800 text-sm font-semibold">
                  Total Lucky Draws
                </p>
                <h3 className="font-heading text-3xl font-extrabold text-green-950 mt-1">
                  03
                </h3>
              </div>

              <div className="bg-yellow-300 p-5 rounded-2xl border-2 border-green-900 shadow-sm">
                <p className="text-green-900 text-sm font-semibold">
                  Total Registered Users
                </p>
                <h3 className="font-heading text-3xl font-extrabold text-green-950 mt-1">
                  470 Fans
                </h3>
              </div>

              <div className="bg-white p-5 rounded-2xl border-2 border-green-900 shadow-sm">
                <p className="text-green-800 text-sm font-semibold">
                  Active Giveaways
                </p>
                <h3 className="font-heading text-3xl font-extrabold text-green-950 mt-1">
                  02 Live
                </h3>
              </div>
            </div>

            {/* Heading for Lucky Draws List */}
            <p className="text-green-900 font-bold mb-4">
              👇 Click on any Lucky Draw card below to view its registered
              users:
            </p>

            {/* All Created Lucky Draws Cards (Static Dummy Data) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {/* Draw Card 1 */}
              <div
                onClick={() => setShowUsers(!showUsers)}
                className="bg-white p-6 rounded-3xl border-2 border-green-900 shadow-md hover:bg-yellow-50 hover:scale-[1.02] transition cursor-pointer"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="bg-green-200 text-green-950 text-xs font-bold px-3 py-1 rounded-full border border-green-900">
                    🟢 Active
                  </span>
                  <Gift className="text-green-800" size={22} />
                </div>
                <h3 className="font-heading font-bold text-xl text-green-950">
                  iPhone 16 Pro Giveaway 📱
                </h3>
                <p className="text-green-800 text-sm mt-1">
                  Prize: 1x iPhone 16 Pro Max
                </p>
                <div className="mt-4 pt-3 border-t border-green-200 flex justify-between items-center">
                  <span className="font-heading font-extrabold text-green-950 flex items-center gap-1">
                    <Users size={18} /> 245 Users
                  </span>
                  <span className="text-xs font-bold text-green-700 underline">
                    View Users →
                  </span>
                </div>
              </div>

              {/* Draw Card 2 */}
              <div
                onClick={() => setShowUsers(!showUsers)}
                className="bg-yellow-300 p-6 rounded-3xl border-2 border-green-900 shadow-md hover:scale-[1.02] transition cursor-pointer"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="bg-white text-green-950 text-xs font-bold px-3 py-1 rounded-full border border-green-900">
                    🟢 Active
                  </span>
                  <Gift className="text-green-950" size={22} />
                </div>
                <h3 className="font-heading font-bold text-xl text-green-950">
                  100K Followers Cash Drop 💸
                </h3>
                <p className="text-green-900 text-sm mt-1">
                  Prize: Rs. 50,000 Cash Prize
                </p>
                <div className="mt-4 pt-3 border-t border-yellow-500 flex justify-between items-center">
                  <span className="font-heading font-extrabold text-green-950 flex items-center gap-1">
                    <Users size={18} /> 140 Users
                  </span>
                  <span className="text-xs font-bold text-green-950 underline">
                    View Users →
                  </span>
                </div>
              </div>

              {/* Draw Card 3 */}
              <div
                onClick={() => setShowUsers(!showUsers)}
                className="bg-white p-6 rounded-3xl border-2 border-green-900 shadow-md hover:bg-yellow-50 hover:scale-[1.02] transition cursor-pointer"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="bg-gray-200 text-gray-800 text-xs font-bold px-3 py-1 rounded-full border border-gray-500">
                    🏆 Completed
                  </span>
                  <Gift className="text-green-800" size={22} />
                </div>
                <h3 className="font-heading font-bold text-xl text-green-950">
                  Gaming PC Setup Draw 🎮
                </h3>
                <p className="text-green-800 text-sm mt-1">
                  Prize: Full RGB Gaming Setup
                </p>
                <div className="mt-4 pt-3 border-t border-green-200 flex justify-between items-center">
                  <span className="font-heading font-extrabold text-green-950 flex items-center gap-1">
                    <Users size={18} /> 85 Users
                  </span>
                  <span className="text-xs font-bold text-green-700 underline">
                    View Users →
                  </span>
                </div>
              </div>
            </div>

            {/* Registered Users Data Box (Opens when clicking a Lucky Draw) */}
            {showUsers && (
              <div className="bg-white p-6 rounded-3xl border-2 border-green-900 shadow-md">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                  <div>
                    <h3 className="font-heading font-extrabold text-2xl text-green-950">
                      Registered Users Data 📋
                    </h3>
                    <p className="text-green-800 text-sm">
                      Showing dummy entries for:{" "}
                      <span className="font-bold">
                        iPhone 16 Pro Giveaway (245 Total Registered)
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button className="bg-green-100 hover:bg-green-200 text-green-950 font-bold text-sm px-4 py-2 rounded-full border-2 border-green-900 cursor-pointer flex items-center gap-2">
                      <Copy size={16} />
                      Copy Share Link
                    </button>
                    <button className="bg-yellow-400 hover:bg-yellow-300 text-green-950 font-bold text-sm px-5 py-2 rounded-full border-2 border-green-950 cursor-pointer">
                      🎲 Pick Lucky Winner
                    </button>
                  </div>
                </div>

                {/* Simple Table of Dummy Registered Users */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-green-900 text-white">
                        <th className="p-3 rounded-tl-xl">Ticket #</th>
                        <th className="p-3">Full Name</th>
                        <th className="p-3">Email Address</th>
                        <th className="p-3">Social Handle</th>
                        <th className="p-3 rounded-tr-xl">Status</th>
                      </tr>
                    </thead>
                    <tbody className="text-green-950 font-medium">
                      <tr className="border-b border-green-200 hover:bg-green-50">
                        <td className="p-3 font-bold">#LN-101</td>
                        <td className="p-3">Ali Khan</td>
                        <td className="p-3">alikhan@example.com</td>
                        <td className="p-3">@alikhan_official</td>
                        <td className="p-3">
                          <span className="bg-green-200 text-green-900 text-xs font-bold px-2.5 py-1 rounded-full">
                            Eligible
                          </span>
                        </td>
                      </tr>

                      <tr className="border-b border-green-200 hover:bg-green-50">
                        <td className="p-3 font-bold">#LN-102</td>
                        <td className="p-3">Sara Ahmed</td>
                        <td className="p-3">sara.ahmed@example.com</td>
                        <td className="p-3">@sara_vlogs</td>
                        <td className="p-3">
                          <span className="bg-green-200 text-green-900 text-xs font-bold px-2.5 py-1 rounded-full">
                            Eligible
                          </span>
                        </td>
                      </tr>

                      <tr className="border-b border-green-200 hover:bg-green-50">
                        <td className="p-3 font-bold">#LN-103</td>
                        <td className="p-3">Bilal Sheikh</td>
                        <td className="p-3">bilal.gamer@example.com</td>
                        <td className="p-3">@bilal_plays</td>
                        <td className="p-3">
                          <span className="bg-yellow-300 text-green-950 text-xs font-bold px-2.5 py-1 rounded-full">
                            👑 Lucky Winner
                          </span>
                        </td>
                      </tr>

                      <tr className="hover:bg-green-50">
                        <td className="p-3 font-bold">#LN-104</td>
                        <td className="p-3">Zainab Malik</td>
                        <td className="p-3">zainab.m@example.com</td>
                        <td className="p-3">@zainab_writes</td>
                        <td className="p-3">
                          <span className="bg-green-200 text-green-900 text-xs font-bold px-2.5 py-1 rounded-full">
                            Eligible
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 2: USER SETTINGS & CHANGE PASSWORD ================= */}
        {activeTab === "settings" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            {/* Profile Info Card */}
            <div className="bg-white p-6 rounded-3xl border-2 border-green-900 shadow-md">
              <h3 className="font-heading font-extrabold text-xl text-green-950 mb-4">
                Creator Profile Details 👤
              </h3>

              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-bold text-green-900 mb-1">
                    Full Name / Stage Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Zain Creator"
                    className="w-full p-3 rounded-xl border-2 border-green-900 bg-green-50 text-green-950 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-green-900 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    defaultValue="creator@lucknow.app"
                    className="w-full p-3 rounded-xl border-2 border-green-900 bg-green-50 text-green-950 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-green-900 mb-1">
                    Instagram / YouTube Channel Link
                  </label>
                  <input
                    type="text"
                    defaultValue="https://instagram.com/zain_giveaways"
                    className="w-full p-3 rounded-xl border-2 border-green-900 bg-green-50 text-green-950 font-medium"
                  />
                </div>

                <button className="mt-2 bg-green-800 hover:bg-green-700 text-white font-heading font-bold py-3 px-6 rounded-full border-2 border-green-950 shadow-md cursor-pointer transition">
                  Save Profile Changes
                </button>
              </div>
            </div>

            {/* Change Password Card */}
            <div className="bg-yellow-300 p-6 rounded-3xl border-2 border-green-900 shadow-md">
              <h3 className="font-heading font-extrabold text-xl text-green-950 mb-4 flex items-center gap-2">
                <Lock size={20} />
                Change Password 🔒
              </h3>

              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-bold text-green-950 mb-1">
                    Current Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full p-3 rounded-xl border-2 border-green-900 bg-white text-green-950"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-green-950 mb-1">
                    New Password
                  </label>
                  <input
                    type="password"
                    placeholder="Enter new password"
                    className="w-full p-3 rounded-xl border-2 border-green-900 bg-white text-green-950"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-green-950 mb-1">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    className="w-full p-3 rounded-xl border-2 border-green-900 bg-white text-green-950"
                  />
                </div>

                <button className="mt-2 bg-green-900 hover:bg-green-800 text-yellow-300 font-heading font-bold py-3 px-6 rounded-full border-2 border-green-950 shadow-md cursor-pointer transition">
                  Update Password ✨
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
