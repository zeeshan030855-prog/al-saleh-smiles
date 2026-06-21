import React from 'react'
import { motion } from 'framer-motion'
import { RiToothLine } from 'react-icons/ri'
import {
  FaInstagram, FaTwitter, FaFacebookF, FaSnapchatGhost, FaTiktok, FaWhatsapp
} from 'react-icons/fa'
import { FiArrowRight, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

const quickLinks = ['Home', 'Services', 'Our Doctors', 'Before & After', 'Testimonials', 'Contact']
const services = [
  'Dental Implants', 'Hollywood Smile', 'Orthodontics',
  'Teeth Whitening', 'Root Canal', 'Pediatric Dentistry',
]

const socials = [
  { icon: <FaInstagram />, href: '#', label: 'Instagram', color: 'hover:bg-pink-500' },
  { icon: <FaTwitter />, href: '#', label: 'Twitter / X', color: 'hover:bg-sky-500' },
  { icon: <FaSnapchatGhost />, href: '#', label: 'Snapchat', color: 'hover:bg-yellow-400' },
  { icon: <FaTiktok />, href: '#', label: 'TikTok', color: 'hover:bg-slate-900' },
  { icon: <FaFacebookF />, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
  { icon: <FaWhatsapp />, href: 'https://wa.me/966501234567', label: 'WhatsApp', color: 'hover:bg-emerald-500' },
]

export default function Footer() {
  const handleNav = (e, href) => {
    e.preventDefault()
    const sectionId = '#' + href.toLowerCase().replace(/ /g, '-').replace(/&/g, '').replace(/\//g, '').replace(/\s+/g, '-')
    const map = {
      '#home': '#home', '#services': '#services', '#our-doctors': '#doctors',
      '#before-after': undefined, '#testimonials': '#testimonials', '#contact': '#contact',
    }
    const target = document.querySelector(map[sectionId] || sectionId)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-primary-dark text-white">
      {/* Top band */}
      <div className="bg-primary/90 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <h3 className="font-display text-2xl font-bold mb-1">Ready for Your Best Smile?</h3>
              <p className="text-white/70 text-sm">First consultation is always free. No pressure, no obligations.</p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="#appointment"
                onClick={(e) => { e.preventDefault(); document.querySelector('#appointment')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="flex items-center gap-2 bg-white text-primary font-bold px-6 py-3 rounded-full hover:bg-slate-50 transition-colors shadow-md"
              >
                Book Free Consultation <FiArrowRight />
              </a>
              <a
                href="https://wa.me/966501234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-full hover:bg-[#1fba59] transition-colors shadow-md"
              >
                <FaWhatsapp className="text-lg" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center">
                <RiToothLine className="text-white text-xl" />
              </div>
              <div>
                <span className="font-display font-bold text-lg block">Al Saleh Smiles</span>
                <span className="text-white/50 text-[10px] tracking-widest uppercase">Premium Dental Clinic</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Delivering world-class dental care with precision and compassion since 2009. Your smile is our legacy.
            </p>
            <div className="flex gap-2 flex-wrap">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-all duration-200 ${s.color}`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    onClick={(e) => handleNav(e, link)}
                    className="text-white/60 text-sm hover:text-white transition-colors flex items-center gap-1.5 group"
                  >
                    <FiArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-5">Our Services</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }) }}
                    className="text-white/60 text-sm hover:text-white transition-colors flex items-center gap-1.5 group"
                  >
                    <FiArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-5">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-sm text-white/60">
                <FiMapPin className="mt-0.5 text-primary flex-shrink-0" />
                <span>King Fahd Road, Al Khobar 34441, Eastern Province, Saudi Arabia</span>
              </div>
              <a href="tel:+966501234567" className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors">
                <FiPhone className="text-primary flex-shrink-0" />
                +966 50 123 4567
              </a>
              <a href="mailto:hello@alsalehsmiles.sa" className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors">
                <FiMail className="text-primary flex-shrink-0" />
                hello@alsalehsmiles.sa
              </a>
              <div className="pt-3 border-t border-white/10">
                <p className="text-xs text-white/40 font-medium uppercase tracking-wider mb-2">Hours</p>
                <p className="text-white/60 text-sm">Sat – Thu: 9am – 9pm</p>
                <p className="text-white/60 text-sm">Friday: 4pm – 9pm</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Al Saleh Smiles Dental Clinic. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/70 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/70 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
