
'use client';

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, BookOpen, ShoppingBag, Megaphone, ShieldCheck, Zap, KeyRound, Package, DollarSign, Users, Bot, Wand2, Youtube, Instagram, Send, Github, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect, useRef } from "react";

const whyChooseUsItems = [
  {
    icon: Zap,
    title: "Superfast Digital Delivery",
    description: "Get instant access to all digital products via email and dashboard — no waiting, no delays.",
  },
  {
    icon: ShieldCheck,
    title: "100% Safe & Verified Products",
    description: "We deliver only safe, scanned, and verified products — completely free from viruses or malware.",
  },
  {
    icon: KeyRound,
    title: "Original Licenses Only",
    description: "Every product comes with an original and valid license key — no GPL, no cracks, ever.",
  },
  {
    icon: Package,
    title: "Ready-to-Use Installation",
    description: "No setup hassles — all products are delivered in ready-to-use format for your convenience.",
  },
  {
    icon: DollarSign,
    title: "Best Prices Guaranteed",
    description: "Get high-quality digital products at the most affordable rates — with zero hidden fees.",
  },
  {
    icon: Users,
    title: "Trusted by Thousands",
    description: "Join our community of successful developers and digital creators.",
  },
];

const aiTools = [
    {
        icon: Bot,
        title: "AI Chat Agent",
        description: "Chat with our advanced AI, just like Gemini or ChatGPT."
    },
    {
        icon: Users,
        title: "Community Chatbot",
        description: "Join the community chat and interact with our helpful AI assistant."
    },
    {
        icon: Wand2,
        title: "Prompt Generator",
        description: "Turn your ideas into detailed prompts for any AI model."
    }
];

const communityStats = [
  {
    icon: Youtube,
    count: 50000,
    label: "YouTube Subscribers",
  },
  {
    icon: Instagram,
    count: 22000,
    label: "Instagram Followers",
  },
  {
    icon: Send,
    count: 7700,
    label: "Telegram Members",
  },
  {
    icon: Github,
    count: 223,
    label: "GitHub Followers",
  },
];

const blogPosts = [
  {
    date: "July 29, 2025",
    title: "How to Build Your First Mobile App with No-Code Tools",
    description: "The dream of building an app is now accessible to everyone, thanks to the rise of no-code development platforms. These tools allow you to create power...",
    image: "https://placehold.co/800x400.png",
    dataAiHint: "no-code mobile app"
  },
  {
    date: "July 22, 2025",
    title: "The Ultimate Guide to AI for Content Creators",
    description: "Discover how AI can revolutionize your content creation workflow, from generating ideas to optimizing for SEO. Boost your productivity and creativity.",
    image: "https://placehold.co/800x400.png",
    dataAiHint: "ai content creation"
  },
];

