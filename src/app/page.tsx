"use client"

import * as React from "react"
import {
  Shield,
  User,
  Bell,
  Settings,
  Clock,
  Globe,
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  TabletSmartphone,
  BarChart,
} from "lucide-react"
import Image from "next/image"

import {
  Bar,
  BarChart as BarChartComponent,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PanicButton } from "@/components/panic-button"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

type UnlockRequest = {
  id: number
  type: "Website" | "App"
  name: string
  reason: string
}

type AppTimeLimit = {
  id: string
  name: string
  icon: React.ElementType
  limit: number
}

const initialUnlockRequests: UnlockRequest[] = [
  { id: 1, type: "Website", name: "coolmathgames.com", reason: "For homework" },
  { id: 2, type: "App", name: "Drawing Pad", reason: "I want to draw a picture for grandma." },
]

const initialAppTimeLimits: AppTimeLimit[] = [
    { id: 'youtube', name: 'YouTube', icon: TabletSmartphone, limit: 60 },
    { id: 'games', name: 'Games', icon: TabletSmartphone, limit: 90 },
    { id: 'social', name: 'Social Media', icon: TabletSmartphone, limit: 30 },
]

const chartData = [
  { category: "Educational", time: 125, fill: "var(--color-educational)" },
  { category: "Games", time: 80, fill: "var(--color-games)" },
  { category: "Videos", time: 60, fill: "var(--color-videos)" },
  { category: "Social", time: 20, fill: "var(--color-social)" },
  { category: "Other", time: 45, fill: "var(--color-other)" },
]

const chartConfig = {
  time: {
    label: "Time (mins)",
  },
  educational: {
    label: "Educational",
    color: "hsl(var(--accent))",
  },
  games: {
    label: "Games",
    color: "hsl(var(--primary))",
  },
  videos: {
    label: "Videos",
    color: "hsl(var(--secondary))",
  },
  social: {
    label: "Social",
    color: "hsl(var(--destructive))",
  },
  other: {
    label: "Other",
    color: "hsl(var(--muted-foreground))",
  },
}

