"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { Search, ArrowRight, ChevronDown, ChevronUp } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AI_AGENTS, CATEGORIES } from "@/lib/constants"

interface HeroSectionProps {
  searchTerm: string
  selectedCategory: string
  selectedAgent: string
  onSearchChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onAgentChange: (value: string) => void
  onExplore?: () => void
  onScrollToPrompts?: () => void
}

interface Stats {
  prompts: number
  platforms: number
  creators: number
}

const ALL_AGENTS = [
  { name: "ChatGPT", logo: "https://cdn.oaistatic.com/_next/static/media/apple-touch-icon.59f2e898.png" },
  { name: "Gemini", logo: "https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg" },
  { name: "Claude", logo: "https://claude.ai/images/claude_app_icon.png" },
  { name: "v0", logo: "https://v0.dev/v0.svg" },
  { name: "Lovable", logo: "https://lovable.dev/favicon.ico" },
  { name: "Bolt", logo: "https://bolt.new/social_preview_index.jpg" },
  { name: "Replit", logo: "https://replit.com/public/images/logo-small.png" },
  { name: "Stable Diffusion", logo: "https://stability.ai/favicon.ico" },
  { name: "DALL-E", logo: "https://cdn.oaistatic.com/_next/static/media/apple-touch-icon.59f2e898.png" },
  { name: "Midjourney", logo: "https://cdn.midjourney.com/favicon.ico" },
  { name: "Sora", logo: "https://cdn.oaistatic.com/_next/static/media/apple-touch-icon.59f2e898.png" },
  { name: "Runway", logo: "https://runwayml.com/favicon.ico" },
  { name: "Leonard", logo: "https://leonardo.ai/favicon.ico" },
  { name: "Veo", logo: "https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg" },
  { name: "Perplexity", logo: "https://www.perplexity.ai/favicon.svg" },
  { name: "GitHub Copilot", logo: "https://github.githubassets.com/favicons/favicon.svg" },
  { name: "Others/Any", logo: "https://cdn-icons-png.flaticon.com/512/4529/4529984.png" },
]

const INITIAL_VISIBLE_COUNT = 6

