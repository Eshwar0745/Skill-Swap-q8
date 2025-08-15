"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Filter, MapPin, Globe } from "lucide-react"

const categories = [
  "All Categories",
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
]

interface SkillFiltersProps {
  filters: {
    category: string
    isOnline: boolean
    maxDistance: number
  }
  onFiltersChange: (filters: any) => void
}

export function SkillFilters({ filters, onFiltersChange }: SkillFiltersProps) {
  const updateFilter = (key: string, value: any) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const clearFilters = () => {
    onFiltersChange({
      category: "",
      isOnline: false,
      maxDistance: 50,
    })
  }

  return (
    <Card className="bg-background border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Filter className="h-5 w-5 text-primary" />
          Filters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Category Filter */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">Category</Label>
          <Select
            value={filters.category}
            onValueChange={(value) => updateFilter("category", value === "All Categories" ? "" : value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Online Toggle */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-foreground">Location</Label>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-foreground">Online only</span>
            </div>
            <Switch checked={filters.isOnline} onCheckedChange={(checked) => updateFilter("isOnline", checked)} />
          </div>
        </div>

        {/* Distance Slider */}
        {!filters.isOnline && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <Label className="text-sm font-medium text-foreground">Max Distance</Label>
              </div>
              <span className="text-sm text-muted-foreground">{filters.maxDistance} km</span>
            </div>
            <Slider
              value={[filters.maxDistance]}
              onValueChange={(value) => updateFilter("maxDistance", value[0])}
              max={100}
              min={5}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>5 km</span>
              <span>100 km</span>
            </div>
          </div>
        )}

        {/* Clear Filters */}
        <Button variant="outline" onClick={clearFilters} className="w-full bg-transparent">
          Clear All Filters
        </Button>
      </CardContent>
    </Card>
  )
}
