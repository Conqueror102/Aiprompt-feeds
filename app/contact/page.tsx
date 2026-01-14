import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Mail, MessageSquare, HelpCircle, Bug } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact Us - AI Prompt Hub",
  description: "Get in touch with AI Prompt Hub. We'd love to hear from you - questions, feedback, or suggestions.",
}

export default function ContactPage() {
  const websiteName = "AI Prompt Hub"
  const contactEmail = "contact@aiprompts.com"
  const supportEmail = "support@aiprompts.com"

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

        <h1 className="text-3xl font-bold mb-2">Contact Us</h1>
        <p className="text-muted-foreground mb-8">
          We&apos;d love to hear from you! Whether you have a question, feedback, or just want to say hello, 
          feel free to reach out.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="p-6 rounded-lg border bg-card">
            <Mail className="w-8 h-8 text-primary mb-4" />
            <h2 className="text-lg font-semibold mb-2">General Inquiries</h2>
            <p className="text-sm text-muted-foreground mb-3">
              For general questions about {websiteName}, partnerships, or media inquiries.
            </p>
            <a 
              href={`mailto:${contactEmail}`} 
              className="text-primary hover:underline font-medium"
            >
              {contactEmail}
            </a>
          </div>

          <div className="p-6 rounded-lg border bg-card">
            <HelpCircle className="w-8 h-8 text-primary mb-4" />
            <h2 className="text-lg font-semibold mb-2">Support</h2>
            <p className="text-sm text-muted-foreground mb-3">
              Need help with your account or have technical issues? Our support team is here to help.
            </p>
            <a 
              href={`mailto:${supportEmail}`} 
              className="text-primary hover:underline font-medium"
            >
              {supportEmail}
            </a>
          </div>

          <div className="p-6 rounded-lg border bg-card">
            <MessageSquare className="w-8 h-8 text-primary mb-4" />
            <h2 className="text-lg font-semibold mb-2">Feedback</h2>
            <p className="text-sm text-muted-foreground mb-3">
              Have suggestions for improving our platform? We value your feedback and ideas.
            </p>
            <a 
              href={`mailto:${contactEmail}?subject=Feedback`} 
              className="text-primary hover:underline font-medium"
            >
              Send Feedback
            </a>
          </div>

          <div className="p-6 rounded-lg border bg-card">
            <Bug className="w-8 h-8 text-primary mb-4" />
            <h2 className="text-lg font-semibold mb-2">Report an Issue</h2>
            <p className="text-sm text-muted-foreground mb-3">
              Found a bug or something not working correctly? Let us know so we can fix it.
            </p>
            <a 
              href={`mailto:${supportEmail}?subject=Bug Report`} 
              className="text-primary hover:underline font-medium"
            >
              Report Bug
            </a>
          </div>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="p-4 rounded-lg border">
              <h3 className="font-medium mb-2">How do I create an account?</h3>
              <p className="text-sm text-muted-foreground">
                Click the &quot;Sign Up&quot; button in the navigation bar and follow the registration process. 
                You can sign up with your email or use social login options.
              </p>
            </div>
            <div className="p-4 rounded-lg border">
              <h3 className="font-medium mb-2">How do I submit a prompt?</h3>
              <p className="text-sm text-muted-foreground">
                Once logged in, click &quot;Add Prompt&quot; in the navigation. Fill in the prompt details, 
                select the appropriate AI platform, and submit for the community to discover.
              </p>
            </div>
            <div className="p-4 rounded-lg border">
              <h3 className="font-medium mb-2">Can I edit or delete my prompts?</h3>
              <p className="text-sm text-muted-foreground">
                Yes! You can edit or delete any prompts you&apos;ve created from your profile page or 
                directly from the prompt detail page.
              </p>
            </div>
            <div className="p-4 rounded-lg border">
              <h3 className="font-medium mb-2">How do I report inappropriate content?</h3>
              <p className="text-sm text-muted-foreground">
                If you find content that violates our guidelines, please email us at {supportEmail} with 
                the prompt link and reason for reporting.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Response Time</h2>
          <p className="text-muted-foreground">
            We aim to respond to all inquiries within 24-48 hours during business days. For urgent matters, 
            please include &quot;URGENT&quot; in your email subject line.
          </p>
        </section>
      </div>
    </div>
  )
}
