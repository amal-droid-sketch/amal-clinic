"use client"

import Link from "next/link"
import { Stethoscope, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import LanguageSelector from "@/components/language-selector"
import { useState } from "react"
import { useLanguage } from "@/components/language-context"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { translate } = useLanguage()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex flex-col items-center">
            <img src="/amal_logo.png" alt="Amal Clinic Logo" className="h-8 w-8" />
            <img src="/esperanza_logo.png" alt="Esperanza Logo" className="h-6 w-auto" />
          </div>
          <span className="text-xl font-bold text-rose-700">{translate("Amal Clinic")}</span>
        </Link>
        <nav className="hidden md:flex gap-6 items-center">
          <Link href="/#dates" className="text-sm font-medium hover:text-rose-600 transition-colors">
            {translate("Clinic Dates")}
          </Link>
          <Link href="/#services" className="text-sm font-medium hover:text-rose-600 transition-colors">
            {translate("Services")}
          </Link>
          <Link href="/#mission" className="text-sm font-medium hover:text-rose-600 transition-colors">
            {translate("Mission")}
          </Link>
          <Link href="/#contact" className="text-sm font-medium hover:text-rose-600 transition-colors">
            {translate("Contact")}
          </Link>
          <LanguageSelector />
          <Button asChild size="sm" className="bg-rose-600 hover:bg-rose-700">
            <a href="tel:+14013731715">{translate("Call for Appointment")}</a>
          </Button>
        </nav>
        <div className="flex md:hidden items-center gap-4">
          <LanguageSelector />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 mt-8">
                <Link
                  href="/#dates"
                  className="text-lg font-medium hover:text-rose-600 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {translate("Clinic Dates")}
                </Link>
                <Link
                  href="/#services"
                  className="text-lg font-medium hover:text-rose-600 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {translate("Services")}
                </Link>
                <Link
                  href="/#mission"
                  className="text-lg font-medium hover:text-rose-600 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {translate("Mission")}
                </Link>
                <Link
                  href="/#contact"
                  className="text-lg font-medium hover:text-rose-600 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {translate("Contact")}
                </Link>
                <Button asChild size="sm" className="bg-rose-600 hover:bg-rose-700 mt-4">
                  <a href="tel:+14013731715">{translate("Call for Appointment")}</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
