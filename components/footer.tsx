"use client"

import Link from "next/link"
import { Stethoscope } from "lucide-react"
import { useLanguage } from "@/components/language-context"

export default function Footer() {
  const { translate } = useLanguage()

  return (
    <footer className="w-full border-t bg-amber-50 py-6">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5 text-rose-600" />
              <span className="text-lg font-bold text-rose-700">Amal Clinic</span>
            </Link>
            <p className="text-sm text-gray-600 text-center md:text-left">
              {translate("Providing free healthcare to underserved communities in Rhode Island")}
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-2">
            <p className="text-sm text-gray-600">
              {translate("For appointments, call")}:{" "}
              <a href="tel:+14015551234" className="font-medium hover:text-rose-600">
                (401) 555-1234
              </a>
            </p>
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} Amal Clinic. {translate("All rights reserved")}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
