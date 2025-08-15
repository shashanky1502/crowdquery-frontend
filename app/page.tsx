"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  MessageSquare,
  Users,
  BarChart3,
  Heart,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { motion } from "motion/react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-[#faf7f0] dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-950 dark:to-gray-900"></div>

        {/* Decorative elements */}
        <div className="hidden md:block absolute top-20 left-10 w-72 h-72 bg-[#198038] dark:bg-[#198038]/60 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="hidden md:block absolute top-40 right-10 w-72 h-72 bg-[#198038] dark:bg-[#198038]/40 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000"></div>

        <div className="relative container mx-auto px-4 py-24 lg:py-32 text-center">
          <div className="max-w-4xl mx-auto">
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="text-gray-900 dark:text-white">Ask,Share,</span>
              <span className="text-transparent bg-clip-text overflow-visible bg-gradient-to-r from-[#198038] to-[#2d8f47] block md:inline">
                Connect
              </span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              Join communities, ask questions, share knowledge, and engage with
              polls in a platform designed for meaningful conversations.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
              <Button
                asChild
                size="lg"
                className="text-lg px-8 py-4 h-14 text-white bg-[#198038] hover:bg-[#156b30] dark:bg-[#198038] dark:hover:bg-[#156b30] rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <Link href="/auth/login">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-lg px-8 py-4 h-14 border-2 border-[#198038] text-[#198038] dark:border-[#198038] dark:text-[#198038] rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50"
              >
                <Link href="#features">Learn More</Link>
              </Button>
            </motion.div>
          </div>
        </div>
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 20, rotateX: 25, rotateY: -15 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
          style={{ perspective: "1000px" }}
        >
          <div className="relative bg-gray-100 dark:bg-gray-800 rounded-2xl p-4 shadow-2xl transform-gpu">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg">
              <img
                src="/image2.png"
                alt="CrowdQuery Desktop Interface"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-[#faf7f0] dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Everything you need to connect
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Powerful features to help you build and engage with communities
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: MessageSquare,
                title: "Questions & Answers",
                description:
                  "Ask questions with images, get detailed answers, and engage in meaningful discussions with nested comments.",
              },
              {
                icon: Users,
                title: "Create Channels",
                description:
                  "Create or join channels with unique codes. Build focused communities around specific topics.",
              },
              {
                icon: BarChart3,
                title: "Interactive Polls",
                description:
                  "Create time-limited polls with multiple options. Gather opinions and make decisions together.",
              },
              {
                icon: Heart,
                title: "Reactions & Engagement",
                description:
                  "Express yourself with emoji reactions on questions, comments, and polls. See who reacted and when.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-800 group text-center">
                  <div className="absolute top-0 left-0 w-full h-1 bg-[#198038]"></div>
                  <CardHeader className="pt-8">
                    <div className="h-12 w-12 bg-[#198038]/10 dark:bg-[#198038]/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <feature.icon className="h-6 w-6 text-[#198038] dark:text-[#198038]" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-4xl lg:text-5xl font-bold text-center mb-20 text-gray-900 dark:text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Why choose Crowdquery?
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="space-y-8">
                  {[
                    {
                      title: "Anonymous by Design",
                      description:
                        "Use anonymous usernames to encourage honest discussions without personal judgment.",
                    },
                    {
                      title: "Rich Media Support",
                      description:
                        "Share questions with multiple images and get visual context for better answers.",
                    },
                    {
                      title: "Real-time Engagement",
                      description:
                        "See reactions, comments, and poll results update in real-time as the community engages.",
                    },
                  ].map((benefit, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-4"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-[#198038]/10 dark:bg-[#198038]/20 rounded-lg flex items-center justify-center">
                        <CheckCircle className="h-5 w-5 text-[#198038] dark:text-[#198038]" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                          {benefit.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="relative"
                initial={{ opacity: 1, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="bg-gradient-to-br from-[#198038] to-[#2d8f47] dark:from-[#198038] dark:to-[#156b30] rounded-2xl p-8 text-white shadow-2xl">
                  <h3 className="text-2xl font-bold mb-4">
                    Ready to get started?
                  </h3>
                  <p className="text-green-100 dark:text-green-100 mb-8 leading-relaxed">
                    Join thousands of users already connecting and sharing
                    knowledge on CrowdQuery.
                  </p>
                  <Button
                    asChild
                    className="w-full bg-white hover:bg-gray-50 dark:bg-white dark:hover:bg-gray-100 text-[#198038] dark:text-[#198038] rounded-xl h-12 font-semibold"
                  >
                    <Link href="/auth/login">
                      Sign up with Google{" "}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#198038]/20 dark:bg-[#198038]/30 rounded-full"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#198038]/20 dark:bg-[#198038]/30 rounded-full"></div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
