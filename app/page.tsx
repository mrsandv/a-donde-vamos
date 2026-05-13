"use client"

import { useState, useCallback } from "react"
import {
  Flame,
  Zap,
  Link as LinkIcon,
  Sparkles,
  Plus,
  MapPin,
  Tag,
  ThumbsUp,
  CircleCheck,
  ExternalLink,
  Users,
  Calendar,
  TrendingUp,
  TrendingDown,
  Minus,
  Archive,
} from "lucide-react"

// ─── Types ──────────────────────────────────────────────────────────

interface Place {
  id: string
  name: string
  category: string
  location: string
  enthusiasm: number
  votes: number
  totalVoters: number
  addedBy: string
  addedAt: string
  visited: boolean
  visitedAt?: string
  postVisitScore?: number
  mapsUrl?: string
}

const CATEGORIES = [
  "Tacos", "Speakeasy", "Sushi", "Pizza", "Brunch", "Fine Dining",
  "BBQ", "Ramen", "Coffee", "Wine Bar", "Street Food", "Bakery",
  "Seafood", "Cocktails",
] as const

type CategoryType = (typeof CATEGORIES)[number]

const CATEGORY_COLORS: Record<string, string> = {
  Tacos: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  Speakeasy: "bg-violet-500/15 text-violet-400 border-violet-500/20",
  Sushi: "bg-rose-500/15 text-rose-400 border-rose-500/20",
  Pizza: "bg-orange-500/15 text-orange-400 border-orange-500/20",
  Brunch: "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",
  "Fine Dining": "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  BBQ: "bg-red-500/15 text-red-400 border-red-500/20",
  Ramen: "bg-sky-500/15 text-sky-400 border-sky-500/20",
  Coffee: "bg-stone-500/15 text-stone-400 border-stone-500/20",
  "Wine Bar": "bg-fuchsia-500/15 text-fuchsia-400 border-fuchsia-500/20",
  "Street Food": "bg-lime-500/15 text-lime-400 border-lime-500/20",
  Bakery: "bg-pink-500/15 text-pink-400 border-pink-500/20",
  Seafood: "bg-cyan-500/15 text-cyan-400 border-cyan-500/20",
  Cocktails: "bg-indigo-500/15 text-indigo-400 border-indigo-500/20",
}

// ─── Demo Data ──────────────────────────────────────────────────────

