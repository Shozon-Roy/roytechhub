
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { Mail, Briefcase, Code, PenTool, Tv, Smartphone, Rss } from "lucide-react";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "Bootstrap",
  "jQuery",
  "Tailwind CSS",
  "PHP",
  "Python",
  "React",
  "Next.js",
  "Figma",
  "Framer",
  "Sketchware",
];

export default function AboutPage() {
  return (
    <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 min-h-screen">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold font-headline mb-4">
            About Me
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            A passionate Frontend Developer, UI/UX Designer, and Tech Blogger.
          </p>
        </header>

        <Card className="rounded-3xl shadow-2xl overflow-hidden bg-white/80 backdrop-blur-sm border-none dark:bg-slate-800/80 dark:border-slate-700 mb-12">
            <CardContent className="p-8 md:p-12 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              <div className="flex-shrink-0 lg:w-1/3">
                <Image
                  src="https://i.postimg.cc/L85HPsYz/shozonroyimage.png"
                  alt="Shozon Roy"
                  width={600}
                  height={600}
                  className="rounded-full shadow-lg w-48 h-48 md:w-64 md:h-64 object-cover mx-auto"
                />
              </div>
              <div className="text-center lg:text-left">
                <h2 className="text-4xl font-bold font-headline mb-2 text-slate-800 dark:text-slate-200">Shozon Roy</h2>
                <p className="text-blue-600 dark:text-blue-400 font-semibold mb-4">Frontend Developer, UI/UX Designer & Tech Blogger</p>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  I'm Shozon Roy, a Frontend Developer, UI/UX Designer, and Tech Blogger from Dinajpur, Bangladesh. I have a deep passion for creating beautiful and functional user interfaces, specializing in frontend development and UI/UX design.
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  My goal is to craft modern, user-friendly, and interactive web experiences and share my knowledge with the tech community.
                </p>
                 <div className="mt-6 flex justify-center lg:justify-start">
                   <Button asChild>
                    <a href="mailto:devshozon999@gmail.com">
                      <Mail className="mr-2 h-4 w-4" /> Get in Touch
                    </a>
                  </Button>
                 </div>
              </div>
            </CardContent>
          </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
           <Card className="rounded-2xl shadow-lg bg-white/80 backdrop-blur-sm border-slate-200 dark:bg-slate-800/80 dark:border-slate-700">
                <CardHeader className="flex flex-row items-center gap-4 pb-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                        <Briefcase className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <CardTitle className="text-2xl font-headline">Experience</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-5xl font-bold text-blue-600 dark:text-blue-400">500+</p>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Web Projects Built</p>
                </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-lg bg-white/80 backdrop-blur-sm border-slate-200 dark:bg-slate-800/80 dark:border-slate-700">
                <CardHeader className="flex flex-row items-center gap-4 pb-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                        <Smartphone className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <CardTitle className="text-2xl font-headline">Mobile Apps</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-5xl font-bold text-blue-600 dark:text-blue-400">15+</p>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Android Apps Created</p>
                </CardContent>
            </Card>
             <Card className="rounded-2xl shadow-lg bg-white/80 backdrop-blur-sm border-slate-200 dark:bg-slate-800/80 dark:border-slate-700">
                <CardHeader className="flex flex-row items-center gap-4 pb-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                        <Rss className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <CardTitle className="text-2xl font-headline">Blog</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-5xl font-bold text-blue-600 dark:text-blue-400">40+</p>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Articles Published</p>
                </CardContent>
            </Card>
        </div>

        <Card className="rounded-2xl shadow-lg bg-white/80 backdrop-blur-sm border-slate-200 dark:bg-slate-800/80 dark:border-slate-700">
            <CardHeader>
                <CardTitle className="text-3xl font-bold font-headline text-center">My Skills</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap justify-center gap-3">
                {skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-base py-2 px-4 rounded-lg bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                        {skill}
                    </Badge>
                ))}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
