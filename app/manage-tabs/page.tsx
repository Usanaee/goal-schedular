"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, Trash2, Clock, Video, Brain, CheckCircle2 } from "lucide-react"

interface Tab {
  id: string
  name: string
  icon: string
  description: string
}

export default function ManageTabsPage() {
  const [tabs, setTabs] = useState<Tab[]>([
    { id: "1", name: "Daily Schedule", icon: "Clock", description: "Manage your daily time blocks and tasks" },
    { id: "2", name: "Weekly Goals", icon: "Video", description: "Track weekly content creation goals" },
    { id: "3", name: "Mental Rules", icon: "Brain", description: "Daily mindset reminders and principles" },
  ])

  const [newTabName, setNewTabName] = useState("")
  const [newTabDescription, setNewTabDescription] = useState("")

  const addTab = () => {
    if (!newTabName.trim()) return

    const newTab: Tab = {
      id: Date.now().toString(),
      name: newTabName,
      icon: "CheckCircle2",
      description: newTabDescription || "Custom productivity tab",
    }

    setTabs([...tabs, newTab])
    setNewTabName("")
    setNewTabDescription("")
  }

  const deleteTab = (id: string) => {
    if (tabs.length <= 1) {
      alert("You must have at least one tab!")
      return
    }
    setTabs(tabs.filter((tab) => tab.id !== id))
  }

  const getIconComponent = (iconName: string) => {
    const icons: { [key: string]: any } = {
      Clock,
      Video,
      Brain,
      CheckCircle2,
    }
    return icons[iconName] || CheckCircle2
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Manage Tabs</h1>
            <p className="text-muted-foreground">Add, edit, or remove tabs from your productivity dashboard</p>
          </div>

          {/* Add New Tab Form */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Add New Tab</CardTitle>
              <CardDescription className="text-muted-foreground">
                Create a custom tab for tracking additional goals or habits
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Tab Name</label>
                <Input
                  placeholder="e.g., Fitness Goals, Learning Path..."
                  value={newTabName}
                  onChange={(e) => setNewTabName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      addTab()
                    }
                  }}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Description (Optional)</label>
                <Input
                  placeholder="Brief description of what this tab tracks..."
                  value={newTabDescription}
                  onChange={(e) => setNewTabDescription(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      addTab()
                    }
                  }}
                />
              </div>
              <Button onClick={addTab} className="w-full gap-2">
                <Plus className="w-4 h-4" />
                Add Tab
              </Button>
            </CardContent>
          </Card>

          {/* Existing Tabs List */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">Current Tabs</h2>
            <div className="grid gap-4">
              {tabs.map((tab) => {
                const IconComponent = getIconComponent(tab.icon)
                return (
                  <Card key={tab.id} className="bg-card border-border">
                    <CardContent className="flex items-center justify-between p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{tab.name}</h3>
                          <p className="text-sm text-muted-foreground">{tab.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {tab.icon}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteTab(tab.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Info Card */}
          <Card className="bg-primary/10 border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary text-sm">Note</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground">
                Changes made here are currently stored in browser state. To persist tabs permanently, you would need to
                integrate a database solution like localStorage or a backend service.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
