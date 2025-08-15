"use client"

import { useState, useEffect } from "react"
import { SearchBar } from "@/components/search-bar"
import { SkillFilters } from "@/components/skill-filters"
import { SkillCard } from "@/components/skill-card"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { mockSkills } from "@/mocks/skills"

export function BrowseSkills() {
  const [skills, setSkills] = useState(mockSkills.slice(0, 12))
  const [filteredSkills, setFilteredSkills] = useState(skills)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [filters, setFilters] = useState({
    category: "",
    isOnline: false,
    maxDistance: 50,
  })

  // Filter skills based on search and filters
  useEffect(() => {
    let filtered = skills

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (skill) =>
          skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          skill.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    // Tag filter
    if (selectedTags.length > 0) {
      filtered = filtered.filter((skill) => selectedTags.some((tag) => skill.tags.includes(tag)))
    }

    // Category filter
    if (filters.category) {
      filtered = filtered.filter((skill) => skill.category === filters.category)
    }

    // Online filter
    if (filters.isOnline) {
      filtered = filtered.filter((skill) => skill.isOnline)
    }

    setFilteredSkills(filtered)
  }, [skills, searchQuery, selectedTags, filters])

  // Infinite scroll simulation
  const loadMoreSkills = async () => {
    if (loading || !hasMore) return

    setLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newSkills = mockSkills.slice(skills.length, skills.length + 10)
    if (newSkills.length === 0) {
      setHasMore(false)
    } else {
      setSkills((prev) => [...prev, ...newSkills])
    }
    setLoading(false)
  }

  // Scroll event listener for infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 1000) {
        loadMoreSkills()
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [loading, hasMore, skills.length])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Browse Skills</h1>
        <p className="text-lg text-muted-foreground">
          Discover amazing skills from our community. Find exactly what you want to learn.
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedTags={selectedTags}
          onTagsChange={setSelectedTags}
        />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="lg:w-80 flex-shrink-0">
          <SkillFilters filters={filters} onFiltersChange={setFilters} />
        </div>

        {/* Skills Grid */}
        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredSkills.length} of {skills.length} skills
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredSkills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="text-center mt-12">
              <Button
                onClick={loadMoreSkills}
                disabled={loading}
                variant="outline"
                size="lg"
                className="px-8 py-3 bg-transparent"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Loading...
                  </>
                ) : (
                  "Load More Skills"
                )}
              </Button>
            </div>
          )}

          {/* No results */}
          {filteredSkills.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">No skills found matching your criteria.</p>
              <Button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedTags([])
                  setFilters({ category: "", isOnline: false, maxDistance: 50 })
                }}
                variant="outline"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
