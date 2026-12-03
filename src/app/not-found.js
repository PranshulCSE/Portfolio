import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-base px-4 text-center font-mono text-ink">
      <p className="text-mint">404</p>
      <h1 className="mt-2 text-xl font-bold">Route not found</h1>
      <p className="mt-2 max-w-sm text-sm text-muted">
        The page you&apos;re looking for doesn&apos;t exist. Check the URL, or head back home.
      </p>
      <Link href="/" className="btn-primary mt-6">
        → cd ~/
      </Link>
    </div>
  );
}
