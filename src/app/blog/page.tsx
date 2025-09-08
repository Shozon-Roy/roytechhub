
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const blogPosts = [
  {
    date: "August 5, 2025",
    title: "The Rise of AI: How Artificial Intelligence is Changing Our World",
    description: "From machine learning to neural networks, AI is transforming industries and our daily lives. Explore the latest trends and what they mean for the future.",
    image: "https://placehold.co/800x400.png",
    dataAiHint: "artificial intelligence world",
    href: "/blog/rise-of-ai"
  },
  {
    date: "August 1, 2025",
    title: "A Beginner's Guide to No-Code Development",
    description: "Want to build an app without writing any code? This guide will introduce you to the world of no-code platforms and help you launch your first project.",
    image: "https://placehold.co/800x400.png",
    dataAiHint: "no-code development",
    href: "/blog/no-code-guide"
  },
  {
    date: "July 28, 2025",
    title: "10 Essential Tools for Modern Web Developers",
    description: "Stay ahead of the curve with these must-have tools that will boost your productivity and streamline your development workflow.",
    image: "https://placehold.co/800x400.png",
    dataAiHint: "developer tools",
    href: "/blog/developer-tools"
  },
  {
    date: "July 25, 2025",
    title: "Cybersecurity in 2025: Protecting Your Digital Assets",
    description: "As technology evolves, so do cyber threats. Learn the best practices to secure your data and protect yourself from online risks.",
    image: "https://placehold.co/800x400.png",
    dataAiHint: "cybersecurity digital assets",
    href: "/blog/cybersecurity-2025"
  },
  {
    date: "July 20, 2025",
    title: "The Future of E-Commerce: Trends to Watch",
    description: "From personalized shopping experiences to drone deliveries, discover the exciting trends that are shaping the future of online retail.",
    image: "https://placehold.co/800x400.png",
    dataAiHint: "e-commerce trends",
    href: "/blog/ecommerce-future"
  },
   {
    date: "July 15, 2025",
    title: "How to Monetize Your App: A Comprehensive Guide",
    description: "You've built a great app, now it's time to make money. Explore various monetization strategies to turn your app into a successful business.",
    image: "https://placehold.co/800x400.png",
    dataAiHint: "app monetization guide",
    href: "/blog/app-monetization"
  }
];

export default function BlogPage() {
  return (
    <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 min-h-screen">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold font-headline mb-4">
            The Roy Tech Hub Blog
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Insights, tutorials, and stories on AI, development, and digital entrepreneurship.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card key={index} className="rounded-2xl shadow-lg overflow-hidden bg-white/80 backdrop-blur-sm border-slate-200 hover:shadow-xl transition-shadow duration-300 dark:bg-slate-800/80 dark:border-slate-700 dark:hover:shadow-slate-700/50">
                <CardContent className="p-0">
                  <Link href={post.href}>
                    <Image
                      src={post.image}
                      alt={post.title}
                      data-ai-hint={post.dataAiHint}
                      width={800}
                      height={400}
                      className="w-full h-auto object-cover aspect-video"
                    />
                  </Link>
                  <div className="p-6">
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{post.date}</p>
                    <h3 className="text-xl font-bold font-headline mb-3 h-20">
                      <Link href={post.href} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-4 h-24 overflow-hidden">{post.description}</p>
                    <Link href={post.href} className="font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-500 flex items-center gap-2">
                      Read More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>

        <div className="text-center mt-16">
            <Button size="lg" variant="outline" className="bg-white/80 backdrop-blur-sm border-slate-200 hover:bg-white text-slate-600 font-semibold rounded-full py-6 px-8 text-base shadow-lg shadow-slate-500/10 dark:bg-slate-800/80 dark:border-slate-700 dark:hover:bg-slate-800 dark:text-slate-300">
              Load More Posts
            </Button>
        </div>
      </div>
    </div>
  );
}
