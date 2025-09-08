import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  return (
    <div className="flex flex-col items-center pt-8 bg-background min-h-screen px-4">
      <h1 className="text-3xl font-bold mb-8 font-headline" style={{fontFamily: "'Poppins', sans-serif"}}>Your Cart</h1>
      <Card className="w-full max-w-md shadow-lg rounded-xl bg-card">
        <CardContent className="flex flex-col items-center justify-center p-8 text-center">
          <ShoppingCart className="w-16 h-16 text-muted-foreground mb-4" />
          <p className="text-muted-foreground mb-6">Your cart is empty.</p>
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-3 text-base">
            <Link href="/">Continue Shopping</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
