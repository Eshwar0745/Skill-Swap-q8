"use client"

import { useState, useCallback } from "react"
import type { Toast } from "@/components/toast"

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = useCallback((toast: Omit<Toast, "id">) => {
    const id = Math.random().toString(36).substr(2, 9)
    setToasts((prev) => [...prev, { ...toast, id }])
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  const toast = useCallback(
    (props: Omit<Toast, "id">) => {
      addToast(props)
    },
    [addToast],
  )

  return {
    toasts,
    toast,
    removeToast,
  }
}
