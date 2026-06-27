import Link from "next/link";
import { ExternalLink } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container mx-auto px-6 py-32 min-h-screen flex items-center justify-center relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="text-center relative z-10 space-y-6">
        <h1 className="text-8xl font-bold font-mono text-primary animate-pulse">404</h1>
        <h2 className="text-3xl font-bold">Page Not Found</h2>
        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link 
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-medium rounded-full hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 hover:shadow-primary/40 mt-4"
        >
          Return Home
          <ExternalLink className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