export default function GuardianKidDashboard() {
  const [unlockRequests, setUnlockRequests] = React.useState(initialUnlockRequests)
  const [appTimeLimits, setAppTimeLimits] = React.useState(initialAppTimeLimits)
  const [whitelisted, setWhitelisted] = React.useState(["pbskids.org", "wikipedia.org"])
  const [blacklisted, setBlacklisted] = React.useState(["tiktok.com"])
  const [newWebsite, setNewWebsite] = React.useState("")

  const handleRequest = (id: number, approved: boolean) => {
    setUnlockRequests(unlockRequests.filter((req) => req.id !== id))
    // Add toast notification logic here
  }
  
  const handleTimeLimitChange = (id: string, value: number[]) => {
      setAppTimeLimits(
          appTimeLimits.map((app) => (app.id === id ? { ...app, limit: value[0] } : app))
      )
  }

  const addWebsite = (list: "white" | "black") => {
    if (newWebsite.trim() === "") return
    if (list === "white") {
      setWhitelisted([...whitelisted, newWebsite.trim()])
    } else {
      setBlacklisted([...blacklisted, newWebsite.trim()])
    }
    setNewWebsite("")
  }

  const removeWebsite = (site: string, list: "white" | "black") => {
    if(list === 'white') {
        setWhitelisted(whitelisted.filter(s => s !== site));
    } else {
        setBlacklisted(blacklisted.filter(s => s !== site));
    }
  }


  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-body">
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-card px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Shield className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-foreground font-headline">
            GuardianKid
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <PanicButton />
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
            <span className="sr-only">Settings</span>
          </Button>
          <Avatar className="h-9 w-9">
            <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="parent avatar" />
            <AvatarFallback>P</AvatarFallback>
          </Avatar>
        </div>
      </header>
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto grid max-w-7xl auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          
          <Card className="lg:col-span-1">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle>Child's Profile</CardTitle>
              <User className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4 text-center">
              <Avatar className="h-24 w-24 border-4 border-primary/50">
                <Image src="https://placehold.co/128x128.png" alt="Child's avatar" width={128} height={128} data-ai-hint="child portrait" />
              </Avatar>
              <div className="grid gap-1">
                <p className="text-xl font-bold">Alex</p>
                <p className="text-sm text-muted-foreground">Age: 8</p>
                <Badge className="w-fit mx-auto" style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))'}}>
                  Online
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle>Unlock Requests</CardTitle>
              <Bell className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {unlockRequests.length > 0 ? unlockRequests.map((req) => (
                    <TableRow key={req.id}>
                      <TableCell>
                        <Badge variant="secondary" className="gap-1">
                          {req.type === "App" ? <TabletSmartphone className="h-3 w-3" /> : <Globe className="h-3 w-3" />}
                          {req.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{req.name}</TableCell>
                      <TableCell className="text-muted-foreground text-sm italic">"{req.reason}"</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="text-green-600 hover:text-green-700" onClick={() => handleRequest(req.id, true)}>
                          <CheckCircle2 className="h-5 w-5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-red-600 hover:text-red-700" onClick={() => handleRequest(req.id, false)}>
                          <XCircle className="h-5 w-5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                        <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">No pending requests</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle>Today's Usage</CardTitle>
              <BarChart className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
               <ChartContainer config={chartConfig} className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChartComponent data={chartData} layout="vertical" margin={{ left: 10, right: 10 }}>
                        <XAxis type="number" hide />
                        <YAxis dataKey="category" type="category" tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} width={80}/>
                        <Tooltip cursor={{fill: 'hsl(var(--background))'}} content={<ChartTooltipContent />} />
                        <Bar dataKey="time" radius={5} />
                    </BarChartComponent>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle>Time Management</CardTitle>
              <Clock className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="grid gap-6">
                {appTimeLimits.map(app => (
                    <div key={app.id} className="grid gap-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor={app.id} className="flex items-center gap-2">
                                <app.icon className="h-4 w-4" />
                                {app.name}
                            </Label>
                            <span className="text-sm font-medium text-muted-foreground">{app.limit} mins/day</span>
                        </div>
                        <Slider id={app.id} value={[app.limit]} onValueChange={(value) => handleTimeLimitChange(app.id, value)} max={180} step={15} />
                    </div>
                ))}
            </CardContent>
          </Card>

          <Card className="lg:col-span-4">
            <CardHeader className="pb-2">
              <CardTitle>Content Filtering</CardTitle>
              <CardDescription>Manage which websites your child can access.</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="whitelist">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="whitelist">Allowed</TabsTrigger>
                  <TabsTrigger value="blacklist">Blocked</TabsTrigger>
                </TabsList>
                <div className="flex items-center gap-2 my-4">
                  <Input 
                    value={newWebsite} 
                    onChange={e => setNewWebsite(e.target.value)}
                    placeholder="example.com"
                  />
                  <Button onClick={() => addWebsite('white')}><Plus className="h-4 w-4 mr-2"/>Add to Allowed</Button>
                  <Button variant="destructive" onClick={() => addWebsite('black')}><Plus className="h-4 w-4 mr-2"/>Add to Blocked</Button>
                </div>
                <TabsContent value="whitelist">
                    <WebsiteList sites={whitelisted} onRemove={(site) => removeWebsite(site, 'white')} />
                </TabsContent>
                <TabsContent value="blacklist">
                    <WebsiteList sites={blacklisted} onRemove={(site) => removeWebsite(site, 'black')} />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}


function WebsiteList({ sites, onRemove }: { sites: string[], onRemove: (site: string) => void }) {
    return (
        <div className="rounded-md border">
            <Table>
                <TableBody>
                    {sites.length > 0 ? sites.map(site => (
                        <TableRow key={site}>
                            <TableCell className="font-medium flex items-center justify-between">
                                <span className="flex items-center gap-2"><Globe className="h-4 w-4 text-muted-foreground" />{site}</span>
                                <Button variant="ghost" size="icon" onClick={() => onRemove(site)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell className="text-center h-24 text-muted-foreground">No websites in this list.</TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    )
}
