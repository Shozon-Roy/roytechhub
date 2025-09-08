
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Mail, Zap, AppWindow } from "lucide-react";

export default function NewsletterPage() {
  return (
    <div className="bg-background text-foreground min-h-[calc(100vh-12rem)] flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="flex justify-center mb-6">
            <Mail className="w-12 h-12 text-primary" />
        </div>

        <h1 className="text-4xl font-bold font-headline mb-4">
          Join Our Free Tech Newsletter!
        </h1>

        <p className="text-muted-foreground mb-8">
            Get the latest AI tools, app tips, and exclusive offers delivered to your inbox every week.
        </p>

        <div className="flex flex-col sm:flex-row gap-2 mb-4">
            <Input type="email" placeholder="Enter your email" className="bg-muted flex-grow h-12 text-base" />
            <Button className="h-12 text-base px-8 rounded-lg">Subscribe</Button>
        </div>
        <p className="text-xs text-muted-foreground mb-12">We respect your inbox. Unsubscribe at any time.</p>

        <div className="space-y-6 text-left">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                    <h3 className="font-semibold text-lg">Weekly AI Tools</h3>
                    <p className="text-muted-foreground text-sm">Discover new and powerful AI tools to boost your productivity.</p>
                </div>
            </div>
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <AppWindow className="w-6 h-6 text-primary" />
                </div>
                <div>
                    <h3 className="font-semibold text-lg">Exclusive App Tips</h3>
                    <p className="text-muted-foreground text-sm">Get tutorials and tips on digital entrepreneurship and app development.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
