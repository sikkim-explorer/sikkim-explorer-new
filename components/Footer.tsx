import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faInstagram } from '@fortawesome/free-brands-svg-icons'
import { faPhone } from '@fortawesome/free-solid-svg-icons'


export default function Footer() {
  return (
    <footer className="bg-[#fffcfa] py-12 px-6 mt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-700">
        {/* Branding */}
        <div className="flex flex-col items-start gap-4">
          <Image src="/assets/images/logo.png" alt="Logo" width={48} height={48} />
          <p className="text-sm">
            Explore North, East, and West Sikkim with curated tour packages by Sikkim Explorer Travels. We focus on wellness tourism, connecting you with Sikkim’s rich culture and heritage.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-orange-500">Home</Link></li>
            <li><Link href="/about" className="hover:text-orange-500">About</Link></li>
            <li><Link href="/destinations" className="hover:text-orange-500">Destinations</Link></li>
            <li><Link href="/packages/north-sikkim" className="hover:text-orange-500">Packages</Link></li>
            <li><Link href="/contact" className="hover:text-orange-500">Contact</Link></li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h4 className="font-semibold mb-4">Connect With Us</h4>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <FontAwesomeIcon icon={faInstagram} className="text-pink-600 w-4 h-4" />

              <a href="https://instagram.com/sikkim.explorer" target="_blank" rel="noreferrer">Instagram</a>
            </li>
            <li className="flex items-center gap-2">
              <FontAwesomeIcon icon={faFacebook} className="text-blue-600 w-4 h-4" />
              <a href="https://facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            </li>
            <li className="flex items-center gap-2">
              <FontAwesomeIcon icon={faPhone} className="text-blue-600 w-4 h-4" />
              <a href="tel:+919046604477" target="_blank" rel="noreferrer">+91 90466 04477</a>
            </li>
          </ul>
        </div>
      </div>

      <p className="text-center text-xs text-gray-500 mt-10">© {new Date().getFullYear()} Copyright Sikkim Explorer 2025. All rights reserved.</p>
    </footer>
  )
}
