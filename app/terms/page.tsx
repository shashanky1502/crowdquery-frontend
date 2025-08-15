import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#faf7f0] dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <Button asChild variant="outline" className="mb-4">
            <Link href="/auth/login">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Login
            </Link>
          </Button>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Terms of Service
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl">
              <span className="text-[#198038]">Crowd</span>
              <span className="text-black dark:text-white">Query</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none space-y-6">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                By accessing and using CrowdQuery, you accept and agree to be
                bound by the terms and provision of this agreement.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                2. Anonymous Usage & Content Policy
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                While CrowdQuery allows anonymous usernames to encourage open
                discussion, users are expected to maintain respectful and
                appropriate behavior.
              </p>
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mt-4">
                <h3 className="font-semibold text-red-800 dark:text-red-200 mb-2">
                  ⚠️ Important: Content Violation Policy
                </h3>
                <p className="text-red-700 dark:text-red-300">
                  <strong>
                    If you post inappropriate, NSFW (Not Safe For Work),
                    harmful, illegal, or violative content, CrowdQuery reserves
                    the right to reveal your identity, including but not limited
                    to your real name, email address, and other identifying
                    information to appropriate authorities, platform
                    administrators, or affected parties.
                  </strong>
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                3. Prohibited Content
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                Users may not post content that:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                <li>Contains explicit sexual content or NSFW material</li>
                <li>Promotes hate speech, discrimination, or harassment</li>
                <li>Contains illegal activities or promotes violence</li>
                <li>Violates intellectual property rights</li>
                <li>Contains spam, malware, or malicious links</li>
                <li>Impersonates others or provides false information</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                4. Community Guidelines
              </h2>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                <li>Be respectful and constructive in discussions</li>
                <li>Keep content relevant to the channel or poll topic</li>
                <li>Report inappropriate content using our reporting system</li>
                <li>Respect others' opinions and engage in civil discourse</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                5. Account Suspension & Termination
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                CrowdQuery reserves the right to suspend or terminate accounts
                that violate these terms. Severe violations may result in
                immediate account termination and disclosure of user
                information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                6. Limitation of Liability
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                CrowdQuery is provided "as is" without warranties. We are not
                liable for any damages arising from the use of our service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                7. Changes to Terms
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                We may update these terms at any time. Continued use of the
                service constitutes acceptance of new terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                8. Contact Information
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                For questions about these Terms of Service, contact us at:{" "}
                <strong>shashanky1502@gmail.com</strong>
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
