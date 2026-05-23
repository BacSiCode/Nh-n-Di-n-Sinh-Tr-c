"use client"

import dynamic from "next/dynamic"

const LivenessApp = dynamic(() => import("./liveness-app"), { ssr: false })

export default function Page() {
  return <LivenessApp />
}
