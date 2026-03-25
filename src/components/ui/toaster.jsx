"use client"

import { useToast } from "@/components/ui/use-toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2">
      {toasts.map(({ id, title, description }) => (
        <div
          key={id}
          className="rounded-lg bg-black text-white px-4 py-3 shadow-lg"
        >
          {title && <div className="font-semibold">{title}</div>}
          {description && <div className="text-sm">{description}</div>}
        </div>
      ))}
    </div>
  )
}