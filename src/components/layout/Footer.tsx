import { FOOTER_PARAGRAPH } from '../../data/staticContent'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-sm leading-relaxed mb-6">{FOOTER_PARAGRAPH}</p>
        <p className="text-xs text-gray-500">
          &copy; 2026 UK Magar Association Wembley, Middlesex Branch - All Rights Reserved
        </p>
      </div>
    </footer>
  )
}
