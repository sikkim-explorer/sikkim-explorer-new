'use client'

import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faPhone } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
      <a
        href="https://wa.me/919046604477"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white w-12 h-12 flex items-center justify-center rounded-full shadow-lg hover:bg-green-600 transition"
        aria-label="Chat on WhatsApp"
      >
        <FontAwesomeIcon icon={faWhatsapp} className="" />
      </a>
      <a
        href="tel:+919046604477"
        className="bg-blue-500 text-white w-12 h-12 flex items-center justify-center rounded-full shadow-lg hover:bg-blue-600 transition"
        aria-label="Call us"        
      >
        <FontAwesomeIcon icon={faPhone} className="w-5 h-5" />
      </a>
    </div>
  )
}
