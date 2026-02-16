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
              <div className="flex flex-col items-center">
                <img src="/amal_logo.png" alt="Amal Clinic Logo" className="h-8 w-8" />
                <img src="/esperanza_logo.png" alt="Esperanza Logo" className="h-6 w-auto" />
              </div>
              <span className="text-lg font-bold text-rose-700">Amal Clinic</span>
            </Link>
            <p className="text-sm text-gray-600 text-center md:text-left">
              {translate("Clinica Esperanza/Hope Clinic serves as the home of Amal Clinic. Through this partnership, we provide free healthcare services to uninsured patients throughout Rhode Island.")}
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-2">
            <div className="flex flex-col items-center md:items-end gap-1">
              <p className="text-sm text-gray-600">
                {translate("For appointments, call")}:{" "}
                <a href="tel:+14013731715" className="font-medium hover:text-rose-600">
                  (401) 373-1715
                </a>
              </p>
              <p className="text-sm text-gray-600">
                {translate("Or email")}:{" "}
                <a href="mailto:amalclinic@aplacetobehealthy.org" className="font-medium hover:text-rose-600 break-all">
                  amalclinic@aplacetobehealthy.org
                </a>
              </p>
            </div>
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} Amal Clinic. {translate("All rights reserved")}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
