
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function RefundPolicyPage() {
  return (
    <div className="bg-background text-foreground min-h-[calc(100vh-4rem)]">
      <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold font-headline mb-4">
            Refund Policy
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Last updated: May 25, 2024
          </p>
        </header>

        <Card className="rounded-2xl shadow-lg bg-card/80 backdrop-blur-sm border-none dark:bg-card/90">
          <CardContent className="p-8 md:p-12 space-y-8 text-slate-600 dark:text-slate-300">
            <p className="text-lg">
              Thank you for shopping at Roy Tech Hub. We appreciate you choosing our digital products to support your journey.
            </p>

            <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">Digital Products</h2>
              <p>
                Due to the digital nature of our products (including but not limited to eBooks, templates, tools, and premium resources), all sales are final.
              </p>
              <p className="mt-4 font-semibold text-slate-700 dark:text-slate-200">
                We do not offer refunds or exchanges once a product has been purchased and the download link has been made available. Please ensure you have read the product description carefully before making a purchase.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">Exceptions</h2>
              <p>A refund will only be considered in the following specific circumstances:</p>
              <ul className="list-disc list-inside mt-4 space-y-4">
                <li>
                  <strong className="font-semibold text-slate-700 dark:text-slate-200">Corrupted or Inaccessible File:</strong> If the digital file you receive is corrupted or cannot be opened, please contact our customer support at <a href="mailto:devshozon999@gmail.com" className="text-primary hover:underline">devshozon999@gmail.com</a> within 7 days of your purchase. We will first attempt to provide you with a working copy of the product. If we are unable to resolve the issue, a full refund will be issued.
                </li>
                <li>
                  <strong className="font-semibold text-slate-700 dark:text-slate-200">Duplicate Purchase:</strong> If you accidentally purchase the same product more than once, please contact us with both order details, and we will refund the duplicate purchase.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-headline text-slate-800 dark:text-slate-200 mb-4">Contact Us</h2>
              <p>If you have any questions about our Refund Policy, please contact us:</p>
              <ul className="list-disc list-inside mt-4 space-y-2">
                <li>By email: <a href="mailto:devshozon999@gmail.com" className="text-primary hover:underline">devshozon999@gmail.com</a></li>
                <li>Through our <Link href="/support" className="text-primary hover:underline">Support Page</Link></li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
