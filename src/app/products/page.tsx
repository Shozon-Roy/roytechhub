
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const products = [
  {
    tag: 'UI-Kit',
    image: 'https://placehold.co/800x400.png',
    dataAiHint: 'application ui',
    title: '180+ 150+ Applications, Android App Pack',
    description: 'Get access to 180+ Android App Source Code, and Reskin it to start your online business.',
    price: '৳792',
  },
  {
    tag: 'E-book',
    image: 'https://placehold.co/800x400.png',
    dataAiHint: 'prompt engineering',
    title: 'ChatGPT 100 Prompts eBook',
    description: 'A book of 100+ prompts for content creators, copywriters, and marketers.',
    price: '৳23',
  },
  {
    tag: 'E-book',
    image: 'https://placehold.co/800x400.png',
    dataAiHint: 'mobile app ideas',
    title: '50 Profitable App Ideas - Your Ultimate Guide to Mobile App Success',
    description: 'Discover 50 profitable app ideas that you can start building today. Your ultimate guide to mobile app success.',
    price: '৳4',
  },
  {
    tag: 'UI-Kit',
    image: 'https://placehold.co/800x400.png',
    dataAiHint: 'application bundle',
    title: 'Top 150+ Android, IOS, and Web App...',
    description: 'Top 150+ Android, iOS, and Web App Source Code with Reskin Service.',
    price: '৳149',
  },
  {
    tag: 'Pro',
    image: 'https://placehold.co/800x400.png',
    dataAiHint: 'source code',
    title: 'Top 2000+ App Source Codes',
    description: '2000+ Android, iOS, and Web App Source Codes with Reskin, Documentation & Admin Panel.',
    price: '৳1929',
  },
  {
    tag: 'E-book',
    image: 'https://placehold.co/800x400.png',
    dataAiHint: 'prompt engineering',
    title: 'Mastering AI Prompts: ChatGPT Prompt',
    description: 'A book of 100+ prompts for content creators, copywriters, and marketers.',
    price: '৳23',
  },
  {
    tag: 'Pro',
    image: 'https://placehold.co/800x400.png',
    dataAiHint: 'developer tool',
    title: 'YET DevTool V1.0 | YET Development Tool...',
    description: 'YET DevTool is a powerful tool for developers to build, test, and debug their applications.',
    price: '৳42',
  },
];

export default function ProductsPage() {
  return (
    <div className="bg-background text-foreground pb-16 md:pb-24">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold font-headline" style={{fontFamily: "'Poppins', sans-serif"}}>Digital Marketplace</h1>
          <p className="text-muted-foreground mt-2">
            Discover our collection of amazing digital products, from app source
            code to development tools.
          </p>
        </header>

        <Card className="p-4 mb-8 bg-card/80 backdrop-blur-sm rounded-xl shadow-lg border-none">
          <CardContent className="p-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <Input placeholder="Search our digital products..." className="md:col-span-3 bg-background" />
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="ui-kit">UI-Kit</SelectItem>
                  <SelectItem value="e-book">E-book</SelectItem>
                  <SelectItem value="pro">Pro</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Platform" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="android">Android</SelectItem>
                  <SelectItem value="ios">iOS</SelectItem>
                  <SelectItem value="web">Web</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="latest">Latest</SelectItem>
                  <SelectItem value="popular">Popular</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
        
        <div className="flex flex-wrap gap-2 mb-8">
            <Button>All</Button>
            <Button variant="outline">Apps</Button>
            <Button variant="outline">UI Kits</Button>
            <Button variant="outline">Scripts</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card key={index} className="overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-card">
              <CardContent className="p-0">
                <div className="relative">
                  <Badge className="absolute top-2 left-2 bg-primary/80 text-primary-foreground backdrop-blur-sm">{product.tag}</Badge>
                  <Image
                    src={product.image}
                    alt={product.title}
                    width={800}
                    height={400}
                    className="w-full h-auto object-cover aspect-video"
                    data-ai-hint={product.dataAiHint}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-2 font-headline h-12" style={{fontFamily: "'Poppins', sans-serif"}}>{product.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 h-16">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <p className="font-bold text-xl">{product.price}</p>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm">Live Preview</Button>
                        <Button size="sm">Add to Cart</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

    
