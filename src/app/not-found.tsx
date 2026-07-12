import Link from "next/link";
import { Container } from "@/components/ui/Primitives";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <p className="font-display text-6xl text-forest-700">404</p>
      <h1 className="mt-4 font-display text-3xl text-charcoal-900">Page not found</h1>
      <p className="mt-3 max-w-md text-charcoal-700/70">
        The page you are looking for does not exist or has moved. Let us get you back on track.
      </p>
      <Link href="/" className="mt-8 rounded-full bg-forest-700 px-6 py-3 text-sm font-semibold text-white hover:bg-forest-800">
        Back to home
      </Link>
    </Container>
  );
}
