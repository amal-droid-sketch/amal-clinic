"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Stethoscope, Baby, Microscope } from "lucide-react"
import { useLanguage } from "@/components/language-context"

interface ServiceCardProps {
  title: string
  description: string
  availability: string
  icon: string
}

export default function ServiceCard({ title, description, availability, icon }: ServiceCardProps) {
  const { translate } = useLanguage()

  const getIcon = () => {
    switch (icon) {
      case "stethoscope":
        return <Stethoscope className="h-10 w-10 text-rose-600" />
      case "baby":
        return <Baby className="h-10 w-10 text-rose-600" />
      case "skin":
        return <Microscope className="h-10 w-10 text-rose-600" />
      default:
        return <Stethoscope className="h-10 w-10 text-rose-600" />
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-6">
        <div className="flex flex-col items-center text-center gap-4">
          {getIcon()}
          <h3 className="text-xl font-bold text-rose-700">{translate(title)}</h3>
          <p className="text-gray-700">{translate(description)}</p>
          <p className="text-sm text-gray-600 italic">{translate(availability)}</p>
        </div>
      </CardContent>
    </Card>
  )
}
