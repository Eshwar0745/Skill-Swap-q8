"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FloatingInput } from "@/components/ui/floating-input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, X, Globe, MapPin, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const categories = [
  "Technology",
  "Music",
  "Business",
  "Creative",
  "Language",
  "Lifestyle",
  "Fitness",
  "Education",
  "Art",
  "Cooking",
  "Photography",
  "Other",
]

const popularTags = [
  "Beginner Friendly",
  "Advanced",
  "Hands-on",
  "Theory",
  "Certification",
  "One-on-One",
  "Group Sessions",
  "Flexible Schedule",
  "Weekend Available",
  "Evening Classes",
]

export function PostSkillForm() {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    skillTitle: "",
    category: "",
    description: "",
    isOnline: false,
    location: "",
  })
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [customTag, setCustomTag] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const addTag = (tag: string) => {
    if (tag && !selectedTags.includes(tag) && selectedTags.length < 10) {
      setSelectedTags((prev) => [...prev, tag])
    }
  }

  const removeTag = (tagToRemove: string) => {
    setSelectedTags((prev) => prev.filter((tag) => tag !== tagToRemove))
  }

  const addCustomTag = () => {
    if (customTag.trim()) {
      addTag(customTag.trim())
      setCustomTag("")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    console.log("[v0] Skill posted:", { ...formData, tags: selectedTags })

    toast({
      type: "success",
      title: "Skill Posted Successfully!",
      description: "Your skill has been published and is now visible to the community.",
    })

    // Reset form
    setFormData({
      skillTitle: "",
      category: "",
      description: "",
      isOnline: false,
      location: "",
    })
    setSelectedTags([])
    setIsSubmitting(false)
  }

  const isFormValid = formData.skillTitle && formData.category && formData.description && selectedTags.length > 0

  return (
    <Card className="bg-background border-border">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-foreground">Create Your Skill Listing</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Skill Title */}
          <div className="space-y-2">
            <FloatingInput
              id="skillTitle"
              type="text"
              value={formData.skillTitle}
              onChange={(e) => handleInputChange("skillTitle", e.target.value)}
              label="Skill Title"
              placeholder="e.g., Web Development, Guitar Lessons, Spanish Tutoring"
              required
            />
            <p className="text-sm text-muted-foreground">
              Choose a clear, descriptive title that learners will easily understand.
            </p>
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">Category</Label>
            <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select a category for your skill" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">
              Help learners find your skill by choosing the right category.
            </p>
          </div>

          {/* Tags */}
          <div className="space-y-4">
            <Label className="text-sm font-medium text-foreground">Tags</Label>

            {/* Selected Tags */}
            {selectedTags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="default"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
                    onClick={() => removeTag(tag)}
                  >
                    {tag}
                    <X className="h-3 w-3 ml-1" />
                  </Badge>
                ))}
              </div>
            )}

            {/* Popular Tags */}
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Popular tags:</p>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant={selectedTags.includes(tag) ? "default" : "outline"}
                    className={`cursor-pointer transition-colors ${
                      selectedTags.includes(tag)
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-primary/10 hover:text-primary hover:border-primary"
                    }`}
                    onClick={() => (selectedTags.includes(tag) ? removeTag(tag) : addTag(tag))}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Custom Tag Input */}
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Add custom tag..."
                value={customTag}
                onChange={(e) => setCustomTag(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addCustomTag())}
                className="flex-1"
              />
              <Button type="button" onClick={addCustomTag} variant="outline" size="sm" className="px-3 bg-transparent">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              Add up to 10 tags to help learners find your skill. {selectedTags.length}/10 tags selected.
            </p>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium text-foreground">
              Description
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              placeholder="Describe what you'll teach, your experience, teaching style, and what learners can expect..."
              className="min-h-32 resize-none"
              required
            />
            <p className="text-sm text-muted-foreground">
              Provide a detailed description to help learners understand what they'll gain from your skill.
            </p>
          </div>

          {/* Location Settings */}
          <div className="space-y-4">
            <Label className="text-sm font-medium text-foreground">Location & Availability</Label>

            {/* Online Toggle */}
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground">Offer Online Sessions</p>
                  <p className="text-sm text-muted-foreground">Teach remotely via video calls</p>
                </div>
              </div>
              <Switch
                checked={formData.isOnline}
                onCheckedChange={(checked) => handleInputChange("isOnline", checked)}
              />
            </div>

            {/* Location Input (only if not online-only) */}
            {!formData.isOnline && (
              <div className="flex items-center gap-3 p-4 border border-border rounded-lg">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <FloatingInput
                  id="location"
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleInputChange("location", e.target.value)}
                  label="Location"
                  placeholder="e.g., San Francisco, CA or Your neighborhood"
                  className="flex-1 border-0 bg-transparent"
                />
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border">
            <Button
              type="button"
              variant="outline"
              className="flex-1 h-12 bg-transparent"
              onClick={() => {
                setFormData({
                  skillTitle: "",
                  category: "",
                  description: "",
                  isOnline: false,
                  location: "",
                })
                setSelectedTags([])
              }}
            >
              Clear Form
            </Button>
            <Button
              type="submit"
              disabled={!isFormValid || isSubmitting}
              className="flex-1 h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isSubmitting ? (
                <>
                  <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  Publishing...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Publish Skill
                </>
              )}
            </Button>
          </div>

          {/* Form Validation Message */}
          {!isFormValid && (
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Please fill in all required fields and add at least one tag to publish your skill.
              </p>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
