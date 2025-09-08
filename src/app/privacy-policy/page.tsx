
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-background text-foreground min-h-[calc(100vh-4rem)]">
      <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold font-headline mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Last updated: May 25, 2024
          </p>
        </header>

        <Card className="rounded-2xl shadow-lg bg-card/80 backdrop-blur-sm border-none dark:bg-card/90">
          <CardContent className="p-8 md:p-12 space-y-8 text-slate-600 dark:text-slate-300">
            <p className="text-lg">
              Roy Tech Hub ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
            </p>

            <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">Information We Collect</h2>
              <p>We may collect information about you in a few ways:</p>
              <ul className="list-disc list-inside mt-4 space-y-4">
                <li>
                  <strong className="font-semibold text-slate-700 dark:text-slate-200">Email Information:</strong> If you choose to subscribe to our newsletter, we will collect your email address.
                </li>
                <li>
                  <strong className="font-semibold text-slate-700 dark:text-slate-200">Usage Data:</strong> We automatically collect basic, anonymous usage data through web analytics services to understand how our website is used. This may include your IP address, browser type, and pages visited. This data is aggregated and does not personally identify you.
                </li>
                 <li>
                  <strong className="font-semibold text-slate-700 dark:text-slate-200">Purchase Information:</strong> If you make a purchase, our payment processor (Razorpay) will collect payment information. We only receive confirmation of the payment and the order details, not your full credit card or bank information.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">How We Use Your Information</h2>
               <p>We use the information we collect to:</p>
              <ul className="list-disc list-inside mt-4 space-y-2">
                <li>Send you our weekly newsletter if you have subscribed.</li>
                <li>Improve our website and product offerings.</li>
                <li>Process transactions and provide customer support.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">Data Security and Sharing</h2>
                <p>
                    We are committed to protecting your data. We do not sell, trade, or rent your personal data to third parties. Your email address is stored securely with our email service provider and is only used for sending you the content you subscribed to.
                </p>
            </div>

             <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">Your Rights</h2>
                <p>
                    You can unsubscribe from our newsletter at any time by clicking the "unsubscribe" link at the bottom of every email.
                </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:devshozon999@gmail.com" className="text-primary hover:underline">devshozon999@gmail.com</a>.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
