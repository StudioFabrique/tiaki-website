"use client"

import { useSyncExternalStore } from "react"
import { useReducedMotion } from "motion/react"

const attribute = "data-a11y-reduce-motion"

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: [attribute],
  })

  return () => observer.disconnect()
}

function getSnapshot() {
  return document.documentElement.hasAttribute(attribute)
}

function getServerSnapshot() {
  return false
}

export function useEffectiveReducedMotion(): boolean {
  const systemPreference = useReducedMotion()

  const userPreference = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )

  return Boolean(systemPreference || userPreference)
}