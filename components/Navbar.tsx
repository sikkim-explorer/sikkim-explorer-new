"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import TripFormModal from "./tripFormModal";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  const isActive = (path: string) => pathname === path;

  return (
    <>
      {/* Top Nav */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-8 py-8 ">
          {/* Branding */}
          <div className={`${menuOpen ? "invisible" : "visible"}`}>
            <Link href="/">
              <Image
                src="/logo.png"
                alt="Sikkim Explorer Logo"
                width={110}
                height={110}
                priority
              />
            </Link>
          </div>

          {/* Right side (Mobile) */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setFormOpen(true)}
              className="md:hidden bg-orange-500 text-white px-4 py-2 rounded-md font-button text-sm hover:bg-orange-600 transition"
            >
              Enquire Now
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden text-3xl text-gray-700"
              aria-label="Open menu"
            >
              ☰
            </button>
          </div>

          {/* Desktop Nav */}
          <ul className="hidden md:flex gap-6 text-sm font-medium items-center">
            <li>
              <Link href="/" className={isActive("/") ? "text-orange-500" : ""}>
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className={isActive("/about") ? "text-orange-500" : ""}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/destinations"
                className={isActive("/destinations") ? "text-orange-500" : ""}
              >
                Destinations
              </Link>
            </li>
            <li>
              <Link
                href="/packages/north-sikkim"
                className={
                  pathname.startsWith("/packages") ? "text-orange-500" : ""
                }
              >
                Packages
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className={isActive("/contact") ? "text-orange-500" : ""}
              >
                Contact
              </Link>
            </li>
            <li>
              <button
                onClick={() => setFormOpen(true)}
                className="bg-orange-500 text-white px-4 py-2 rounded-md font-button text-sm hover:bg-orange-600 transition"
              >
                Enquire Now
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <div
        className={`fixed inset-0 z-50 bg-white transform transition-transform duration-300 ease-in-out flex flex-col items-center ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close button */}
        <div className="w-full flex justify-end p-6">
          <button
            onClick={() => setMenuOpen(false)}
            className="text-3xl font-bold text-gray-600"
          >
            ×
          </button>
        </div>

        {/* Nav Links */}
        <ul className="space-y-6 text-lg font-medium text-center mt-12">
          <li>
            <Link href="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" onClick={() => setMenuOpen(false)}>
              About
            </Link>
          </li>
          <li>
            <Link href="/destinations" onClick={() => setMenuOpen(false)}>
              Destinations
            </Link>
          </li>
          <li>
            <Link
              href="/packages/north-sikkim"
              onClick={() => setMenuOpen(false)}
            >
              Packages
            </Link>
          </li>
          {/* <li>
            <Link href="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
          </li> */}
        </ul>

        {/* Enquire Now Button (centered) */}
        <button
          onClick={() => {
            setFormOpen(true);
            setMenuOpen(false);
          }}
          className="w-11/12 max-w-xs mt-12 mb-6 py-3 bg-orange-500 text-white rounded-md font-button hover:bg-orange-600 transition"
        >
          Enquire Now
        </button>
      </div>

      {/* Modal */}
      <TripFormModal open={formOpen} onClose={() => setFormOpen(false)} />
    </>
  );
}
