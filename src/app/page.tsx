
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { placeholderImages } from "@/lib/placeholder-images.json";
import { ArrowRight, MessageSquareQuote, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function Home() {
  const heroImage = placeholderImages.find((img) => img.id === "hero-image");
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    // Redirect logic can be more nuanced depending on roles.
    // For now, any logged-in user goes to their dashboard.
    if (!isUserLoading && user) {
       // Simple role check based on a mock field.
       // In a real app, this would come from custom claims or a user profile document.
       const userRole = (user as any).role || 'user';
       if (userRole === 'admin') {
        router.push("/admin/dashboard");
       } else {
        router.push("/dashboard");
       }
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-transparent">
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg">
        <div className="container flex h-14 items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <ShieldCheck className="h-6 w-6 text-secondary" />
            <span className="font-bold sm:inline-block">Nirikshan</span>
          </Link>
          <div className="flex flex-1 items-center justify-end space-x-2">
             <Button variant="ghost" asChild>
                <Link href="/login">Log In</Link>
              </Button>
               <Button asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                   <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl xl:text-6xl/none font-headline bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-sky-600">
                    Voice Your Concern — Anytime, Anywhere
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Nirikshan is a modern platform for public grievance
                    redressal, enabling citizens to lodge complaints and track
                    their resolution transparently.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button size="lg" asChild>
                    <Link href="/signup">
                      Lodge a Complaint
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/login">Admin Portal</Link>
                  </Button>
                </div>
              </div>
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  width={600}
                  height={400}
                  alt={heroImage.description}
                  data-ai-hint={heroImage.imageHint}
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square shadow-2xl"
                />
              )}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-white/60 dark:bg-black/60 backdrop-blur-sm">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                  A Streamlined Process
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From submission to resolution, our platform ensures every
                  concern is heard and addressed with accountability.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <Card className="shadow-lg bg-transparent border-0">
                <CardContent className="p-6">
                  <div className="grid gap-4 text-center">
                     <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary mb-4">
                      <p className="text-2xl font-bold">1</p>
                    </div>
                    <h3 className="text-xl font-bold font-headline">
                      Submit
                    </h3>
                    <p className="text-muted-foreground">
                      Easily file your complaint through our intuitive form,
                      with options to attach supporting documents or media.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="shadow-lg bg-transparent border-0">
                <CardContent className="p-6">
                   <div className="grid gap-4 text-center">
                     <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary mb-4">
                      <p className="text-2xl font-bold">2</p>
                    </div>
                    <h3 className="text-xl font-bold font-headline">
                      Track
                    </h3>
                    <p className="text-muted-foreground">
                      Monitor the progress of your complaint in real-time from
                      your personal dashboard.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="shadow-lg bg-transparent border-0">
                <CardContent className="p-6">
                  <div className="grid gap-4 text-center">
                     <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary mb-4">
                      <p className="text-2xl font-bold">3</p>
                    </div>
                    <h3 className="text-xl font-bold font-headline">
                      Resolve
                    </h3>
                    <p className="text-muted-foreground">
                      Receive notifications and updates as your complaint is
                      reviewed and resolved by the concerned authorities.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                Powered by AI for Faster Resolutions
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our innovative system uses Generative AI to predict resolution
                times, giving you a better understanding of the timeline for
                your complaint.
              </p>
            </div>
            <div className="flex justify-center mt-8">
              <Card className="max-w-md bg-white/60 dark:bg-black/60 backdrop-blur-sm shadow-xl">
                <CardContent className="p-6 flex flex-col items-center">
                  <MessageSquareQuote className="w-12 h-12 text-secondary mb-4" />
                  <p className="text-lg font-medium">
                    "AI-powered resolution time estimates have brought a new
                    level of transparency to the grievance process."
                  </p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    - An Early Adopter
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-background/80 backdrop-blur-lg">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Nirikshan. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link
            href="#"
            className="text-xs hover:underline underline-offset-4"
            prefetch={false}
          >
            Terms of Service
          </Link>
          <Link
            href="#"
            className="text-xs hover:underline underline-offset-4"
            prefetch={false}
          >
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
