import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-yellow-400 mb-6">
          Skanjo HR Technology
        </h1>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl">
          AI-Powered CV Indexing & Matching Platform
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/onboarding">
            <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-semibold">
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/story">
            <Button size="lg" variant="outline" className="border-yellow-400 text-yellow-400 hover:bg-yellow-400/10">
              View Our Story
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}