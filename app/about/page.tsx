import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Sparkles, Users, Share2, BookmarkCheck } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us - AI Prompt Hub",
  description: "Learn about AI Prompt Hub - your go-to platform for discovering, sharing, and saving AI prompts for ChatGPT, Gemini, Claude, and more.",
}

export default function AboutPage() {
  const websiteName = "AI Prompt Hub"

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl mx-auto px-4 py-8">
        <Link 
          href="/" 
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <h1 className="text-3xl font-bold mb-6">About {websiteName}</h1>

        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-semibold mb-3">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              {websiteName} is dedicated to helping people unlock the full potential of AI through better prompts. 
              We believe that the right prompt can transform how you interact with AI tools, making them more 
              powerful, creative, and useful for your specific needs.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">What We Do</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We&apos;ve built a community-driven platform where users can discover, share, and save prompts for 
              various AI agents including ChatGPT, Gemini, Claude, Stable Diffusion, Midjourney, and many more. 
              Whether you&apos;re a developer, writer, designer, or just curious about AI, you&apos;ll find prompts 
              that can help you achieve better results.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="p-4 rounded-lg border bg-card">
                <Sparkles className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Discover Prompts</h3>
                <p className="text-sm text-muted-foreground">
                  Browse thousands of curated prompts across different categories and AI platforms.
                </p>
              </div>
              
              <div className="p-4 rounded-lg border bg-card">
                <Share2 className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Share Your Creations</h3>
                <p className="text-sm text-muted-foreground">
                  Contribute your best prompts and help others get more out of their AI tools.
                </p>
              </div>
              
              <div className="p-4 rounded-lg border bg-card">
                <BookmarkCheck className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Save Favorites</h3>
                <p className="text-sm text-muted-foreground">
                  Build your personal collection of go-to prompts for quick access anytime.
                </p>
              </div>
              
              <div className="p-4 rounded-lg border bg-card">
                <Users className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Join the Community</h3>
                <p className="text-sm text-muted-foreground">
                  Connect with other AI enthusiasts, share tips, and learn from the community.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Supported AI Platforms</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our platform supports prompts for a wide range of AI tools and services:
            </p>
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 text-muted-foreground">
              <li className="flex items-center gap-2">• ChatGPT</li>
              <li className="flex items-center gap-2">• Google Gemini</li>
              <li className="flex items-center gap-2">• Claude</li>
              <li className="flex items-center gap-2">• Stable Diffusion</li>
              <li className="flex items-center gap-2">• Midjourney</li>
              <li className="flex items-center gap-2">• DALL-E</li>
              <li className="flex items-center gap-2">• Copilot</li>
              <li className="flex items-center gap-2">• Perplexity</li>
              <li className="flex items-center gap-2">• And many more...</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Our Values</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <strong className="text-foreground">Community First:</strong> We believe in the power of sharing knowledge 
                and helping each other succeed with AI.
              </li>
              <li>
                <strong className="text-foreground">Quality Over Quantity:</strong> We focus on curating high-quality, 
                effective prompts that deliver real results.
              </li>
              <li>
                <strong className="text-foreground">Accessibility:</strong> AI should be accessible to everyone, regardless 
                of technical expertise.
              </li>
              <li>
                <strong className="text-foreground">Continuous Learning:</strong> The AI landscape evolves rapidly, and we&apos;re 
                committed to staying at the forefront.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Get in Touch</h2>
            <p className="text-muted-foreground leading-relaxed">
              Have questions, suggestions, or feedback? We&apos;d love to hear from you! Visit our{" "}
              <Link href="/contact" className="text-primary hover:underline">Contact page</Link> to get in touch 
              with our team.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
