import { useEffect, useState } from "react"
import HomePage from "./pages/home"
import "./App.css"

function SkeletonBlock({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`skeleton-block ${className}`} />
}

function HomeSkeleton() {
  return (
    <main className="min-h-screen bg-white" role="status" aria-label="Loading Conquest School">
      <span className="sr-only">Loading Conquest School…</span>
      <div className="flex h-20 items-center justify-between px-8 md:px-12">
        <SkeletonBlock className="h-8 w-36" />
        <div className="hidden items-center gap-8 md:flex">
          {Array.from({ length: 6 }, (_, index) => <SkeletonBlock key={index} className="h-4 w-16" />)}
        </div>
        <SkeletonBlock className="h-9 w-9 rounded-md md:hidden" />
      </div>

      <section className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-8 md:flex-row md:items-center md:gap-12 md:px-10 lg:py-12">
        <div className="flex-1 space-y-5 md:pl-8">
          <SkeletonBlock className="h-9 w-4/5 md:h-12" />
          <SkeletonBlock className="h-9 w-3/5 md:h-12" />
          <SkeletonBlock className="h-9 w-2/3 md:h-12" />
        </div>
        <SkeletonBlock className="h-64 w-full rounded-md md:h-80 md:flex-1" />
      </section>

      <section className="mx-5 mt-10 flex flex-col gap-8 rounded-lg bg-teal-50 p-6 md:mx-10 md:flex-row md:items-center md:p-10">
        <SkeletonBlock className="h-72 w-full rounded-md md:h-80 md:w-5/12" />
        <div className="flex-1 space-y-5">
          <SkeletonBlock className="h-8 w-2/3" />
          <SkeletonBlock className="h-4 w-full" />
          <SkeletonBlock className="h-4 w-11/12" />
          <SkeletonBlock className="h-4 w-4/5" />
          <SkeletonBlock className="mt-8 h-12 w-28" />
        </div>
      </section>
    </main>
  )
}

function getSkeletonDuration() {
  const connection = (navigator as Navigator & {
    connection?: { effectiveType?: string; downlink?: number }
  }).connection

  const slowConnectionType = ["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "")
  const lowDownlink = connection?.downlink !== undefined && connection.downlink < 1.5

  return slowConnectionType || lowDownlink ? 5000 : 3000
}

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), getSkeletonDuration())
    return () => window.clearTimeout(timer)
  }, [])

  return isLoading ? <HomeSkeleton /> : <HomePage />
}

export default App
