
'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Bot, Users } from "lucide-react";

export default function SupportPage() {
  return (
    <div className="bg-background text-foreground pb-24">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline mb-2" style={{fontFamily: "'Poppins', sans-serif"}}>Support Center</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            We're here to help. Find answers to common questions or get in touch with our team.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl font-bold mb-4 font-headline" style={{fontFamily: "'Poppins', sans-serif"}}>Contact Support</h2>
          <div className="flex gap-4 mb-4">
            <Button className="flex-1 bg-primary/10 text-primary hover:bg-primary/20" variant="outline">
              <Bot className="mr-2" />
              Live Chat with AI
            </Button>
            <Button className="flex-1" variant="outline">
              <Users className="mr-2" />
              Community Chat
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            Have an issue with a purchase or access? Fill out the form below. Our team will respond within <strong>24-48 hours</strong>.
          </p>
          <form className="space-y-6">
            <div>
              <Label htmlFor="full-name">Full Name</Label>
              <Input id="full-name" placeholder="Your Name" className="bg-muted" />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="you@example.com" className="bg-muted" />
            </div>
            <div>
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" placeholder="e.g., Issue with my order" className="bg-muted" />
            </div>
            <div>
              <Label htmlFor="message">Your Message</Label>
              <Textarea id="message" placeholder="Please describe your issue..." className="bg-muted" />
            </div>
            <Button type="submit" className="w-full bg-primary text-primary-foreground rounded-full h-12 text-lg">Send Message</Button>
          </form>
          <p className="text-center text-sm text-muted-foreground mt-4">
            You can also email us directly at <a href="mailto:devshozon999@gmail.com" className="text-primary hover:underline">devshozon999@gmail.com</a>
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-center font-headline" style={{fontFamily: "'Poppins', sans-serif"}}>Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>How do I access my purchased digital products?</AccordionTrigger>
              <AccordionContent>
                You can access your purchased digital products by logging into your account and navigating to the 'My Products' section.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>What is your refund policy?</AccordionTrigger>
              <AccordionContent>
                We offer a 30-day money-back guarantee on all our products. If you are not satisfied, you can request a full refund within 30 days of purchase.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Can I share the products I buy?</AccordionTrigger>
              <AccordionContent>
                Our products are licensed for single-user use. Sharing of products is not permitted under our terms of service.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Do you offer custom development or consulting?</AccordionTrigger>
              <AccordionContent>
                Yes, we do. Please contact us through the form above with your requirements, and we will get back to you with a quote.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}
