
'use client';

import { Menu, ShoppingCart, Sun, X, Youtube, Send, Instagram, Moon, Facebook, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { useTheme } from 'next-themes';

const quickLinks = [
    { href: "/products", label: "Products" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About Us" },
    { href: "/newsletter", label: "Newsletter" },
    { href: "/refund-policy", label: "Refund Policy" },
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-conditions", label: "Terms & Conditions" },
];

const resourcesLinks = [
    { href: "/support", label: "Support" },
];

export function ThemeToggleButton() {
    const { theme, setTheme } = useTheme();

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="text-slate-800 dark:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/50"
        >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
}


export function Header() {
    const pathname = usePathname();
    const isHomePage = pathname === '/';
    const [scrolled, setScrolled] = useState(false);
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    useEffect(() => {
      const handleScroll = () => {
        const isScrolled = window.scrollY > 0;
        if (isScrolled !== scrolled) {
          setScrolled(isScrolled);
        }
      };

      
      window.addEventListener('scroll', handleScroll);
      handleScroll(); 
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
      
    }, [scrolled]);

  return (
    <header className={cn(
        "fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 transition-colors duration-300",
        (isHomePage && !scrolled) ? "bg-transparent" : "bg-white/70 backdrop-blur-sm border-b dark:bg-slate-900/70 dark:border-slate-800"
    )}>
      <div className="flex items-center gap-2">
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-slate-800 dark:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                    <Menu />
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-sm bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 p-0 flex flex-col">
                <SheetHeader className="p-6 pb-4 space-y-1 text-left">
                    <SheetTitle className="text-2xl font-bold font-headline" style={{fontFamily: "'Poppins', sans-serif"}}>Roy Tech Hub</SheetTitle>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Build Smarter. Buy Smarter.</p>
                     <SheetClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                        <X className="h-5 w-5" />
                        <span className="sr-only">Close</span>
                    </SheetClose>
                </SheetHeader>
                <Separator className="bg-slate-200 dark:bg-slate-800"/>
                <div className="flex-grow overflow-y-auto py-4">
                    <div className="px-6 mb-4">
                        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">Quick Links</h3>
                        <nav className="flex flex-col gap-2">
                            {quickLinks.map(link => (
                                <Link key={link.href} href={link.href} onClick={() => setIsSheetOpen(false)} className="py-2 text-base text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{link.label}</Link>
                            ))}
                        </nav>
                    </div>
                    <Separator className="bg-slate-200 dark:bg-slate-800"/>
                    <div className="px-6 py-4">
                        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">Resources</h3>
                        <nav className="flex flex-col gap-2">
                            {resourcesLinks.map(link => (
                                <Link key={link.href} href={link.href} onClick={() => setIsSheetOpen(false)} className="py-2 text-base text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{link.label}</Link>
                            ))}
                            <a href="mailto:devshozon999@gmail.com" className="py-2 text-base text-blue-600 dark:text-blue-400 hover:underline">devshozon999@gmail.com</a>
                        </nav>
                    </div>
                </div>
                <Separator className="bg-slate-200 dark:bg-slate-800"/>
                <div className="p-6">
                    <div className="flex justify-center gap-6 mb-4">
                        <Link href="https://www.facebook.com/shozon.roy2" target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"><Facebook className="w-6 h-6"/></Link>
                        <Link href="https://www.instagram.com/shozon_roy" target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"><Instagram className="w-6 h-6"/></Link>
                        <Link href="https://github.com/shozon-roy" target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"><Github className="w-6 h-6"/></Link>
                        <Link href="https://t.me/shozonroy2" target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"><Send className="w-6 h-6"/></Link>
                    </div>
                    <p className="text-center text-xs text-slate-500 dark:text-slate-400">Copyright © 2025 Roy Tech Hub. All Rights Reserved.</p>
                </div>
            </SheetContent>
        </Sheet>
        <Link href="/" className="text-xl font-bold font-headline text-slate-800 dark:text-slate-200" style={{fontFamily: "'Poppins', sans-serif"}}>
          Roy Tech Hub
        </Link>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggleButton />
        <Button variant="ghost" size="icon" asChild className="text-slate-800 dark:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
          <Link href="/cart">
            <ShoppingCart />
          </Link>
        </Button>
      </div>
    </header>
  );
}
