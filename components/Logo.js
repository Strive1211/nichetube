import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="text-2xl font-bold tracking-tight text-white"
      aria-label="NicheTube home"
    >
      Niche<span className="text-amber-400">Tube</span>
    </Link>
  );
}