const DEMO_PLACES: Place[] = [
  { id: "1", name: "Los Tacos No. 1", category: "Tacos", location: "Chelsea Market, NYC", enthusiasm: 92, votes: 7, totalVoters: 8, addedBy: "Maya", addedAt: "2026-02-20", visited: false, mapsUrl: "https://maps.google.com/?cid=example1" },
  { id: "2", name: "Attaboy", category: "Speakeasy", location: "Lower East Side, NYC", enthusiasm: 85, votes: 6, totalVoters: 8, addedBy: "Jake", addedAt: "2026-02-18", visited: false, mapsUrl: "https://maps.google.com/?cid=example2" },
  { id: "3", name: "Sugarfish", category: "Sushi", location: "Flatiron, NYC", enthusiasm: 78, votes: 5, totalVoters: 8, addedBy: "Priya", addedAt: "2026-02-15", visited: false, mapsUrl: "https://maps.google.com/?cid=example3" },
  { id: "4", name: "Scarr's Pizza", category: "Pizza", location: "LES, NYC", enthusiasm: 71, votes: 5, totalVoters: 8, addedBy: "Leo", addedAt: "2026-02-22", visited: false, mapsUrl: "https://maps.google.com/?cid=example4" },
  { id: "5", name: "Ippudo", category: "Ramen", location: "East Village, NYC", enthusiasm: 64, votes: 4, totalVoters: 8, addedBy: "Sophie", addedAt: "2026-02-10", visited: false, mapsUrl: "https://maps.google.com/?cid=example5" },
  { id: "6", name: "Devocion", category: "Coffee", location: "Williamsburg, BK", enthusiasm: 58, votes: 4, totalVoters: 8, addedBy: "Carlos", addedAt: "2026-02-08", visited: false, mapsUrl: "https://maps.google.com/?cid=example6" },
  { id: "7", name: "Peter Luger", category: "Fine Dining", location: "Williamsburg, BK", enthusiasm: 88, votes: 7, totalVoters: 8, addedBy: "Maya", addedAt: "2026-01-15", visited: true, visitedAt: "2026-01-28", postVisitScore: 82, mapsUrl: "https://maps.google.com/?cid=example7" },
  { id: "8", name: "Hometown BBQ", category: "BBQ", location: "Red Hook, BK", enthusiasm: 75, votes: 6, totalVoters: 8, addedBy: "Jake", addedAt: "2026-01-10", visited: true, visitedAt: "2026-01-20", postVisitScore: 91, mapsUrl: "https://maps.google.com/?cid=example8" },
  { id: "9", name: "Death & Co", category: "Cocktails", location: "East Village, NYC", enthusiasm: 82, votes: 6, totalVoters: 8, addedBy: "Priya", addedAt: "2026-01-05", visited: true, visitedAt: "2026-01-18", postVisitScore: 79, mapsUrl: "https://maps.google.com/?cid=example9" },
  { id: "10", name: "Okonomi", category: "Brunch", location: "Williamsburg, BK", enthusiasm: 69, votes: 5, totalVoters: 8, addedBy: "Sophie", addedAt: "2025-12-28", visited: true, visitedAt: "2026-01-12", postVisitScore: 74, mapsUrl: "https://maps.google.com/?cid=example10" },
]

// ─── Sub-components ─────────────────────────────────────────────────

function GroupPulse({ activeCravings, totalMembers }: { activeCravings: number; totalMembers: number }) {
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center size-8 rounded-lg bg-primary/10">
          <Flame className="size-4 text-primary" />
        </div>
        <div>
          <h1 className="text-sm font-semibold tracking-tight text-foreground">The Shortlist</h1>
          <p className="text-xs text-muted-foreground">NYC Crew</p>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5">
        <Zap className="size-3.5 text-primary" />
        <span className="text-xs font-medium text-primary">{activeCravings} Active</span>
        <span className="text-xs text-muted-foreground">/ {totalMembers}</span>
      </div>
    </header>
  )
}

