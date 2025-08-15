import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Eye, Database, UserCheck } from "lucide-react";
import Link from "next/link";

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl text-[#198038] flex items-center gap-2">
              <Shield className="h-6 w-6" />
              Your Privacy Matters
            </CardTitle>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none space-y-6">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Database className="h-5 w-5 text-[#198038]" />
                1. Information We Collect
              </h2>
              <div className="space-y-3">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">
                    Account Information:
                  </h3>
                  <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                    <li>Google account email and basic profile information</li>
                    <li>Anonymous username you create</li>
                    <li>Profile picture (if provided)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">
                    Content Data:
                  </h3>
                  <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                    <li>Questions, comments, and poll responses you submit</li>
                    <li>Images uploaded with questions</li>
                    <li>Reactions and votes on content</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Eye className="h-5 w-5 text-[#198038]" />
                2. How We Use Your Information
              </h2>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                <li>Provide and maintain CrowdQuery services</li>
                <li>
                  Enable anonymous interactions while maintaining accountability
                </li>
                <li>Moderate content and enforce community guidelines</li>
                <li>Improve platform functionality and user experience</li>
                <li>Send important service-related communications</li>
              </ul>
            </section>

            <section className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <h2 className="text-xl font-semibold text-yellow-800 dark:text-yellow-200 flex items-center gap-2 mb-3">
                <UserCheck className="h-5 w-5" />
                3. Identity Disclosure Policy
              </h2>
              <p className="text-yellow-700 dark:text-yellow-300 mb-3">
                While we protect your anonymity during normal platform use, we
                reserve the right to disclose your identity when:
              </p>
              <ul className="list-disc list-inside text-yellow-700 dark:text-yellow-300 space-y-1">
                <li>
                  <strong>Content violations:</strong> Posting NSFW, illegal, or
                  harmful content
                </li>
                <li>
                  <strong>Legal requirements:</strong> Compliance with law
                  enforcement requests
                </li>
                <li>
                  <strong>Platform safety:</strong> Protecting other users from
                  harassment or threats
                </li>
                <li>
                  <strong>Terms violations:</strong> Severe breaches of our
                  Terms of Service
                </li>
              </ul>
              <p className="text-yellow-700 dark:text-yellow-300 mt-3">
                <strong>Disclosed information may include:</strong> Real name,
                email address, IP address, and content history.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                4. Data Sharing & Third Parties
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                We do not sell your personal information. We may share data only
                in these circumstances:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                <li>With your explicit consent</li>
                <li>For legal compliance or safety reasons</li>
                <li>With service providers who help operate our platform</li>
                <li>In case of business transfer or merger</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                5. Data Security
              </h2>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                <li>End-to-end encryption for sensitive data</li>
                <li>Secure servers with regular security audits</li>
                <li>Limited access to personal information by staff</li>
                <li>Regular backups and disaster recovery procedures</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                6. Your Rights
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                You have the right to:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                <li>Access your personal data</li>
                <li>Request data correction or deletion</li>
                <li>Export your content and data</li>
                <li>Opt out of non-essential communications</li>
                <li>Delete your account at any time</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                7. Cookies & Tracking
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                We use essential cookies for authentication and preferences. We
                do not use tracking cookies for advertising purposes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                8. Contact & Data Requests
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                For privacy questions, data requests, or to exercise your
                rights, contact us at:
              </p>
              <div className="bg-[#198038]/10 rounded-lg p-4 mt-2">
                <p className="font-medium text-[#198038]">
                  📧 Email: shashanky1502@gmail.com
                </p>
              </div>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
