"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock } from "lucide-react"
import { useLanguage } from "@/components/language-context"

export default function ClinicDates() {
  const { translate } = useLanguage()

  // Update the clinic dates and times
  const clinicDates = [
    {
      date: "April 30, 2025",
      day: translate("Wednesday"),
      time: "5:30 PM - 8:30 PM",
      services: ["Primary Care", "Dermatology"],
      notes: translate("Dermatology consultations available"),
      cancelled: false,
    },
    {
      date: "May 21, 2025",
      day: translate("Wednesday"),
      time: "5:30 PM - 8:30 PM",
      services: ["Primary Care"],
      notes: "",
      cancelled: false,
    },
    {
      date: "June 4, 2025",
      day: translate("Wednesday"),
      time: "5:30 PM - 8:30 PM",
      services: ["Primary Care"],
      notes: "",
      cancelled: true,
    },
    {
      date: "June 18, 2025",
      day: translate("Wednesday"),
      time: "5:30 PM - 8:30 PM",
      services: ["Primary Care"],
      notes: "",
      cancelled: false,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {clinicDates.map((clinic, index) => (
        <Card
          key={index}
          className={`overflow-hidden ${clinic.cancelled ? "bg-red-50/50 opacity-60" : ""}`}
        >
          <CardContent className="p-6 relative">
            {clinic.cancelled && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/50">
                <p className="text-red-700 font-bold text-2xl -rotate-15 transform">
                  {translate("CANCELLED")}
                </p>
              </div>
            )}
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <Calendar className="h-5 w-5 text-rose-600 mt-0.5" />
                <div>
                  <p className="font-bold text-rose-700">{clinic.date}</p>
                  <p className="text-sm text-gray-600">{clinic.day}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="h-5 w-5 text-rose-600 mt-0.5" />
                <p className="text-sm text-gray-700">{translate(clinic.time)}</p>
              </div>
              <div>
                <p className="font-medium text-sm">{translate("Services")}:</p>
                <ul className="text-sm text-gray-700 list-disc list-inside">
                  {clinic.services.map((service, idx) => (
                    <li key={idx}>{translate(service)}</li>
                  ))}
                </ul>
              </div>
              {clinic.notes && <p className="text-sm text-gray-600 italic">{clinic.notes}</p>}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
