import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Terms of Service - AI Prompt Hub",
  description: "Terms of Service for AI Prompt Hub. Read our terms and conditions for using our platform.",
}

export default function TermsOfServicePage() {
  const lastUpdated = "January 13, 2026"
  const websiteName = "AI Prompt Hub"
  const contactEmail = "contact@aiprompts.com"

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

        <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">Last updated: {lastUpdated}</p>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              By accessing and using {websiteName}, you accept and agree to be bound by these Terms of Service. 
              If you do not agree to these terms, please do not use our website. We reserve the right to modify 
              these terms at any time, and your continued use of the website constitutes acceptance of any changes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">2. Description of Service</h2>
            <p className="text-muted-foreground leading-relaxed">
              {websiteName} is a platform that allows users to browse, share, save, and discover AI prompts for 
              various AI agents including ChatGPT, Gemini, Claude, Stable Diffusion, and more. Our services include 
              user accounts, prompt sharing, community features, and related functionalities.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">3. User Accounts</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>You must be at least 13 years old to create an account.</li>
              <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
              <li>You are responsible for all activities that occur under your account.</li>
              <li>You must provide accurate and complete information when creating an account.</li>
              <li>We reserve the right to suspend or terminate accounts that violate these terms.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">4. User Content</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              By submitting content (prompts, comments, etc.) to our platform, you:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Grant us a non-exclusive, worldwide, royalty-free license to use, display, and distribute your content.</li>
              <li>Represent that you own or have the necessary rights to share the content.</li>
              <li>Agree not to submit content that is illegal, harmful, threatening, abusive, or violates any third-party rights.</li>
              <li>Understand that we may remove content that violates these terms without notice.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">5. Prohibited Activities</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">You agree not to:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Use the service for any illegal purpose or in violation of any laws</li>
              <li>Post content that is defamatory, obscene, or infringes on intellectual property rights</li>
              <li>Attempt to gain unauthorized access to our systems or other users&apos; accounts</li>
              <li>Use automated systems (bots, scrapers) without our permission</li>
              <li>Interfere with or disrupt the service or servers</li>
              <li>Impersonate any person or entity</li>
              <li>Spam or send unsolicited communications</li>
              <li>Upload malware or malicious code</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">6. Intellectual Property</h2>
            <p className="text-muted-foreground leading-relaxed">
              The {websiteName} name, logo, and all related graphics, icons, and service names are trademarks of 
              {websiteName}. You may not use these without our prior written permission. All other trademarks 
              are the property of their respective owners. The content, features, and functionality of our website 
              are owned by us and are protected by copyright, trademark, and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">7. Third-Party Links and Services</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our website may contain links to third-party websites or services that are not owned or controlled by us. 
              We have no control over and assume no responsibility for the content, privacy policies, or practices of 
              any third-party websites or services. You acknowledge and agree that we shall not be responsible or liable 
              for any damage or loss caused by the use of such websites or services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">8. Advertisements</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our website displays advertisements provided by third-party advertising networks, including Google AdSense. 
              These advertisements may use cookies and similar technologies to serve relevant ads. We are not responsible 
              for the content of these advertisements or any products or services advertised.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">9. Disclaimer of Warranties</h2>
            <p className="text-muted-foreground leading-relaxed">
              THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR 
              IMPLIED. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, SECURE, OR ERROR-FREE. WE MAKE NO 
              WARRANTIES REGARDING THE ACCURACY OR RELIABILITY OF ANY CONTENT OR INFORMATION OBTAINED THROUGH THE SERVICE.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">10. Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, {websiteName.toUpperCase()} SHALL NOT BE LIABLE FOR ANY INDIRECT, 
              INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, 
              DATA, OR OTHER INTANGIBLE LOSSES, RESULTING FROM YOUR USE OF OR INABILITY TO USE THE SERVICE.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">11. Indemnification</h2>
            <p className="text-muted-foreground leading-relaxed">
              You agree to indemnify and hold harmless {websiteName}, its officers, directors, employees, and agents 
              from any claims, damages, losses, liabilities, and expenses (including legal fees) arising out of your 
              use of the service or violation of these terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">12. Termination</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may terminate or suspend your account and access to the service immediately, without prior notice, 
              for any reason, including breach of these Terms. Upon termination, your right to use the service will 
              immediately cease.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">13. Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms shall be governed by and construed in accordance with applicable laws, without regard to 
              conflict of law principles. Any disputes arising from these terms shall be resolved through appropriate 
              legal channels.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">14. Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about these Terms of Service, please contact us at:{" "}
              <a href={`mailto:${contactEmail}`} className="text-primary hover:underline">{contactEmail}</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
