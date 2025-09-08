
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TermsConditionsPage() {
  return (
    <div className="bg-background text-foreground min-h-[calc(100vh-4rem)]">
      <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold font-headline mb-4">
            Terms & Conditions
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Last updated: May 25, 2024
          </p>
        </header>

        <Card className="rounded-2xl shadow-lg bg-card/80 backdrop-blur-sm border-none dark:bg-card/90">
          <CardContent className="p-8 md:p-12 space-y-8 text-slate-600 dark:text-slate-300">
            <p className="text-lg">
              Please read these Terms and Conditions ("Terms") carefully before using our website (the "Service") operated by Roy Tech Hub ("us", "we", or "our").
            </p>
            <p className="text-lg">
                Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms. These Terms apply to all visitors, users, and others who access or use the Service.
            </p>

            <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">Intellectual Property</h2>
              <p>All content, including but not limited to text, graphics, logos, and digital products (eBooks, templates, tools, apps) is the exclusive property of Roy Tech Hub and is protected by copyright laws.</p>
               <p className="mt-2">Copyright © 2025 Roy Tech Hub. All rights reserved.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">Use of Digital Products</h2>
              <p>When you purchase a digital product from us, you are granted a single, non-transferable license to use the product for personal or internal business purposes.</p>
              <p className="mt-4 font-semibold text-slate-700 dark:text-slate-200">Unauthorized distribution, sharing, or resale of our digital products is strictly prohibited and will result in the termination of your license and may lead to legal action.</p>
            </div>

             <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">Purchases</h2>
                <p>
                    By purchasing a product from our site, you agree to our <Link href="/refund-policy" className="text-primary hover:underline">Refund Policy</Link>. All sales of digital products are final.
                </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">Limitation of Liability</h2>
               <p>Our products and content are provided "as is" without any warranties. While we strive to provide high-quality resources, we are not liable for any direct or indirect damages that may result from the use or inability to use our products or content.</p>
            </div>
             <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">Changes to Terms</h2>
               <p>We reserve the right to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this page.</p>
            </div>


            <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">Contact Us</h2>
              <p>If you have any questions about these Terms, please contact us at <a href="mailto:devshozon999@gmail.com" className="text-primary hover:underline">devshozon999@gmail.com</a>.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
