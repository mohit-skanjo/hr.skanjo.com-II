"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Upload,
  Search,
  FileText,
  TrendingUp,
  Users,
  Database,
  Mail,
  FolderOpen,
  Filter,
  Download,
  Star,
  Clock,
  Briefcase,
  MapPin,
  DollarSign,
} from "lucide-react";

// Mock data
const mockCVs = [
  {
    id: 1,
    name: "Sarah Johnson",
    title: "Senior Full Stack Developer",
    experience: "8 years",
    location: "San Francisco, CA",
    skills: ["React", "Node.js", "TypeScript", "AWS", "MongoDB"],
    matchScore: 95,
    salary: "$120k - $150k",
    source: "Gmail",
    date: "2024-01-15",
  },
  {
    id: 2,
    name: "Michael Chen",
    title: "DevOps Engineer",
    experience: "6 years",
    location: "Austin, TX",
    skills: ["Kubernetes", "Docker", "CI/CD", "AWS", "Python"],
    matchScore: 88,
    salary: "$110k - $140k",
    source: "Drive",
    date: "2024-01-10",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    title: "Frontend Developer",
    experience: "5 years",
    location: "New York, NY",
    skills: ["React", "Vue.js", "CSS", "JavaScript", "Figma"],
    matchScore: 82,
    salary: "$100k - $130k",
    source: "Gmail",
    date: "2024-01-08",
  },
  {
    id: 4,
    name: "David Kim",
    title: "Backend Engineer",
    experience: "7 years",
    location: "Seattle, WA",
    skills: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Kafka"],
    matchScore: 79,
    salary: "$115k - $145k",
    source: "Drive",
    date: "2023-12-20",
  },
  {
    id: 5,
    name: "Jessica Taylor",
    title: "Product Manager",
    experience: "9 years",
    location: "Boston, MA",
    skills: ["Agile", "Jira", "Product Strategy", "User Research", "Analytics"],
    matchScore: 75,
    salary: "$130k - $160k",
    source: "Gmail",
    date: "2023-12-15",
  },
];

const stats = [
  { label: "Total CVs", value: "1,247", icon: FileText, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Indexed Today", value: "23", icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50" },
  { label: "Active Searches", value: "8", icon: Search, color: "text-purple-600", bg: "bg-purple-50" },
  { label: "Shortlisted", value: "42", icon: Star, color: "text-yellow-600", bg: "bg-yellow-50" },
];

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCV, setSelectedCV] = useState<number | null>(null);
  const [jdText, setJdText] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleJDUpload = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Database className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Skanjo Dashboard</h1>
                <p className="text-sm text-slate-500">AI-Powered CV Matching</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Mail className="w-4 h-4 mr-2" />
                Gmail: Connected
              </Button>
              <Button variant="outline" size="sm">
                <FolderOpen className="w-4 h-4 mr-2" />
                Drive: Connected
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.bg} rounded-lg flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="search" className="space-y-6">
          <TabsList className="bg-white border border-slate-200">
            <TabsTrigger value="search">
              <Search className="w-4 h-4 mr-2" />
              Smart Search
            </TabsTrigger>
            <TabsTrigger value="all">
              <Users className="w-4 h-4 mr-2" />
              All CVs
            </TabsTrigger>
            <TabsTrigger value="shortlisted">
              <Star className="w-4 h-4 mr-2" />
              Shortlisted
            </TabsTrigger>
          </TabsList>

          {/* Smart Search Tab */}
          <TabsContent value="search" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Upload Job Description</h2>
              <p className="text-slate-600 mb-4">
                Paste or upload a job description to find the best matching candidates from your CV database.
              </p>
              <textarea
                className="w-full h-40 p-4 border border-slate-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Paste job description here...

Example:
We're looking for a Senior Full Stack Developer with 5+ years of experience in React, Node.js, and cloud technologies. The ideal candidate should have strong problem-solving skills and experience with microservices architecture."
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
              />
              <div className="flex gap-3 mt-4">
                <Button 
                  onClick={handleJDUpload} 
                  disabled={!jdText || isSearching}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {isSearching ? (
                    <>
                      <Clock className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Find Matches
                    </>
                  )}
                </Button>
                <Button variant="outline">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload PDF
                </Button>
              </div>
            </Card>

            {jdText && (
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Top Matches ({mockCVs.length})
                  </h3>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  {mockCVs.map((cv) => (
                    <Card
                      key={cv.id}
                      className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                        selectedCV === cv.id ? "ring-2 ring-blue-500" : ""
                      }`}
                      onClick={() => setSelectedCV(cv.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="text-lg font-semibold text-slate-900">{cv.name}</h4>
                            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                              {cv.matchScore}% Match
                            </Badge>
                            <Badge variant="outline">{cv.source}</Badge>
                          </div>
                          <p className="text-slate-700 font-medium mb-2">{cv.title}</p>
                          <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-3">
                            <span className="flex items-center gap-1">
                              <Briefcase className="w-4 h-4" />
                              {cv.experience}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {cv.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              {cv.salary}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {cv.date}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {cv.skills.map((skill) => (
                              <Badge key={skill} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 ml-4">
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                            View CV
                          </Button>
                          <Button size="sm" variant="outline">
                            <Star className="w-4 h-4 mr-1" />
                            Shortlist
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>
            )}
          </TabsContent>

          {/* All CVs Tab */}
          <TabsContent value="all">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-slate-900">All CVs Database</h3>
                <div className="flex gap-2">
                  <Input
                    placeholder="Search by name, skills, title..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-80"
                  />
                  <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                {mockCVs.map((cv) => (
                  <Card key={cv.id} className="p-4 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-lg font-semibold text-slate-900">{cv.name}</h4>
                          <Badge variant="outline">{cv.source}</Badge>
                        </div>
                        <p className="text-slate-700 font-medium mb-2">{cv.title}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-3">
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-4 h-4" />
                            {cv.experience}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {cv.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {cv.date}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {cv.skills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 ml-4">
                        <Button size="sm" variant="outline">
                          View CV
                        </Button>
                        <Button size="sm" variant="outline">
                          <Star className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Shortlisted Tab */}
          <TabsContent value="shortlisted">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Shortlisted Candidates</h3>
              <p className="text-slate-600 mb-6">
                Candidates you've marked for further review or interview scheduling.
              </p>
              <div className="text-center py-12">
                <Star className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">No candidates shortlisted yet</p>
                <p className="text-sm text-slate-400 mt-2">
                  Start by searching for candidates and clicking the shortlist button
                </p>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