const Counter = ({ to }: { to: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const end = to;
          if (start === end) return;

          const duration = 2000;
          let step = Math.max(1, Math.floor(end / (duration / 20)));

          const timer = setInterval(() => {
            start += step;
            if (start > end) {
              start = end;
            }
            setCount(start);
            if (start === end) {
              clearInterval(timer);
            }
          }, 20);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [to]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};


export default function Home() {
  return (
    <>
      <div className="relative bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 flex flex-col items-center justify-center text-center overflow-hidden px-4 pt-20 pb-16 md:pb-24">
        {/* Decorative background circles */}
        <div className="absolute top-[-10rem] left-[-15rem] w-80 h-80 bg-blue-100/50 dark:bg-blue-900/50 rounded-full" />
        <div className="absolute top-[5rem] right-[5rem] w-20 h-20 bg-blue-100/50 dark:bg-blue-900/50 rounded-full" />
        <div className="absolute bottom-[20rem] right-[-10rem] w-72 h-72 bg-blue-100/50 dark:bg-blue-900/50 rounded-full" />
        <div className="absolute bottom-[5rem] left-[2rem] w-40 h-40 bg-blue-100/50 dark:bg-blue-900/50 rounded-full" />

        <main className="z-10 flex flex-col items-center">
          <Badge
            variant="outline"
            className="mb-6 border-blue-200 bg-blue-100/70 py-2 px-4 rounded-full text-sm text-slate-600 dark:border-blue-800 dark:bg-blue-900/70 dark:text-slate-300 font-medium"
          >
            <Megaphone className="w-4 h-4 mr-2" />
            Welcome To Roy Tech Hub
          </Badge>
          
          <h1 className="text-5xl md:text-6xl font-bold font-headline mb-4">
            Build Smarter.
          </h1>
          <h1 className="text-5xl md:text-6xl font-bold font-headline text-blue-600 dark:text-blue-400 mb-6">
            Buy Smarter.
          </h1>

          <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-md mx-auto text-base md:text-lg">
            Premium digital tools, resources, and assets for modern creators and developers.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 w-full max-w-xs mx-auto">
            <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white dark:text-white font-semibold rounded-full py-6 text-base shadow-lg shadow-blue-500/20 dark:shadow-blue-500/30">
              <ShoppingBag className="w-5 h-5 mr-2" />
              Explore Products
            </Button>
            <Button size="lg" variant="outline" className="w-full bg-white/80 backdrop-blur-sm border-slate-200 hover:bg-white text-slate-600 dark:bg-slate-800/80 dark:border-slate-700 dark:hover:bg-slate-800 dark:text-slate-300 font-semibold rounded-full py-6 text-base shadow-lg shadow-slate-500/10 dark:shadow-slate-800/20">
              <BookOpen className="w-5 h-5 mr-2" />
              Read the Blog
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-medium bg-slate-100/80 backdrop-blur-sm py-2 px-4 rounded-full dark:bg-slate-800/80">
              <CheckCircle className="w-4 h-4 text-blue-500 dark:text-blue-400"/>
              Lifetime Access
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-medium bg-slate-100/80 backdrop-blur-sm py-2 px-4 rounded-full dark:bg-slate-800/80">
              <Zap className="w-4 h-4 text-blue-500 dark:text-blue-400"/>
              Instant Delivery
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-medium bg-slate-100/80 backdrop-blur-sm py-2 px-4 rounded-full dark:bg-slate-800/80">
              <ShieldCheck className="w-4 h-4 text-blue-500 dark:text-blue-400"/>
              Secure Checkout
            </div>
          </div>
        </main>
      </div>

      <section className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-4 py-16 md:py-24">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-headline">Curated Digital Assets</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">High-quality tools and resources to accelerate your projects.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="rounded-3xl shadow-2xl overflow-hidden bg-white/80 backdrop-blur-sm border-none dark:bg-slate-800/80 dark:border-slate-700">
              <CardContent className="p-0">
                <div className="relative">
                  <Image 
                    src="https://placehold.co/800x600.png" 
                    alt="Android App Source Code Mega Bundle"
                    data-ai-hint="android app bundle"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-purple-200/80 text-purple-800 border-purple-300 py-1 px-3 rounded-full dark:bg-purple-900/80 dark:text-purple-200 dark:border-purple-700">Pack</Badge>
                </div>
                <div className="p-6 md:p-8 text-left">
                  <h3 className="text-2xl font-bold font-headline mb-2">Android App Source Code Mega Bundle</h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-6">180+ Android app source codes with full documentation. Jumpstart your app development today!</p>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <p className="text-4xl font-bold text-slate-900 dark:text-slate-100">৳199</p>
                    <div className="flex gap-4 w-full sm:w-auto">
                      <Button variant="outline" className="w-full sm:w-auto bg-slate-200/70 border-slate-300 hover:bg-slate-200 text-slate-700 rounded-full px-8 py-3 text-base dark:bg-slate-700/70 dark:border-slate-600 dark:hover:bg-slate-700 dark:text-slate-200">Buy Now</Button>
                      <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white dark:text-white rounded-full px-8 py-3 text-base">Add to Cart</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-3xl shadow-2xl overflow-hidden bg-white/80 backdrop-blur-sm border-none dark:bg-slate-800/80 dark:border-slate-700">
              <CardContent className="p-0">
                <div className="relative">
                  <Image 
                    src="https://placehold.co/800x600.png" 
                    alt="Source Code Bundle"
                    data-ai-hint="source code bundle"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-purple-200/80 text-purple-800 border-purple-300 py-1 px-3 rounded-full dark:bg-purple-900/80 dark:text-purple-200 dark:border-purple-700">Pack</Badge>
                </div>
                <div className="p-6 md:p-8 text-left">
                  <h3 className="text-2xl font-bold font-headline mb-2">150+ App Source Code</h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-6">Get access to 150+ Android App Source Code, and Reskin it to start your online business.</p>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <p className="text-4xl font-bold text-slate-900 dark:text-slate-100">৳499</p>
                    <div className="flex gap-4 w-full sm:w-auto">
                      <Button variant="outline" className="w-full sm:w-auto bg-slate-200/70 border-slate-300 hover:bg-slate-200 text-slate-700 rounded-full px-8 py-3 text-base dark:bg-slate-700/70 dark:border-slate-600 dark:hover:bg-slate-700 dark:text-slate-200">Buy Now</Button>
                      <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white dark:text-white rounded-full px-8 py-3 text-base">Add to Cart</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
             <Card className="rounded-3xl shadow-2xl overflow-hidden bg-white/80 backdrop-blur-sm border-none dark:bg-slate-800/80 dark:border-slate-700">
              <CardContent className="p-0">
                <div className="relative">
                  <Image 
                    src="https://placehold.co/800x600.png" 
                    alt="Source Code Bundle"
                    data-ai-hint="source code bundle"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-purple-200/80 text-purple-800 border-purple-300 py-1 px-3 rounded-full dark:bg-purple-900/80 dark:text-purple-200 dark:border-purple-700">Pack</Badge>
                </div>
                <div className="p-6 md:p-8 text-left">
                  <h3 className="text-2xl font-bold font-headline mb-2">150+ App Source Code</h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-6">Get access to 150+ Android App Source Code, and Reskin it to start your online business.</p>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <p className="text-4xl font-bold text-slate-900 dark:text-slate-100">৳499</p>
                    <div className="flex gap-4 w-full sm:w-auto">
                      <Button variant="outline" className="w-full sm:w-auto bg-slate-200/70 border-slate-300 hover:bg-slate-200 text-slate-700 rounded-full px-8 py-3 text-base dark:bg-slate-700/70 dark:border-slate-600 dark:hover:bg-slate-700 dark:text-slate-200">Buy Now</Button>
                      <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white dark:text-white rounded-full px-8 py-3 text-base">Add to Cart</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-black text-slate-800 dark:text-slate-200 px-4 py-16 md:py-24">
        <div className="container mx-auto">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold font-headline">Why Choose Our Products</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">Experience premium digital products with unmatched quality and support.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {whyChooseUsItems.map((item, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold font-headline mb-2">{item.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-headline">Explore Roy Tech Hub AI</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl mx-auto">
              Powerful tools designed to enhance your creative and development workflow, just like Gemini.
            </p>
          </div>
          
          <div className="space-y-8">
            {aiTools.map((tool, index) => (
                <Card key={index} className="rounded-2xl shadow-lg overflow-hidden bg-white/80 backdrop-blur-sm border-slate-200 hover:shadow-xl transition-shadow duration-300 dark:bg-slate-800/80 dark:border-slate-700 dark:hover:shadow-slate-700/50">
                    <CardContent className="p-8 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                        <div className="flex-shrink-0">
                            <div className="w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                                <tool.icon className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold font-headline mb-2">{tool.title}</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-base">{tool.description}</p>
                        </div>
                    </CardContent>
                </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-100/70 dark:bg-black/70 text-slate-800 dark:text-slate-200 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-headline">Trusted & Secure Payments</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg max-w-xl mx-auto">
              We partner with Razorpay to offer secure and reliable payment processing. Your transactions are safe with us.
            </p>
          </div>
          
          <Card className="rounded-3xl shadow-2xl overflow-hidden bg-white/80 backdrop-blur-sm border-none dark:bg-slate-800/80 dark:border-slate-700 mb-8">
            <CardContent className="p-8 text-center">
              <p className="text-slate-500 dark:text-slate-400 mb-2">Payment processing partner</p>
              <Image 
                src="https://placehold.co/300x80.png"
                data-ai-hint="razorpay logo" 
                alt="Razorpay" 
                width={200} 
                height={53} 
                className="mx-auto mb-6"
              />
              <hr className="mb-6 dark:border-slate-700"/>
              <p className="text-slate-600 dark:text-slate-300 font-medium mb-6">Card, Wallets, UPI & Netbanking</p>
              <div className="flex flex-wrap justify-center items-center gap-6">
                <Image src="https://placehold.co/80x40.png" data-ai-hint="visa logo" alt="Visa" width={60} height={20} />
                <Image src="https://placehold.co/80x40.png" data-ai-hint="upi logo" alt="UPI" width={60} height={20} />
                <Image src="https://placehold.co/80x40.png" data-ai-hint="rupay logo" alt="RuPay" width={70} height={20} />
                <Image src="https://placehold.co/80x40.png" data-ai-hint="maestro logo" alt="Maestro" width={60} height={35} />
                <Image src="https://placehold.co/80x40.png" data-ai-hint="diners club" alt="Diners Club" width={70} height={20} />
                <Image src="https://placehold.co/80x40.png" data-ai-hint="mastercard logo" alt="MasterCard" width={60} height={35} />
                <Image src="https://placehold.co/80x40.png" data-ai-hint="american express" alt="American Express" width={60} height={35} />
              </div>
            </CardContent>
          </Card>
          
          <div className="flex justify-center items-center gap-6">
             <Card className="rounded-2xl shadow-lg bg-white/90 backdrop-blur-sm border-none dark:bg-slate-800/90 dark:border-slate-700">
                <CardContent className="p-4">
                    <Image src="https://placehold.co/120x60.png" data-ai-hint="paytm logo" alt="Paytm" width={100} height={35} />
                </CardContent>
            </Card>
             <Card className="rounded-2xl shadow-lg bg-white/90 backdrop-blur-sm border-none dark:bg-slate-800/90 dark:border-slate-700">
                <CardContent className="p-4">
                    <Image src="https://placehold.co/120x60.png" data-ai-hint="google pay" alt="G Pay" width={100} height={35} />
                </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-headline">Join Our Thriving Community</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">
              Connect with fellow creators, developers, and entrepreneurs across our social platforms.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {communityStats.map((stat, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border-slate-200 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 dark:bg-slate-800/80 dark:border-slate-700 dark:hover:shadow-slate-700/50">
                <CardContent className="p-8 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                      <stat.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                  <p className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                    <Counter to={stat.count} />
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-black px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl">
          <Card className="rounded-3xl shadow-2xl overflow-hidden bg-slate-50/80 backdrop-blur-sm border-none dark:bg-slate-900/80 dark:border-slate-800">
            <CardContent className="p-8 md:p-12 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              <div className="flex-shrink-0 lg:w-1/3">
                <Image
                  src="https://placehold.co/600x600.png"
                  alt="About Roy Tech Hub"
                  data-ai-hint="glowing lightbulb"
                  width={600}
                  height={600}
                  className="rounded-2xl shadow-lg"
                />
              </div>
              <div className="text-center lg:text-left">
                <h2 className="text-4xl font-bold font-headline mb-4 text-slate-800 dark:text-slate-200">About Roy Tech Hub</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  Roy Tech Hub is your premier destination for high-quality digital products designed to empower and educate. We believe in the transformative power of knowledge and strive to make learning accessible to everyone, everywhere.
                </p>
                <p className="text-slate-600 dark:text-slate-400 mb-8">
                  Our curated collection of e-books, courses, and toolkits are crafted by industry experts to provide you with practical skills and valuable insights. Join our community and start your journey towards digital mastery today.
                </p>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white dark:text-white font-semibold rounded-full py-6 px-8 text-base shadow-lg shadow-blue-500/20 dark:shadow-blue-500/30">
                  Learn More About Us
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-headline">Insights & Tutorials</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl mx-auto">
              Stay ahead with the latest in AI, development, and digital entrepreneurship.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post, index) => (
              <Card key={index} className="rounded-2xl shadow-lg overflow-hidden bg-white/80 backdrop-blur-sm border-slate-200 hover:shadow-xl transition-shadow duration-300 dark:bg-slate-800/80 dark:border-slate-700 dark:hover:shadow-slate-700/50">
                <CardContent className="p-0">
                  <Image
                    src={post.image}
                    alt={post.title}
                    data-ai-hint={post.dataAiHint}
                    width={800}
                    height={400}
                    className="w-full h-auto object-cover aspect-video"
                  />
                  <div className="p-6">
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{post.date}</p>
                    <h3 className="text-xl font-bold font-headline mb-3">{post.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-4">{post.description}</p>
                    <Link href="#" className="font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-500 flex items-center gap-2">
                      Read More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="bg-white/80 backdrop-blur-sm border-slate-200 hover:bg-white text-slate-600 font-semibold rounded-full py-6 px-8 text-base shadow-lg shadow-slate-500/10 dark:bg-slate-800/80 dark:border-slate-700 dark:hover:bg-slate-800 dark:text-slate-300">
              Load More Blog
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
