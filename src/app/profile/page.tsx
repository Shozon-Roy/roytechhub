
'use client';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function ProfilePage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-12rem)] bg-background px-4">
      <div className="w-full max-w-sm">
        <Card className="bg-card/60 backdrop-blur-sm rounded-2xl shadow-xl border-none dark:bg-card/80">
          <CardHeader className="text-center space-y-2 pt-8">
            <CardTitle className="text-3xl font-bold font-headline" style={{fontFamily: "'Poppins', sans-serif"}}>Welcome back</CardTitle>
            <CardDescription className="text-muted-foreground">
              Sign in to continue
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="font-medium text-sm">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  className="bg-background rounded-lg border-input focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="font-medium text-sm">Password</Label>
                <Input id="password" type="password" required className="bg-background rounded-lg border-input focus:border-primary" />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full h-12 text-lg font-semibold">
                Login
              </Button>
            </form>
            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">Don't have an account? </span>
              <Link href="/signup" className="font-medium text-primary hover:underline">
                Sign up
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
