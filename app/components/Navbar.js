"use client";
import Link from "next/link";
import React, { useState, Suspense } from "react";
import { Menu, X } from "lucide-react";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

const Navbar = () => {
  const [showX, setshowX] = useState(false);

  return (
    <>
      <div className="min-w-full md:px-12 px-6 py-4 text-white bg-green-900 border-b-4 border-yellow-400 flex md:justify-around justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/logo.svg"
            alt="Luck Now Logo"
            className="w-11 h-11 hover:rotate-6 transition"
          />
          <h1 className="text-2xl font-heading font-extrabold tracking-wide">
            Luck <span className="text-yellow-400">Now!</span>
          </h1>
        </Link>

        {/* Desktop Links */}
        <div className="flex gap-8 justify-items-center">
          <div className="md:flex hidden items-center gap-8">
            <ul className="flex justify-center items-center gap-8">
              {["Home", "About", "Contact"].map((item, index) => (
                <Link key={index} href={`/${item}`}>
                  <li className="hover:text-yellow-300 hover:scale-105 duration-200 transition-all cursor-pointer font-body font-semibold text-lg">
                    {item}
                  </li>
                </Link>
              ))}
            </ul>
          </div>
          {/* Clerk Login / Sign Up Buttons */}
          <div className="flex items-center gap-3">
            <Suspense>
              <Show when="signed-out">
                <SignInButton forceRedirectUrl="http://localhost:3000/dashboard">
                  <button className="text-yellow-300 hover:text-white font-semibold cursor-pointer">
                    Sign In
                  </button>
                </SignInButton>
                <SignUpButton
                         forceRedirectUrl="http://localhost:3000/dashboard"
                >
                  <button className="bg-yellow-400 hover:bg-yellow-300 text-green-950 font-bold md:px-4 md:py-2 px-2 py-1 md:text-md text-2xs rounded-full flex gap-1 border-2 border-green-950 cursor-pointer transition">
                    Sign Up <span className="md:flex hidden">✨</span>
                  </button>
                </SignUpButton>
              </Show>
              <Show when="signed-in">
                <UserButton />
              </Show>
            </Suspense>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden block cursor-pointer">
          {showX ? (
            <X size={28} onClick={() => setshowX(!showX)} />
          ) : (
            <Menu size={28} onClick={() => setshowX(!showX)} />
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
      {showX && (
        <div className="min-w-full bg-green-800 text-white px-8 py-4 border-b-4 border-yellow-400 md:hidden">
          <ul className="flex flex-col justify-center gap-3">
            {["Home", "About", "Contact"].map((item, index) => (
              <Link key={index} href={`/${item}`}>
                <li className="hover:text-yellow-300 duration-200 transition-all cursor-pointer font-body font-semibold text-lg">
                  {item}
                </li>
              </Link>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;
