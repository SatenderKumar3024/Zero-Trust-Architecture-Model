"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { FileText, Book, Video, LinkIcon, Download, ExternalLink, Search } from "lucide-react"
import FeedbackForm from "@/components/feedback-form"
import AchievementBadges from "@/components/achievement-badges"
import SocialShare from "@/components/social-share"

const resources = [
  {
    id: "nist-sp800-207",
    title: "NIST SP 800-207",
    description: "Zero Trust Architecture - Official NIST Special Publication",
    type: "document",
    url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf",
    level: "advanced",
  },
  {
    id: "zero-trust-explained",
    title: "Zero Trust Explained",
    description: "A beginner-friendly guide to Zero Trust security concepts",
    type: "article",
    url: "https://www.cloudflare.com/learning/security/glossary/what-is-zero-trust/",
    level: "beginner",
  },
  {
    id: "beyond-corp",
    title: "BeyondCorp: A New Approach to Enterprise Security",
    description: "Google's implementation of Zero Trust principles",
    type: "article",
    url: "https://cloud.google.com/beyondcorp",
    level: "intermediate",
  },
  {
    id: "zero-trust-video",
    title: "Zero Trust Architecture Explained",
    description: "Visual explanation of Zero Trust concepts and implementation",
    type: "video",
    url: "https://www.youtube.com/watch?v=FCWl-1Q-bNM",
    level: "beginner",
  },
  {
    id: "microsegmentation",
    title: "Microsegmentation in Zero Trust",
    description: "Deep dive into network microsegmentation strategies",
    type: "article",
    url: "https://www.paloaltonetworks.com/cyberpedia/what-is-microsegmentation",
    level: "advanced",
  },
  {
    id: "zero-trust-implementation",
    title: "Implementing Zero Trust: A Step-by-Step Guide",
    description: "Practical guide for organizations transitioning to Zero Trust",
    type: "document",
    url: "https://www.cisa.gov/sites/default/files/publications/CISA%20Zero%20Trust%20Maturity%20Model_Draft.pdf",
    level: "intermediate",
  },
  {
    id: "zero-trust-webinar",
    title: "Zero Trust Security Model Webinar",
    description: "Expert panel discussion on Zero Trust adoption challenges",
    type: "video",
    url: "https://www.sans.org/webcasts/zero-trust-security-model/",
    level: "intermediate",
  },
  {
    id: "zero-trust-cheatsheet",
    title: "Zero Trust Cheat Sheet",
    description: "Quick reference guide for Zero Trust principles and components",
    type: "document",
    url: "https://www.sans.org/security-resources/posters/zero-trust-principles/235/download",
    level: "beginner",
  },
  {
    id: "zero-trust-case-studies",
    title: "Zero Trust Case Studies",
    description: "Real-world examples of successful Zero Trust implementations",
    type: "article",
    url: "https://www.ncsc.gov.uk/collection/zero-trust-architecture",
    level: "intermediate",
  },
]

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesTab = activeTab === "all" || resource.level === activeTab

    return matchesSearch && matchesTab
  })

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "document":
        return <FileText className="h-6 w-6 text-neon-blue" />
      case "article":
        return <Book className="h-6 w-6 text-cyber-purple" />
      case "video":
        return <Video className="h-6 w-6 text-glitch-red" />
      default:
        return <LinkIcon className="h-6 w-6 text-gray-400" />
    }
  }

  return (
    <div className="container max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-6">
          Zero Trust <span className="text-neon-blue">Resources</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Explore these resources to deepen your understanding of Zero Trust principles, architecture, and
          implementation strategies.
        </p>
      </motion.div>

      <div className="mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search resources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-midnight border-gray-700"
          />
        </div>
      </div>

      <Tabs defaultValue="all" className="mb-8" onValueChange={setActiveTab}>
        <div className="flex justify-center">
          <TabsList className="bg-midnight/50 border border-neon-blue/20">
            <TabsTrigger value="all">All Levels</TabsTrigger>
            <TabsTrigger value="beginner" className="data-[state=active]:bg-green-500 data-[state=active]:text-white">
              Beginner
            </TabsTrigger>
            <TabsTrigger
              value="intermediate"
              className="data-[state=active]:bg-yellow-500 data-[state=active]:text-white"
            >
              Intermediate
            </TabsTrigger>
            <TabsTrigger value="advanced" className="data-[state=active]:bg-red-500 data-[state=active]:text-white">
              Advanced
            </TabsTrigger>
          </TabsList>
        </div>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {filteredResources.length > 0 ? (
          filteredResources.map((resource) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-midnight border-neon-blue/30 h-full flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    {getResourceIcon(resource.type)}
                    <div
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        resource.level === "beginner"
                          ? "bg-green-900/30 text-green-500 border border-green-500/30"
                          : resource.level === "intermediate"
                            ? "bg-yellow-900/30 text-yellow-500 border border-yellow-500/30"
                            : "bg-red-900/30 text-red-500 border border-red-500/30"
                      }`}
                    >
                      {resource.level.charAt(0).toUpperCase() + resource.level.slice(1)}
                    </div>
                  </div>
                  <CardTitle className="font-space-grotesk text-white mt-2">{resource.title}</CardTitle>
                  <CardDescription>{resource.description}</CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto pt-4">
                  <Button asChild variant="outline" className="w-full">
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center"
                    >
                      {resource.type === "document" ? (
                        <>
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </>
                      ) : (
                        <>
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View Resource
                        </>
                      )}
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-400 text-lg">No resources found matching your search criteria.</p>
          </div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-midnight/50 border border-neon-blue/20 rounded-xl p-8 mb-16"
      >
        <h2 className="font-orbitron text-2xl font-bold text-neon-blue mb-6">Contact Information</h2>
        <p className="text-gray-300 mb-6">
          For more information about Zero Trust implementation or cybersecurity consulting services, please feel free to
          reach out.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-midnight border-neon-blue/30">
            <CardHeader>
              <CardTitle className="font-space-grotesk text-white">Satender Kumar</CardTitle>
              <CardDescription>Cybersecurity Specialist</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-gray-300">
                <p>Email: satender@example.com</p>
                <p>LinkedIn: linkedin.com/in/satender-kumar</p>
                <p>GitHub: github.com/satender-kumar</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-midnight border-neon-blue/30">
            <CardHeader>
              <CardTitle className="font-space-grotesk text-white">Download Resume</CardTitle>
              <CardDescription>Learn more about my experience and qualifications</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-neon-blue hover:bg-neon-blue/80 text-midnight font-medium">
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </Button>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mb-16"
      >
        <AchievementBadges />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <FeedbackForm />

        <div className="bg-midnight/50 border border-neon-blue/20 rounded-xl p-6">
          <h3 className="font-orbitron text-xl font-bold text-neon-blue mb-4">Share This Resource</h3>
          <p className="text-gray-300 mb-6">
            Found this Zero Trust resource helpful? Share it with your network to help others learn about cybersecurity
            best practices.
          </p>
          <div className="flex justify-center">
            <SocialShare
              title="Zero Trust Cybersecurity Awareness"
              text="Learn about Zero Trust security principles with this interactive resource by Satender Kumar"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