export default function HeroSection({
  searchTerm,
  selectedCategory,
  selectedAgent,
  onSearchChange,
  onCategoryChange,
  onAgentChange,
  onExplore,
  onScrollToPrompts,
}: HeroSectionProps) {
  const router = useRouter()
  const { theme } = useTheme()
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [showAllAgents, setShowAllAgents] = useState(false)
  const [stats, setStats] = useState<Stats>({ prompts: 0, platforms: 0, creators: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/stats')
        if (response.ok) {
          const data = await response.json()
          setStats(data)
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error)
      }
    }
    fetchStats()
  }, [])

  const scrollToPrompts = () => {
    if (onScrollToPrompts) {
      onScrollToPrompts()
    } else {
      // Fallback: scroll to prompts section
      setTimeout(() => {
        const promptsSection = document.getElementById('prompts-section')
        if (promptsSection) {
          promptsSection.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    }
  }

  const handleAgentClick = (agent: string) => {
    onAgentChange(agent)
    scrollToPrompts()
  }

  const handleExploreClick = () => {
    router.push('/explore')
  }

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      scrollToPrompts()
    }
  }

  const handleSearchSubmit = () => {
    if (searchTerm.trim()) {
      scrollToPrompts()
    }
  }

  const visibleAgents = showAllAgents ? ALL_AGENTS : ALL_AGENTS.slice(0, INITIAL_VISIBLE_COUNT)
  const isDark = mounted && theme === 'dark'

  return (
    <section className="relative min-h-[100svh] sm:min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image - centered on mobile, right on desktop */}
      <div 
        className="absolute inset-0 bg-cover bg-no-repeat bg-center sm:bg-right"
        style={{
          backgroundImage: `url('/digital-art-ai-technology-background.jpg')`,
        }}
      />
      
      {/* Mobile: Full overlay for readability */}
      <div 
        className="absolute inset-0 transition-all duration-300 sm:hidden"
        style={{
          background: isDark 
            ? 'rgba(0,0,0,0.8)'
            : 'rgba(255,255,255,0.85)',
        }}
      />
      
      {/* Desktop: Gradient from left */}
      <div 
        className="absolute inset-0 transition-all duration-300 hidden sm:block"
        style={{
          background: isDark 
            ? 'linear-gradient(90deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.85) 20%, rgba(0,0,0,0.7) 35%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.25) 65%, transparent 85%)'
            : 'linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 20%, rgba(255,255,255,0.7) 35%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.25) 65%, transparent 85%)',
        }}
      />
      
      {/* Bottom fade to blend with page */}
      <div 
        className="absolute inset-0 transition-all duration-300"
        style={{
          background: isDark
            ? 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 10%, transparent 30%)'
            : 'linear-gradient(to top, rgba(249,250,251,0.95) 0%, rgba(249,250,251,0.5) 10%, transparent 30%)',
        }}
      />
      
      {/* Additional anchor at bottom-left corner - desktop only */}
      <div 
        className="absolute inset-0 transition-all duration-300 hidden sm:block"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse at bottom left, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.5) 25%, transparent 50%)'
            : 'radial-gradient(ellipse at bottom left, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.5) 25%, transparent 50%)',
        }}
      />
      
      {/* Subtle green tint overlay */}
      <div className={`absolute inset-0 transition-all duration-300 ${isDark ? 'bg-emerald-950/20' : 'bg-emerald-50/20'}`} />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 pt-20 sm:pt-24">
        {/* Badge with animated border glow */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="relative">
            {/* Animated glowing border */}
            <div className="absolute -inset-[2px] rounded-full overflow-hidden">
              <div 
                className="absolute w-6 h-6 sm:w-8 sm:h-8 bg-green-500 rounded-full blur-md opacity-80 animate-orbit"
                style={{ top: '50%', left: '50%', marginTop: '-12px', marginLeft: '-12px' }}
              />
            </div>
            {/* Badge content */}
            <div className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full backdrop-blur-sm border transition-all duration-300 ${
              isDark ? 'bg-black/90 border-white/10' : 'bg-white/90 border-gray-200'
            }`}>
              <span className={`text-xs sm:text-sm font-medium tracking-wide transition-colors ${isDark ? 'text-white/90' : 'text-gray-800'}`}>
                Community-Powered Prompt Library
              </span>
            </div>
          </div>
        </div>

        {/* Main Heading */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className={`text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 tracking-tight transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Find the Perfect Prompt
            <span className="block mt-1 sm:mt-2 text-green-500">
              For Any AI Tool
            </span>
          </h1>
          <p className={`text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light transition-colors px-2 ${isDark ? 'text-white/70' : 'text-gray-600'}`}>
            Browse thousands of ready-to-use prompts for ChatGPT, Claude, Gemini, Midjourney, and more. 
            Save hours of trial and error — get results instantly.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="max-w-3xl mx-auto mb-8 sm:mb-12">
          <div 
            className={`backdrop-blur-md rounded-2xl sm:rounded-full p-2 border transition-all duration-300 ${
              isSearchFocused 
                ? 'border-green-400/50 shadow-lg shadow-green-500/10' 
                : isDark ? 'border-white/20 bg-white/10' : 'border-gray-200 bg-white/80'
            } ${isDark ? 'bg-white/10' : 'bg-white/80'}`}
          >
            <div className="flex flex-col sm:flex-row gap-2">
              {/* Search Input */}
              <div className="relative flex-1">
                <Search className={`absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 ${isDark ? 'text-white/50' : 'text-gray-400'}`} />
                <Input
                  placeholder="Search prompts..."
                  value={searchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  className={`pl-10 pr-10 h-11 bg-transparent border-0 focus-visible:ring-0 text-sm rounded-full ${
                    isDark ? 'text-white placeholder:text-white/50' : 'text-gray-900 placeholder:text-gray-400'
                  }`}
                />
                {searchTerm && (
                  <button
                    onClick={handleSearchSubmit}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full transition-colors ${
                      isDark ? 'hover:bg-white/10 text-white/70 hover:text-white' : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Filters row on mobile */}
              <div className="flex gap-2">
                {/* Category Select */}
                <Select value={selectedCategory} onValueChange={onCategoryChange}>
                  <SelectTrigger className={`h-11 flex-1 sm:w-40 border-0 focus:ring-0 rounded-full text-sm ${
                    isDark ? 'bg-white/5 text-white' : 'bg-gray-100 text-gray-900'
                  }`}>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {CATEGORIES.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* AI Agent Select */}
                <Select value={selectedAgent} onValueChange={onAgentChange}>
                  <SelectTrigger className={`h-11 flex-1 sm:w-40 border-0 focus:ring-0 rounded-full text-sm ${
                    isDark ? 'bg-white/5 text-white' : 'bg-gray-100 text-gray-900'
                  }`}>
                    <SelectValue placeholder="AI Agent" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All AI Agents</SelectItem>
                    {AI_AGENTS.map((agent) => (
                      <SelectItem key={agent} value={agent}>
                        {agent}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Explore Button */}
              <Button 
                onClick={handleExploreClick}
                className="h-11 px-6 bg-green-600 hover:bg-green-700 text-white font-medium rounded-full transition-all duration-200 text-sm w-full sm:w-auto"
              >
                <span className="mr-2">Explore</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Featured AI Agents */}
        <div className="text-center">
          <p className={`text-sm mb-6 uppercase tracking-widest font-medium transition-colors ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
            Browse by Platform
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {visibleAgents.map((agent) => (
              <button
                key={agent.name}
                onClick={() => handleAgentClick(agent.name)}
                className={`group flex items-center gap-3 px-5 py-3 rounded-full transition-all duration-300 border backdrop-blur-sm ${
                  selectedAgent === agent.name
                    ? 'bg-green-500/20 border-green-400/50'
                    : isDark 
                      ? 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20' 
                      : 'bg-white/60 hover:bg-white/80 border-gray-200 hover:border-gray-300'
                }`}
              >
                <img
                  src={agent.logo}
                  alt={agent.name}
                  className="h-6 w-6 object-contain"
                />
                <span className={`text-sm font-medium transition-colors ${
                  selectedAgent === agent.name 
                    ? 'text-green-500' 
                    : isDark ? 'text-white/80 group-hover:text-white' : 'text-gray-700 group-hover:text-gray-900'
                }`}>
                  {agent.name}
                </span>
              </button>
            ))}
          </div>
          
          {/* See More / Show Less Button */}
          <div className="mt-6 flex items-center justify-center gap-4">
            {ALL_AGENTS.length > INITIAL_VISIBLE_COUNT && (
              <button
                onClick={() => setShowAllAgents(!showAllAgents)}
                className={`inline-flex items-center gap-2 px-5 py-2 text-sm font-medium border rounded-full transition-all duration-300 backdrop-blur-sm ${
                  isDark 
                    ? 'text-white/70 hover:text-white border-white/20 hover:border-white/40' 
                    : 'text-gray-600 hover:text-gray-900 border-gray-300 hover:border-gray-400'
                }`}
              >
                {showAllAgents ? (
                  <>
                    Show Less
                    <ChevronUp className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    See More ({ALL_AGENTS.length - INITIAL_VISIBLE_COUNT}+)
                    <ChevronDown className="h-4 w-4" />
                  </>
                )}
              </button>
            )}
            
            {/* Clear Filter */}
            {selectedAgent && selectedAgent !== "all" && (
              <button
                onClick={() => onAgentChange("all")}
                className="text-sm text-green-500 hover:text-green-400 underline underline-offset-4 transition-colors"
              >
                Clear filter
              </button>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className={`mt-16 pt-12 border-t transition-colors ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className={`text-3xl sm:text-4xl font-bold mb-1 transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {stats.prompts > 0 ? (stats.prompts >= 1000 ? `${(stats.prompts / 1000).toFixed(1)}K+` : `${stats.prompts}+`) : '—'}
              </div>
              <div className={`text-sm transition-colors ${isDark ? 'text-white/50' : 'text-gray-500'}`}>Prompts</div>
            </div>
            <div className="text-center">
              <div className={`text-3xl sm:text-4xl font-bold mb-1 transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {stats.platforms > 0 ? `${stats.platforms}+` : '—'}
              </div>
              <div className={`text-sm transition-colors ${isDark ? 'text-white/50' : 'text-gray-500'}`}>AI Platforms</div>
            </div>
            <div className="text-center">
              <div className={`text-3xl sm:text-4xl font-bold mb-1 transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {stats.creators > 0 ? (stats.creators >= 1000 ? `${(stats.creators / 1000).toFixed(1)}K+` : `${stats.creators}+`) : '—'}
              </div>
              <div className={`text-sm transition-colors ${isDark ? 'text-white/50' : 'text-gray-500'}`}>Creators</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className={`w-6 h-10 rounded-full border-2 flex items-start justify-center p-2 transition-colors ${isDark ? 'border-white/30' : 'border-gray-400'}`}>
          <div className={`w-1 h-2 rounded-full animate-pulse transition-colors ${isDark ? 'bg-white/50' : 'bg-gray-500'}`} />
        </div>
      </div>
    </section>
  )
}