function EnthusiasmGauge({ value }: { value: number }) {
  const barColor = value >= 80 ? "bg-primary" : value >= 60 ? "bg-emerald-500" : value >= 40 ? "bg-amber-500" : "bg-muted-foreground"
  const textColor = value >= 80 ? "text-primary" : value >= 60 ? "text-emerald-400" : value >= 40 ? "text-amber-400" : "text-muted-foreground"
  const label = value >= 90 ? "On Fire" : value >= 75 ? "High" : value >= 55 ? "Warm" : value >= 35 ? "Mild" : "Low"

  return (
    <div className="flex items-center gap-2.5 w-full">
      <div className="relative flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
        <div
          className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ease-out ${barColor}`}
          style={{ width: `${value}%` }}
        />
        {value >= 70 && (
          <div className="absolute inset-0 flex items-center">
            {[25, 50, 75].map((tick) => (
              <div key={tick} className="absolute h-full w-px bg-background/30" style={{ left: `${tick}%` }} />
            ))}
          </div>
        )}
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <span className={`text-xs font-mono font-semibold tabular-nums ${textColor}`}>{value}</span>
        <span className={`text-[10px] opacity-60 ${textColor}`}>{label}</span>
      </div>
    </div>
  )
}

function SmartInputBar({ onAddPlace }: { onAddPlace: (p: { name: string; category: CategoryType; location: string; mapsUrl?: string }) => void }) {
  const [url, setUrl] = useState("")
  const [isExpanded, setIsExpanded] = useState(false)
  const [name, setName] = useState("")
  const [category, setCategory] = useState<CategoryType>("Tacos")
  const [location, setLocation] = useState("")
  const [isParsing, setIsParsing] = useState(false)

  const handleMagicPaste = () => {
    if (!url.trim()) return
    setIsParsing(true)
    setTimeout(() => {
      setName("Parsed Place Name")
      setLocation("Parsed Location")
      setIsParsing(false)
      setIsExpanded(true)
    }, 800)
  }

  const handleSubmit = () => {
    if (!name.trim() || !location.trim()) return
    onAddPlace({ name: name.trim(), category, location: location.trim(), mapsUrl: url.trim() || undefined })
    setUrl("")
    setName("")
    setCategory("Tacos")
    setLocation("")
    setIsExpanded(false)
  }

  return (
    <div className="px-4 py-3">
      <div className="rounded-xl border border-border bg-card p-3 transition-all">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center size-8 rounded-lg bg-secondary shrink-0">
            <LinkIcon className="size-4 text-muted-foreground" />
          </div>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onFocus={() => !isExpanded && setIsExpanded(true)}
            placeholder="Paste a Google Maps link..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
          />
          <button
            onClick={handleMagicPaste}
            disabled={isParsing}
            className="flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/20 disabled:opacity-50"
            aria-label="Auto-detect place details from URL"
          >
            <Sparkles className={`size-3.5 ${isParsing ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Magic Link</span>
          </button>
        </div>

        {isExpanded && (
          <div className="mt-3 flex flex-col gap-3 border-t border-border pt-3">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center size-8 rounded-lg bg-secondary shrink-0">
                <Tag className="size-4 text-muted-foreground" />
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Place name"
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center size-8 rounded-lg bg-secondary shrink-0">
                <MapPin className="size-4 text-muted-foreground" />
              </div>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Neighborhood or address"
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`rounded-md border px-2 py-1 text-xs font-medium transition-all ${
                    category === cat
                      ? (CATEGORY_COLORS[cat] || "bg-muted text-muted-foreground border-border")
                      : "border-border text-muted-foreground hover:border-muted-foreground/30"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button
              onClick={handleSubmit}
              disabled={!name.trim() || !location.trim()}
              className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Plus className="size-4" />
              Add to Shortlist
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function PlaceCard({
  place,
  rank,
  onVote,
  onCheckIn,
}: {
  place: Place
  rank: number
  onVote: (id: string) => void
  onCheckIn: (id: string) => void
}) {
  const categoryStyle = CATEGORY_COLORS[place.category] || "bg-muted text-muted-foreground border-border"

  return (
    <div className="group relative rounded-xl border border-border bg-card p-4 transition-all hover:border-muted-foreground/20">
      <div className="absolute -left-px top-4 flex items-center">
        <div
          className={`flex items-center justify-center size-5 rounded-r-md text-[10px] font-mono font-bold ${
            rank <= 3 ? "bg-primary/15 text-primary" : "bg-secondary text-muted-foreground"
          }`}
        >
          {rank}
        </div>
      </div>

      <div className="flex flex-col gap-3 pl-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-foreground truncate">{place.name}</h3>
              {place.mapsUrl && (
                <a
                  href={place.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  aria-label={`Open ${place.name} in Google Maps`}
                >
                  <ExternalLink className="size-3" />
                </a>
              )}
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <MapPin className="size-3 text-muted-foreground shrink-0" />
              <span className="text-xs text-muted-foreground truncate">{place.location}</span>
            </div>
          </div>
          <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-medium shrink-0 ${categoryStyle}`}>
            {place.category}
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Enthusiasm</span>
            <div className="flex items-center gap-1">
              <Users className="size-3 text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">
                {place.votes}/{place.totalVoters} voted
              </span>
            </div>
          </div>
          <EnthusiasmGauge value={place.enthusiasm} />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onVote(place.id)}
            className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-2 text-xs font-medium text-foreground transition-all hover:border-primary/30 hover:bg-primary/5 hover:text-primary active:scale-[0.98]"
          >
            <ThumbsUp className="size-3.5" />
            Vibe Check
          </button>
          <button
            onClick={() => onCheckIn(place.id)}
            className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-primary/20 bg-primary/10 px-3 py-2 text-xs font-medium text-primary transition-all hover:bg-primary/20 active:scale-[0.98]"
          >
            <CircleCheck className="size-3.5" />
            Check-in
          </button>
        </div>
      </div>
    </div>
  )
}

function ArchiveCard({ place }: { place: Place }) {
  const categoryStyle = CATEGORY_COLORS[place.category] || "bg-muted text-muted-foreground border-border"
  const hype = place.enthusiasm
  const reality = place.postVisitScore ?? 0
  const diff = reality - hype

  const diffColor = diff > 5 ? "text-emerald-400" : diff < -5 ? "text-rose-400" : "text-muted-foreground"
  const diffLabel = diff > 5 ? "Exceeded" : diff < -5 ? "Overhyped" : "Matched"
  const barColor = diff > 5 ? "bg-emerald-500" : diff < -5 ? "bg-rose-500" : "bg-muted-foreground"
  const badgeBg = diff > 5 ? "bg-emerald-500/10 text-emerald-400" : diff < -5 ? "bg-rose-500/10 text-rose-400" : "bg-muted text-muted-foreground"

  let visitDate = "Unknown"
  if (place.visitedAt) {
    try {
      visitDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(place.visitedAt))
    } catch {
      visitDate = place.visitedAt
    }
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 opacity-90 transition-all hover:opacity-100">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-foreground truncate">{place.name}</h3>
              {place.mapsUrl && (
                <a
                  href={place.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  aria-label={`Open ${place.name} in Google Maps`}
                >
                  <ExternalLink className="size-3" />
                </a>
              )}
            </div>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1">
                <MapPin className="size-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{place.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="size-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{visitDate}</span>
              </div>
            </div>
          </div>
          <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-medium shrink-0 ${categoryStyle}`}>
            {place.category}
          </span>
        </div>

        <div className="rounded-lg bg-secondary p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Hype vs Reality</span>
            <div className={`flex items-center gap-1 ${diffColor}`}>
              {diff > 5 ? (
                <TrendingUp className="size-3.5" />
              ) : diff < -5 ? (
                <TrendingDown className="size-3.5" />
              ) : (
                <Minus className="size-3.5" />
              )}
              <span className="text-[10px] font-medium">{diffLabel}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-muted-foreground">Expectation</span>
                <span className="text-xs font-mono font-semibold text-muted-foreground tabular-nums">{hype}</span>
              </div>
              <div className="h-1.5 rounded-full bg-background overflow-hidden">
                <div className="h-full rounded-full bg-muted-foreground/40 transition-all duration-500" style={{ width: `${hype}%` }} />
              </div>
            </div>
            <div className="text-xs text-muted-foreground font-medium">vs</div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-muted-foreground">Reality</span>
                <span className={`text-xs font-mono font-semibold tabular-nums ${diffColor}`}>{reality}</span>
              </div>
              <div className="h-1.5 rounded-full bg-background overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-500 ${barColor}`} style={{ width: `${reality}%` }} />
              </div>
            </div>
          </div>
          <div className="mt-2 flex justify-center">
            <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full ${badgeBg}`}>
              {diff > 0 ? "+" : ""}
              {diff} pts
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Main App ───────────────────────────────────────────────────────

export default function Home() {
  const [places, setPlaces] = useState<Place[]>(DEMO_PLACES)
  const [activeTab, setActiveTab] = useState<"queue" | "archive">("queue")

  const activePlaces = places.filter((p) => !p.visited).sort((a, b) => b.enthusiasm - a.enthusiasm)
  const visitedPlaces = places.filter((p) => p.visited).sort((a, b) => {
    const dateA = a.visitedAt ? new Date(a.visitedAt).getTime() : 0
    const dateB = b.visitedAt ? new Date(b.visitedAt).getTime() : 0
    return dateB - dateA
  })

  const handleAddPlace = useCallback(
    (newPlace: { name: string; category: CategoryType; location: string; mapsUrl?: string }) => {
      const place: Place = {
        id: String(Date.now()),
        name: newPlace.name,
        category: newPlace.category,
        location: newPlace.location,
        enthusiasm: Math.floor(Math.random() * 30) + 40,
        votes: 1,
        totalVoters: 8,
        addedBy: "You",
        addedAt: new Date().toISOString().split("T")[0],
        visited: false,
        mapsUrl: newPlace.mapsUrl,
      }
      setPlaces((prev) => [place, ...prev])
    },
    []
  )

  const handleVote = useCallback((id: string) => {
    setPlaces((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              enthusiasm: Math.min(100, p.enthusiasm + Math.floor(Math.random() * 8) + 3),
              votes: Math.min(p.votes + 1, p.totalVoters),
            }
          : p
      )
    )
  }, [])

  const handleCheckIn = useCallback((id: string) => {
    setPlaces((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              visited: true,
              visitedAt: new Date().toISOString().split("T")[0],
              postVisitScore: Math.floor(Math.random() * 30) + 65,
            }
          : p
      )
    )
  }, [])

  return (
    <div className="min-h-dvh bg-background flex flex-col max-w-lg mx-auto">
      <GroupPulse activeCravings={activePlaces.length} totalMembers={8} />
      <SmartInputBar onAddPlace={handleAddPlace} />

      {/* Tab Switcher */}
      <div className="px-4">
        <div className="flex w-full rounded-lg bg-secondary p-[3px]">
          <button
            onClick={() => setActiveTab("queue")}
            className={`flex-1 flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium transition-all ${
              activeTab === "queue" ? "bg-primary/10 text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Flame className="size-3.5" />
            <span>Hype List</span>
            <span className="text-[10px] font-mono opacity-60">{activePlaces.length}</span>
          </button>
          <button
            onClick={() => setActiveTab("archive")}
            className={`flex-1 flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium transition-all ${
              activeTab === "archive" ? "bg-muted text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Archive className="size-3.5" />
            <span>Archive</span>
            <span className="text-[10px] font-mono opacity-60">{visitedPlaces.length}</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pb-6">
        {activeTab === "queue" ? (
          <div className="flex flex-col gap-3 mt-3">
            {activePlaces.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <div className="flex items-center justify-center size-12 rounded-2xl bg-secondary">
                  <Sparkles className="size-5 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  No active cravings yet.
                  <br />
                  <span className="text-foreground">Paste a link above to get started.</span>
                </p>
              </div>
            ) : (
              activePlaces.map((place, index) => (
                <PlaceCard key={place.id} place={place} rank={index + 1} onVote={handleVote} onCheckIn={handleCheckIn} />
              ))
            )}
          </div>
        ) : (
          <>
            <div className="mt-3 mb-2 flex items-center justify-between">
              <h2 className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Visited Places</h2>
              <span className="text-[10px] text-muted-foreground">Sorted by visit date</span>
            </div>
            <div className="flex flex-col gap-3">
              {visitedPlaces.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 gap-3">
                  <div className="flex items-center justify-center size-12 rounded-2xl bg-secondary">
                    <Archive className="size-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground text-center">
                    No visits logged yet.
                    <br />
                    <span className="text-foreground">Check in to places from the Hype List.</span>
                  </p>
                </div>
              ) : (
                visitedPlaces.map((place) => <ArchiveCard key={place.id} place={place} />)
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
