import { useEffect, useState } from "react"
import { Navigate, Route, Routes, useLocation } from "react-router-dom"
import HomePage from "./pages/home"
import AdmissionForm from "./components/admission/form"
import { checkServerHealth } from "./lib/api"
import "./App.css"

const sectionMetadata: Record<string, { title: string; description: string }> = {
  banner: {
    title: "Home",
    description: "Discover Conquest School, a supportive learning community focused on student growth, curiosity, and opportunity.",
  },
  about: {
    title: "About",
    description: "Learn about Conquest School’s caring community and its commitment to helping every student build knowledge and confidence.",
  },
  academics: {
    title: "Academics",
    description: "Explore Conquest School learning programs for kindergarten, elementary, junior, and senior students.",
  },
  "campus-life": {
    title: "Campus Life",
    description: "See how Conquest School students learn, connect, and grow through campus life and daily activities.",
  },
  admission: {
    title: "Admission",
    description: "Find out how to apply for admission to Conquest School and take the next step in your child’s education.",
  },
  contact: {
    title: "Contact",
    description: "Contact Conquest School for information about enrollment, school programs, and family support.",
  },
}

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

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="mb-10 flex items-center justify-between">
          <SkeletonBlock className="h-8 w-64" />
          <SkeletonBlock className="h-5 w-20" />
        </div>
        <div className="flex flex-wrap justify-center gap-6 lg:justify-start">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="w-80 space-y-4">
              <SkeletonBlock className="h-60 w-full" />
              <SkeletonBlock className="h-7 w-3/5" />
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-4/5" />
              <SkeletonBlock className="h-10 w-28" />
            </div>
          ))}
        </div>
      </section>

      <section className="flex min-h-96 flex-col bg-teal-900 md:flex-row">
        <SkeletonBlock className="skeleton-on-teal h-72 w-full rounded-none md:h-96 md:w-1/2" />
        <div className="flex flex-1 flex-col justify-center gap-8 px-8 py-12 md:px-14">
          <SkeletonBlock className="skeleton-on-teal-light h-10 w-4/5" />
          <SkeletonBlock className="skeleton-on-teal-light h-14 w-52" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="mb-10 flex items-center justify-between">
          <SkeletonBlock className="h-8 w-48" />
          <SkeletonBlock className="h-5 w-20" />
        </div>
        <div className="flex flex-wrap justify-center gap-6 lg:justify-start">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="w-80 space-y-4">
              <SkeletonBlock className="h-60 w-full" />
              <SkeletonBlock className="h-7 w-3/5" />
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-4/5" />
            </div>
          ))}
        </div>
      </section>

      <section className="flex min-h-80 flex-col items-center justify-center gap-8 bg-teal-900 px-5 py-12">
        <SkeletonBlock className="skeleton-on-teal-light h-10 w-64" />
        <SkeletonBlock className="skeleton-on-teal-light h-16 w-full max-w-xl" />
      </section>

      <footer className="grid min-h-96 gap-10 bg-teal-50 px-8 py-12 md:grid-cols-3 md:px-14">
        <div className="space-y-5">
          <SkeletonBlock className="h-24 w-24" />
          <SkeletonBlock className="h-4 w-full" />
          <SkeletonBlock className="h-4 w-5/6" />
          <SkeletonBlock className="h-4 w-2/3" />
        </div>
        {Array.from({ length: 2 }, (_, column) => (
          <div key={column} className="space-y-5 md:pt-4">
            {Array.from({ length: 5 }, (_, row) => (
              <SkeletonBlock key={row} className="h-5 w-40" />
            ))}
          </div>
        ))}
        <SkeletonBlock className="h-5 w-72 md:col-span-3" />
      </footer>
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
  const location = useLocation()

  useEffect(() => {
    const controller = new AbortController()

    checkServerHealth(controller.signal)
      .then(({ status }) => {
        document.documentElement.dataset.serverConnection = status
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return
        document.documentElement.dataset.serverConnection = "unavailable"
        if (import.meta.env.DEV) {
          console.warn("Could not connect to the Go server. Start it with `cd server && go run .`.", error)
        }
      })

    return () => controller.abort()
  }, [])

  useEffect(() => {
    const updateSectionMetadata = () => {
      const section = location.pathname === "/admission"
        ? "admission"
        : window.location.hash.slice(1)
      const metadata = sectionMetadata[section] ?? sectionMetadata.banner
      document.title = `Conquest School | ${metadata.title}`

      const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
      description?.setAttribute("content", metadata.description)

      document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
        ?.setAttribute("content", metadata.description)
      document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')
        ?.setAttribute("content", metadata.description)
    }

    updateSectionMetadata()
    window.addEventListener("hashchange", updateSectionMetadata)
    return () => window.removeEventListener("hashchange", updateSectionMetadata)
  }, [location.pathname])

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), getSkeletonDuration())
    return () => window.clearTimeout(timer)
  }, [])

  if (isLoading) return <HomeSkeleton />

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/admission"
        element={(
          <main className="min-h-screen bg-white px-5 py-8 md:px-10">
            <AdmissionForm />
          </main>
        )}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
