"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Clock,
  Brain,
  Briefcase,
  Video,
  Moon,
  Sun,
  Target,
  CheckCircle2,
  Calendar,
  TrendingUp,
  Zap,
  Coffee,
  Code,
  BookOpen,
  Play,
  Settings,
  Plus,
  X,
} from "lucide-react"

interface ChecklistItem {
  id: string
  text: string
  checked: boolean
}

interface TimeBlock {
  time: string
  title: string
  duration: string
  items: ChecklistItem[]
  icon: any
  color: string
}

export default function ProductivityDashboard() {
  const [activeDay] = useState("Monday")

  const [newCheckpointDaily, setNewCheckpointDaily] = useState("")
  const [newCheckpointWeekly, setNewCheckpointWeekly] = useState("")

  const [morningBlock, setMorningBlock] = useState<ChecklistItem[]>([
    { id: "1", text: "Wake up before 6:00 AM", checked: false },
    { id: "2", text: "No phone / social media till 9:30", checked: false },
    { id: "3", text: "10 min light movement (walk / stretch)", checked: false },
    { id: "4", text: "DSA / Problem Solving (90 min) - 2-3 quality problems", checked: false },
    { id: "5", text: "Core CS / System Design (60 min)", checked: false },
    { id: "6", text: "Notes + Revision (30 min)", checked: false },
  ])

  const [middayBlock, setMiddayBlock] = useState<ChecklistItem[]>([
    { id: "7", text: "Breakfast (no screens)", checked: false },
    { id: "8", text: "Short rest / nap (20-30 min)", checked: false },
    { id: "9", text: "University work / assignments (if any)", checked: false },
    { id: "10", text: "Personal chores", checked: false },
  ])

  const [preJobBlock, setPreJobBlock] = useState<ChecklistItem[]>([
    { id: "11", text: "Skill Upgrade / Project Work (60 min)", checked: false },
    { id: "12", text: "Content Creation (30 min) - Write hook, save ideas", checked: false },
  ])

  const [jobBlock, setJobBlock] = useState<ChecklistItem[]>([
    { id: "13", text: "Deliver assigned tasks honestly", checked: false },
    { id: "14", text: "Learn something reusable", checked: false },
    { id: "15", text: "Don't emotionally over-invest", checked: false },
    { id: "16", text: "Note: Bugs solved & patterns learned", checked: false },
  ])

  const [eveningBlock, setEveningBlock] = useState<ChecklistItem[]>([
    { id: "17", text: "Personal Channel (15-20 min) - Record thoughts", checked: false },
    { id: "18", text: "Light Revision / Reading (30 min)", checked: false },
    { id: "19", text: "Day Review (10 min)", checked: false },
  ])

  const [nightBlock, setNightBlock] = useState<ChecklistItem[]>([
    { id: "20", text: "No coding", checked: false },
    { id: "21", text: "No heavy thinking", checked: false },
    { id: "22", text: "Light reading / reflection", checked: false },
    { id: "23", text: "Sleep before 11:00 PM", checked: false },
  ])

  const [weeklyContent, setWeeklyContent] = useState<ChecklistItem[]>([
    { id: "24", text: "Faceless Channel: 5-7 shorts/week", checked: false },
    { id: "25", text: "Batch content on weekend", checked: false },
    { id: "26", text: "Personal Channel: 2-3 videos/week", checked: false },
    { id: "27", text: "Topics: Lessons, mistakes, growth journey", checked: false },
  ])

  const [mentalRules, setMentalRules] = useState<ChecklistItem[]>([
    { id: "28", text: "Don't skip mornings", checked: false },
    { id: "29", text: "Don't chase motivation", checked: false },
    { id: "30", text: "Don't compare timelines", checked: false },
    { id: "31", text: "Show up even when tired", checked: false },
  ])

  const [sundayReset, setSundayReset] = useState<ChecklistItem[]>([
    { id: "32", text: "Review week", checked: false },
    { id: "33", text: "Plan next week", checked: false },
    { id: "34", text: "Batch content", checked: false },
    { id: "35", text: "Update progress tracker", checked: false },
  ])

  const toggleItem = (id: string, blockSetter: any, block: ChecklistItem[]) => {
    blockSetter(block.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item)))
  }

  const addDailyCheckpoint = (blockIndex: number) => {
    if (!newCheckpointDaily.trim()) return

    const newItem: ChecklistItem = {
      id: Date.now().toString(),
      text: newCheckpointDaily,
      checked: false,
    }

    if (blockIndex === 0) setMorningBlock([...morningBlock, newItem])
    else if (blockIndex === 1) setMiddayBlock([...middayBlock, newItem])
    else if (blockIndex === 2) setPreJobBlock([...preJobBlock, newItem])
    else if (blockIndex === 3) setJobBlock([...jobBlock, newItem])
    else if (blockIndex === 4) setEveningBlock([...eveningBlock, newItem])
    else if (blockIndex === 5) setNightBlock([...nightBlock, newItem])

    setNewCheckpointDaily("")
  }

  const deleteCheckpoint = (id: string, blockIndex: number) => {
    if (blockIndex === 0) setMorningBlock(morningBlock.filter((item) => item.id !== id))
    else if (blockIndex === 1) setMiddayBlock(middayBlock.filter((item) => item.id !== id))
    else if (blockIndex === 2) setPreJobBlock(preJobBlock.filter((item) => item.id !== id))
    else if (blockIndex === 3) setJobBlock(jobBlock.filter((item) => item.id !== id))
    else if (blockIndex === 4) setEveningBlock(eveningBlock.filter((item) => item.id !== id))
    else if (blockIndex === 5) setNightBlock(nightBlock.filter((item) => item.id !== id))
  }

  const addWeeklyCheckpoint = () => {
    if (!newCheckpointWeekly.trim()) return

    const newItem: ChecklistItem = {
      id: Date.now().toString(),
      text: newCheckpointWeekly,
      checked: false,
    }

    setWeeklyContent([...weeklyContent, newItem])
    setNewCheckpointWeekly("")
  }

  const deleteWeeklyCheckpoint = (id: string) => {
    setWeeklyContent(weeklyContent.filter((item) => item.id !== id))
  }

  const calculateProgress = (items: ChecklistItem[]) => {
    const completed = items.filter((item) => item.checked).length
    return (completed / items.length) * 100
  }

  const allDailyItems = [...morningBlock, ...middayBlock, ...preJobBlock, ...jobBlock, ...eveningBlock, ...nightBlock]

  const dailyProgress = calculateProgress(allDailyItems)

  const timeBlocks: TimeBlock[] = [
    {
      time: "6:00 AM - 9:30 AM",
      title: "HIGH-LEVERAGE ZONE",
      duration: "3.5 hours",
      items: morningBlock,
      icon: Sun,
      color: "text-primary",
    },
    {
      time: "9:30 AM - 11:30 AM",
      title: "MIDDAY RESET",
      duration: "2 hours",
      items: middayBlock,
      icon: Coffee,
      color: "text-accent",
    },
    {
      time: "11:30 AM - 1:30 PM",
      title: "PRE-JOB FOCUS BLOCK",
      duration: "2 hours",
      items: preJobBlock,
      icon: Code,
      color: "text-chart-3",
    },
    {
      time: "2:00 PM - 8:00 PM",
      title: "JOB TIME",
      duration: "6 hours",
      items: jobBlock,
      icon: Briefcase,
      color: "text-chart-4",
    },
    {
      time: "8:30 PM - 10:00 PM",
      title: "LIGHT OUTPUT ZONE",
      duration: "1.5 hours",
      items: eveningBlock,
      icon: Video,
      color: "text-chart-2",
    },
    {
      time: "10:00 PM - 11:00 PM",
      title: "NIGHT SHUTDOWN",
      duration: "1 hour",
      items: nightBlock,
      icon: Moon,
      color: "text-muted-foreground",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Daily Command Center</h1>
                <p className="text-sm text-muted-foreground">Final-Year CS Student · Developer · Creator</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/manage-tabs">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Settings className="w-4 h-4" />
                  Manage Tabs
                </Button>
              </Link>
              <Badge variant="outline" className="text-sm px-4 py-2">
                <Calendar className="w-4 h-4 mr-2" />
                {activeDay}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardDescription className="text-muted-foreground">Daily Progress</CardDescription>
              <CardTitle className="text-3xl font-bold text-primary">{dailyProgress.toFixed(0)}%</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={dailyProgress} className="h-2" />
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardDescription className="text-muted-foreground">Tasks Completed</CardDescription>
              <CardTitle className="text-3xl font-bold text-accent">
                {allDailyItems.filter((i) => i.checked).length}/{allDailyItems.length}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4" />
                <span>Keep pushing forward</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardDescription className="text-muted-foreground">Focus Time</CardDescription>
              <CardTitle className="text-3xl font-bold text-chart-3">15h</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Structured schedule</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardDescription className="text-muted-foreground">Goal</CardDescription>
              <CardTitle className="text-lg font-bold text-foreground text-balance">Big Company Job</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="w-4 h-4" />
                <span>Personal brand</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="daily" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md bg-secondary">
            <TabsTrigger
              value="daily"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Clock className="w-4 h-4 mr-2" />
              Daily Schedule
            </TabsTrigger>
            <TabsTrigger
              value="weekly"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Video className="w-4 h-4 mr-2" />
              Weekly Goals
            </TabsTrigger>
            <TabsTrigger
              value="mindset"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Brain className="w-4 h-4 mr-2" />
              Mental Rules
            </TabsTrigger>
          </TabsList>

          {/* Daily Schedule Tab */}
          <TabsContent value="daily" className="space-y-6">
            <div className="grid gap-6">
              {timeBlocks.map((block, index) => {
                const blockProgress = calculateProgress(block.items)
                const Icon = block.icon

                return (
                  <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-12 h-12 bg-secondary rounded-lg flex items-center justify-center ${block.color}`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <CardTitle className="text-foreground">{block.title}</CardTitle>
                            <CardDescription className="text-muted-foreground mt-1">
                              {block.time} · {block.duration}
                            </CardDescription>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-sm">
                          {block.items.filter((i) => i.checked).length}/{block.items.length}
                        </Badge>
                      </div>
                      <Progress value={blockProgress} className="h-1.5 mt-4" />
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-auto">
                        <div className="space-y-3">
                          {block.items.map((item) => (
                            <div key={item.id} className="flex items-start gap-3 group">
                              <Checkbox
                                id={item.id}
                                checked={item.checked}
                                onCheckedChange={() => {
                                  if (index === 0) toggleItem(item.id, setMorningBlock, morningBlock)
                                  else if (index === 1) toggleItem(item.id, setMiddayBlock, middayBlock)
                                  else if (index === 2) toggleItem(item.id, setPreJobBlock, preJobBlock)
                                  else if (index === 3) toggleItem(item.id, setJobBlock, jobBlock)
                                  else if (index === 4) toggleItem(item.id, setEveningBlock, eveningBlock)
                                  else if (index === 5) toggleItem(item.id, setNightBlock, nightBlock)
                                }}
                                className="mt-0.5"
                              />
                              <label
                                htmlFor={item.id}
                                className={`text-sm leading-relaxed cursor-pointer flex-1 transition-all ${
                                  item.checked
                                    ? "line-through text-muted-foreground"
                                    : "text-foreground group-hover:text-primary"
                                }`}
                              >
                                {item.text}
                              </label>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteCheckpoint(item.id, index)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0"
                              >
                                <X className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>

                      <Separator className="my-4" />
                      <div className="flex gap-2">
                        <Input
                          placeholder="Add new checkpoint..."
                          value={newCheckpointDaily}
                          onChange={(e) => setNewCheckpointDaily(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") addDailyCheckpoint(index)
                          }}
                          className="flex-1"
                        />
                        <Button onClick={() => addDailyCheckpoint(index)} size="sm" className="gap-2">
                          <Plus className="w-4 h-4" />
                          Add
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Key Reminder */}
            <Card className="bg-primary/10 border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-primary" />
                  <CardTitle className="text-primary">Career-Deciding Window</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground leading-relaxed">
                  <strong>Morning (6:00 AM - 9:30 AM)</strong> is your most critical time block. This 3.5-hour window
                  determines your interview readiness and job prospects. Understanding beats speed. Never waste this
                  golden hour.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Weekly Content Tab */}
          <TabsContent value="weekly" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-chart-2/20 rounded-lg flex items-center justify-center">
                      <Play className="w-6 h-6 text-chart-2" />
                    </div>
                    <div>
                      <CardTitle className="text-foreground">Weekly Content Goals</CardTitle>
                      <CardDescription className="text-muted-foreground">Build your personal brand</CardDescription>
                    </div>
                  </div>
                  <Progress value={calculateProgress(weeklyContent)} className="h-1.5 mt-4" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {weeklyContent.map((item) => (
                      <div key={item.id} className="flex items-start gap-3 group">
                        <Checkbox
                          id={item.id}
                          checked={item.checked}
                          onCheckedChange={() => toggleItem(item.id, setWeeklyContent, weeklyContent)}
                          className="mt-0.5"
                        />
                        <label
                          htmlFor={item.id}
                          className={`text-sm leading-relaxed cursor-pointer flex-1 transition-all ${
                            item.checked
                              ? "line-through text-muted-foreground"
                              : "text-foreground group-hover:text-chart-2"
                          }`}
                        >
                          {item.text}
                        </label>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteWeeklyCheckpoint(item.id)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0"
                        >
                          <X className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-4" />
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add new goal..."
                      value={newCheckpointWeekly}
                      onChange={(e) => setNewCheckpointWeekly(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") addWeeklyCheckpoint()
                      }}
                      className="flex-1"
                    />
                    <Button onClick={addWeeklyCheckpoint} size="sm" className="gap-2">
                      <Plus className="w-4 h-4" />
                      Add
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-chart-4/20 rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-chart-4" />
                    </div>
                    <div>
                      <CardTitle className="text-foreground">Sunday Reset</CardTitle>
                      <CardDescription className="text-muted-foreground">Non-negotiable weekly review</CardDescription>
                    </div>
                  </div>
                  <Progress value={calculateProgress(sundayReset)} className="h-1.5 mt-4" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sundayReset.map((item) => (
                      <div key={item.id} className="flex items-start gap-3 group">
                        <Checkbox
                          id={item.id}
                          checked={item.checked}
                          onCheckedChange={() => toggleItem(item.id, setSundayReset, sundayReset)}
                          className="mt-0.5"
                        />
                        <label
                          htmlFor={item.id}
                          className={`text-sm leading-relaxed cursor-pointer flex-1 transition-all ${
                            item.checked
                              ? "line-through text-muted-foreground"
                              : "text-foreground group-hover:text-chart-4"
                          }`}
                        >
                          {item.text}
                        </label>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-accent/10 border-accent/20">
              <CardHeader>
                <CardTitle className="text-accent">Content Strategy Note</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-foreground leading-relaxed">
                  <p>
                    <strong>Faceless Channel:</strong> Batch 5-7 shorts on weekends using repeatable formats. Focus on
                    consistency over perfection.
                  </p>
                  <Separator className="bg-accent/20" />
                  <p>
                    <strong>Personal Channel:</strong> Share 2-3 videos weekly about lessons learned, mistakes made, and
                    your growth journey. Authenticity &gt; production quality.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Mental Rules Tab */}
          <TabsContent value="mindset" className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-chart-3/20 rounded-lg flex items-center justify-center">
                    <Brain className="w-6 h-6 text-chart-3" />
                  </div>
                  <div>
                    <CardTitle className="text-foreground">Mental Rules (Read Daily)</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Non-negotiable principles for success
                    </CardDescription>
                  </div>
                </div>
                <Progress value={calculateProgress(mentalRules)} className="h-1.5 mt-4" />
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mentalRules.map((item) => (
                    <div key={item.id} className="flex items-start gap-3 group">
                      <Checkbox
                        id={item.id}
                        checked={item.checked}
                        onCheckedChange={() => toggleItem(item.id, setMentalRules, mentalRules)}
                        className="mt-0.5"
                      />
                      <label
                        htmlFor={item.id}
                        className={`text-base leading-relaxed cursor-pointer flex-1 transition-all font-medium ${
                          item.checked
                            ? "line-through text-muted-foreground"
                            : "text-foreground group-hover:text-chart-3"
                        }`}
                      >
                        {item.text}
                      </label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-primary text-lg">✨ Remember</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-foreground leading-relaxed">
                  <p>
                    • <strong>Sleep = Mental Edge:</strong> Never compromise on 11 PM bedtime
                  </p>
                  <p>
                    • <strong>This job is a launchpad,</strong> not your destination
                  </p>
                  <p>
                    • <strong>Show up even when tired</strong> — discipline beats motivation
                  </p>
                  <p>
                    • <strong>Understanding &gt; Speed</strong> in interview prep
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-accent/5 border-accent/20">
                <CardHeader>
                  <CardTitle className="text-accent text-lg">🎯 Your Goal</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-foreground leading-relaxed">
                  <p>
                    <strong className="text-lg">Big-Company Job</strong>
                  </p>
                  <p className="text-muted-foreground">+ Personal Brand Foundation</p>
                  <Separator className="bg-accent/20 my-3" />
                  <p>
                    You&apos;re building two assets simultaneously: technical skills for employment and personal brand for
                    long-term leverage.
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-destructive/10 border-destructive/20">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-destructive/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-destructive" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-destructive text-lg">Critical Warning</h3>
                    <p className="text-sm text-foreground leading-relaxed">
                      Don&apos;t skip mornings. Don&apos;t chase motivation. Don&apos;t compare your timeline to others. Your morning
                      routine (6:00-9:30 AM) is the single most important factor in landing your target job. Protect it
                      at all costs.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Footer Note */}
        <Card className="mt-8 bg-secondary border-border">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <BookOpen className="w-5 h-5" />
              <p className="leading-relaxed">
                <strong className="text-foreground">Pro Tip:</strong> Maintain one master notebook for all learnings.
                Write down what confused you yesterday during your 30-minute revision block.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
