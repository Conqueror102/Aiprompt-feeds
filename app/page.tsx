"use client"

import { useState, useEffect } from "react"
import { Prompt } from "@/types"
import { launchExternalAgent } from "@/lib/launch-agent"
import { useAuth } from "@/hooks/use-auth"
import { usePrompts } from "@/hooks/use-prompts"
import { usePromptFilters } from "@/hooks/use-prompt-filters"
import { usePromptInteractions } from "@/hooks/use-prompt-interactions"
import { useOpenSharedDialog } from "@/hooks/useOpenSharedDialog"
import { useCommentModal } from "@/hooks/use-comment-modal"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import HeroSection from "@/components/HeroSection"
import PromptSidebar from "@/components/PromptSidebar"
import PromptDetailModal from "@/components/PromptDetailModal"
import AIAgentCollections from "@/components/AIAgentCollections"
import PromptFilters from "@/components/prompts/PromptFilters"
import PromptGrid from "@/components/prompts/PromptGrid"
import CommentModal from "@/components/comments/CommentModal"

export default function HomePage() {
  const { user } = useAuth()
  const { likedPromptIds, savedPromptIds, toggleLike, toggleSave } = usePromptInteractions(user?.id)
  const { isOpen: isCommentModalOpen, selectedPrompt: commentPrompt, openCommentModal, closeCommentModal } = useCommentModal()
  
  const [selectedAgentForFilter, setSelectedAgentForFilter] = useState<string>("all")
  const [showHero, setShowHero] = useState(true)

  const { prompts, loading, updatePrompt, loadMore, hasMore, isFetchingMore } = usePrompts({ 
    limit: 12, 
    agent: selectedAgentForFilter !== "all" ? selectedAgentForFilter : undefined 
  })
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("")
  const [selectedPromptForModal, setSelectedPromptForModal] = useState<Prompt | null>(null)
  const [selectedPromptId, setSelectedPromptId] = useState<string | null>(null)
  const [tempSelectedPromptId, setTempSelectedPromptId] = useState<string | null>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [showAIAgentCollections, setShowAIAgentCollections] = useState(false)
  const [selectedTechnologies, setSelectedTechnologies] = useState<string[]>([])
  const [selectedTools, setSelectedTools] = useState<string[]>([])

  // Use the filter hook with additional filters
  const {
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedAgent,
    setSelectedAgent,
    filteredPrompts: baseFilteredPrompts,
  } = usePromptFilters(prompts)

  // Clear dev filters when switching away from Development category
  useEffect(() => {
    if (selectedCategory !== "Development") {
      setSelectedTechnologies([])
      setSelectedTools([])
    }
  }, [selectedCategory])

  // Apply additional filters
  const filteredPrompts = baseFilteredPrompts.filter((prompt) => {
    if (selectedAgentForFilter && selectedAgentForFilter !== "all") {
      if (!prompt.aiAgents.includes(selectedAgentForFilter)) return false
    }
    if (selectedCategoryFilter && prompt.category !== selectedCategoryFilter) {
      return false
    }
    
    // Development-specific filters
    if (selectedCategory === "Development" || selectedCategoryFilter === "Development") {
      // Filter by technologies
      if (selectedTechnologies.length > 0) {
        const hasMatchingTech = selectedTechnologies.some((tech) =>
          prompt.technologies?.includes(tech)
        )
        if (!hasMatchingTech) return false
      }
      
      // Filter by tools
      if (selectedTools.length > 0) {
        const hasMatchingTool = selectedTools.some((tool) =>
          prompt.tools?.includes(tool)
        )
        if (!hasMatchingTool) return false
      }
    }
    
    return true
  })

  // Share functionality
  const getPromptById = (id: string) => prompts.find(prompt => prompt._id === id)
  const { sharedPrompt, closeDialog } = useOpenSharedDialog(getPromptById)

  // Handle shared prompts
  useEffect(() => {
    if (sharedPrompt) {
      setSelectedPromptForModal(sharedPrompt)
    }
  }, [sharedPrompt])

  const handleViewDetails = (promptId: string) => {
    const prompt = prompts.find((p) => p._id === promptId)
    if (prompt) {
      setSelectedPromptForModal(prompt)
    }
  }

  const handleOpenComments = (promptId: string) => {
    const prompt = prompts.find((p) => p._id === promptId)
    if (prompt) {
      openCommentModal(prompt)
    }
  }

  const handleOpenChat = (agent: string, prompt: string) => {
    launchExternalAgent(agent, prompt)
    setSelectedPromptForModal(null)
  }

  const handlePromptSelect = (promptId: string) => {
    setSelectedPromptId(promptId)
    setTempSelectedPromptId(promptId)

    const promptElement = document.getElementById(`prompt-${promptId}`)
    if (promptElement) {
      promptElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }

    setTimeout(() => {
      setTempSelectedPromptId(null)
      setSelectedPromptId(null)
    }, 2000)
  }

  const handlePromptRated = (promptId: string, newRating: number) => {
    // Update the prompt using the new helper
    updatePrompt(promptId, { rating: newRating })
    
    // Update the modal if it's open for this prompt
    if (selectedPromptForModal && selectedPromptForModal._id === promptId) {
      setSelectedPromptForModal({ ...selectedPromptForModal, rating: newRating } as Prompt)
    }
  }

  // Enhanced like handler that updates prompts array
  const handleLike = async (promptId: string) => {
    const wasLiked = likedPromptIds.has(promptId)
    
    // Optimistically update the prompts array
    const prompt = prompts.find(p => p._id === promptId)
    if (prompt) {
       updatePrompt(promptId, { likes: wasLiked ? prompt.likes - 1 : prompt.likes + 1 })
    }
    
    // Call the original toggle like
    const success = await toggleLike(promptId)
    
    // Revert if failed
    if (!success) {
      const prompt = prompts.find(p => p._id === promptId)
      if (prompt) {
        updatePrompt(promptId, { likes: wasLiked ? prompt.likes + 1 : prompt.likes - 1 })
      }
    }
  }

  const handleCloseSharedDialog = () => {
    closeDialog()
    setSelectedPromptForModal(null)
  }

  const scrollToPrompts = () => {
    setTimeout(() => {
      const promptsSection = document.getElementById('prompts-section')
      if (promptsSection) {
        promptsSection.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)
  }

  const handleAgentSelect = (agent: string) => {
    setSelectedAgentForFilter(agent)
    setShowHero(false)
    setTimeout(() => {
      scrollToPrompts()
    }, 150)
  }

  const handleExploreFromHero = () => {
    setShowHero(false)
    setTimeout(() => {
      scrollToPrompts()
    }, 150)
  }

  const handleScrollToPromptsFromHero = () => {
    setShowHero(false)
    setTimeout(() => {
      scrollToPrompts()
    }, 150)
  }


  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar 
        user={user} 
        onSidebarToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
      />

      <div className="flex relative">
        {/* Sidebar */}
        <div className={`fixed left-0 top-16 h-[calc(100vh-4rem)] z-40 transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          <div className="w-full sm:w-80 h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 shadow-lg">
            <PromptSidebar
              prompts={prompts}
              onPromptSelect={handlePromptSelect}
              onCategoryFilter={setSelectedCategoryFilter}
              selectedPromptId={selectedPromptId ?? undefined}
              tempSelectedPromptId={tempSelectedPromptId}
              selectedCategory={selectedCategoryFilter}
              onClose={() => setIsSidebarOpen(false)}
            />
          </div>
        </div>

        {/* Overlay for mobile */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-30 sm:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className={`flex-1 transition-all duration-300 ${
          isSidebarOpen ? 'lg:ml-80' : ''
        }`}>
          {/* Hero Section */}
          {showHero && (
            <HeroSection
              searchTerm={searchTerm}
              selectedCategory={selectedCategory}
              selectedAgent={selectedAgentForFilter}
              onSearchChange={setSearchTerm}
              onCategoryChange={setSelectedCategory}
              onAgentChange={handleAgentSelect}
              onExplore={handleExploreFromHero}
              onScrollToPrompts={handleScrollToPromptsFromHero}
            />
          )}

          <div className={`px-4 sm:px-6 lg:px-8 py-4 sm:py-8 ${showHero ? 'pt-24' : 'pt-24 sm:pt-28'}`}>
            {showAIAgentCollections && (
              <div className="mb-6 sm:mb-8">
                <AIAgentCollections onAgentSelect={handleAgentSelect} selectedAgent={selectedAgentForFilter} />
              </div>
            )}

            {/* Show filters when hero is hidden or after scrolling */}
            {!showHero && (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                      Discover Prompts
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                      Browse and share the best prompts for AI agents
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowHero(true)}
                      className="px-4 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      Back to Hero
                    </button>
                    <button
                      className="px-4 py-2 text-sm rounded-lg border border-emerald-600 text-emerald-700 dark:text-emerald-400 bg-white dark:bg-gray-900 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                      onClick={() => setShowAIAgentCollections((prev) => !prev)}
                    >
                      {showAIAgentCollections ? 'Hide' : 'Browse by AI Agent'}
                    </button>
                  </div>
                </div>
                <PromptFilters
                  searchTerm={searchTerm}
                  selectedCategory={selectedCategory}
                  selectedAgent={selectedAgentForFilter}
                  selectedTechnologies={selectedTechnologies}
                  selectedTools={selectedTools}
                  onSearchChange={setSearchTerm}
                  onCategoryChange={setSelectedCategory}
                  onAgentChange={setSelectedAgentForFilter}
                  onTechnologiesChange={setSelectedTechnologies}
                  onToolsChange={setSelectedTools}
                />
              </>
            )}

            <div id="prompts-section">
              <PromptGrid
                prompts={filteredPrompts}
                loading={loading}
                currentUserId={user?.id}
                likedPromptIds={likedPromptIds}
                savedPromptIds={savedPromptIds}
                selectedPromptId={selectedPromptId}
                tempSelectedPromptId={tempSelectedPromptId}
                onLike={handleLike}
                onSave={toggleSave}
                onViewDetails={handleViewDetails}
                onComment={handleOpenComments}
                onLoadMore={loadMore}
                hasMore={hasMore}
                isFetchingMore={isFetchingMore}
              />
            </div>
          </div>
        </main>
      </div>

      {/* Modals */}
      <PromptDetailModal
        prompt={selectedPromptForModal}
        isOpen={!!selectedPromptForModal}
        onClose={sharedPrompt ? handleCloseSharedDialog : () => setSelectedPromptForModal(null)}
        currentUserId={user?.id || undefined}
        onOpenChat={handleOpenChat}
        onRated={handlePromptRated}
      />

      <CommentModal
        prompt={commentPrompt}
        isOpen={isCommentModalOpen}
        onClose={closeCommentModal}
        currentUserId={user?.id}
      />

      <Footer />
    </div>
  )
}
