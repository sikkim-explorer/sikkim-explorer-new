'use client'

import { useState, useEffect } from 'react'
import { packages } from '@/constants'

type Props = {
  presetPackage?: string
}

export default function TripForm({ presetPackage = '' }: Props) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    startDate: '',
    endDate: '',
    class: '',
    package: presetPackage,
    adults: '',
    children: '',
    notes: '',
  })


useEffect(() => {
  if (!presetPackage) return

  const exists = packages.some(p => p.id === presetPackage)
  if (exists) {
    setForm(prev => ({ ...prev, package: presetPackage }))
  }
}, [presetPackage])


  // Change handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!form.class || !form.package) {
      alert('Please select both Package Class and Package')
      return
    }

    alert('Form submitted. Connect to your backend handler.')
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
      {/* Full Name */}
      <input
        name="name"
        type="text"
        placeholder="Full Name*"
        value={form.name}
        onChange={handleChange}
        required
        className="px-4 py-2 rounded-md border border-gray-300"
      />

      {/* Phone */}
      <input
        name="phone"
        type="tel"
        placeholder="Phone Number*"
        value={form.phone}
        onChange={handleChange}
        required
        className="px-4 py-2 rounded-md border border-gray-300"
      />

      {/* Email */}
      <input
        name="email"
        type="email"
        placeholder="Email Address (Optional)"
        value={form.email}
        required
        onChange={handleChange}
        className="px-4 py-2 rounded-md border border-gray-300 sm:col-span-2"
      />

      {/* Start Date */}
      <input
        type="text"
        name="startDate"
        onFocus={e => (e.target.type = 'date')}
        placeholder="Trip Start Date*"
        value={form.startDate}
        onChange={handleChange}
        required
        className="px-4 py-2 rounded-md border border-gray-300"
      />

      {/* End Date */}
      <input
        type="text"
        name="endDate"
        onFocus={e => (e.target.type = 'date')}
        placeholder="Trip End Date*"
        value={form.endDate}
        onChange={handleChange}
        required
        className="px-4 py-2 rounded-md border border-gray-300"
      />

      {/* Package Class */}
      <select
        name="class"
        value={form.class}
        onChange={handleChange}
        required
        className="px-4 py-2 rounded-md border border-gray-300"
      >
        <option value="" disabled>Select Package Class</option>
        <option value="budget">Budget</option>
        <option value="standard">Standard</option>
        <option value="luxury">Luxury</option>
      </select>

      {/* Package Preference */}
      <select
  name="package"
  value={form.package}
  onChange={handleChange}
  required
  className="px-4 py-2 rounded-md border border-gray-300"
>
  <option value="" disabled>Select Preferred Package</option>
  {packages.map(pkg => (
    <option key={pkg.id} value={pkg.id}>
      {pkg.title}
    </option>
  ))}
</select>

      {/* Adults */}
      <input
        name="adults"
        type="number"
        min={0}
        placeholder="Number of Adults*"
        value={form.adults}
        onChange={handleChange}
        required
        className="px-4 py-2 rounded-md border border-gray-300"
      />

      {/* Children */}
      <input
        name="children"
        type="number"
        min={0}
        placeholder="Number of Children*"
        value={form.children}
        onChange={handleChange}
        className="px-4 py-2 rounded-md border border-gray-300"
      />

      {/* Notes */}
      <textarea
        name="notes"
        rows={4}
        placeholder="Anything you'd like us to know (Optional)"
        value={form.notes}
        onChange={handleChange}
        className="px-4 py-2 rounded-md border border-gray-300 sm:col-span-2"
      />

      {/* Submit Button */}
      <button
        type="submit"
        className="sm:col-span-2 mt-2 w-full py-3 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition font-medium"
      >
        Start Your Sikkim Trip
      </button>
    </form>
  )
}
