import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Disclaimer - AI Prompt Hub",
  description: "Disclaimer for AI Prompt Hub. Read our disclaimers regarding content, liability, and external links.",
}

export default function DisclaimerPage() {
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

        <h1 className="text-3xl font-bold mb-2">Disclaimer</h1>
        <p className="text-muted-foreground mb-8">Last updated: {lastUpdated}</p>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-3">General Disclaimer</h2>
            <p className="text-muted-foreground leading-relaxed">
              The information provided on {websiteName} is for general informational and educational purposes only. 
              All content on this site, including prompts, guides, and user-generated content, is provided &quot;as is&quot; 
              without any warranties of any kind, either express or implied.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">No Professional Advice</h2>
            <p className="text-muted-foreground leading-relaxed">
              The content on this website does not constitute professional advice of any kind. The prompts and 
              information shared are meant to help users interact with AI tools more effectively, but should not 
              be relied upon as professional, legal, medical, financial, or any other type of advice. Always 
              consult with qualified professionals for specific advice related to your situation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">User-Generated Content</h2>
            <p className="text-muted-foreground leading-relaxed">
              {websiteName} allows users to submit and share prompts. We do not guarantee the accuracy, completeness, 
              or usefulness of any user-generated content. The views and opinions expressed in user-submitted prompts 
              are those of the individual users and do not necessarily reflect the views of {websiteName}. We are not 
              responsible for any content posted by users.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">AI Output Disclaimer</h2>
            <p className="text-muted-foreground leading-relaxed">
              The prompts shared on our platform are designed to be used with various AI tools and services. We make 
              no guarantees about the output or results you may receive when using these prompts with AI systems. 
              AI-generated content may contain errors, inaccuracies, or inappropriate material. Users are responsible 
              for reviewing and verifying any AI-generated output before use.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Third-Party AI Services</h2>
            <p className="text-muted-foreground leading-relaxed">
              {websiteName} is not affiliated with, endorsed by, or officially connected to any AI service providers 
              mentioned on our platform, including but not limited to OpenAI (ChatGPT), Google (Gemini), Anthropic 
              (Claude), Stability AI (Stable Diffusion), or Midjourney. All product names, logos, and brands are 
              property of their respective owners.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">External Links</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our website may contain links to external websites that are not operated by us. We have no control over 
              the content and practices of these sites and cannot accept responsibility for their respective privacy 
              policies or content. We encourage you to review the terms and privacy policies of any third-party sites 
              you visit.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Advertising Disclosure</h2>
            <p className="text-muted-foreground leading-relaxed">
              This website displays advertisements through Google AdSense and potentially other advertising networks. 
              These advertisements are provided by third parties and may be based on your browsing history and interests. 
              We are not responsible for the content of these advertisements or any products or services advertised. 
              The presence of advertisements does not constitute an endorsement of the advertised products or services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Affiliate Disclosure</h2>
            <p className="text-muted-foreground leading-relaxed">
              Some links on this website may be affiliate links. This means that if you click on the link and make a 
              purchase, we may receive a small commission at no additional cost to you. This helps support the operation 
              of our website. We only recommend products or services that we believe will add value to our users. Our 
              editorial content is not influenced by affiliate partnerships.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed">
              To the fullest extent permitted by applicable law, {websiteName} and its owners, operators, and 
              contributors shall not be liable for any direct, indirect, incidental, consequential, or punitive 
              damages arising out of your access to or use of this website, including but not limited to any errors 
              or omissions in content, loss of data, or any other damages.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Accuracy of Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              While we strive to provide accurate and up-to-date information, we make no representations or warranties 
              about the accuracy, reliability, completeness, or timeliness of any content on this website. The AI 
              landscape evolves rapidly, and information may become outdated. Users should verify information 
              independently before relying on it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Changes to This Disclaimer</h2>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to modify this disclaimer at any time. Changes will be effective immediately upon 
              posting to this page. Your continued use of the website after any changes constitutes acceptance of the 
              modified disclaimer.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about this Disclaimer, please contact us at:{" "}
              <a href={`mailto:${contactEmail}`} className="text-primary hover:underline">{contactEmail}</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
