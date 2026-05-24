import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-12 px-8 flex flex-col items-center justify-center snap-start w-full border-t border-gray-900">
      <div className="mb-8 relative w-40 md:w-48 h-10 md:h-12">
        <Image 
          src="/logo.png" 
          alt="Linux Solar" 
          fill
          className="object-contain opacity-50 hover:opacity-100 transition-opacity duration-300"
        />
      </div>
      <div className="flex flex-col md:flex-row gap-6 md:gap-12 text-xs font-semibold mb-8">
        <Link href="#" className="hover:text-white transition-colors">Linux Solar © 2024</Link>
        <Link href="#" className="hover:text-white transition-colors">Privacy & Legal</Link>
        <Link href="#" className="hover:text-white transition-colors">Vehicle Recalls</Link>
        <Link href="#" className="hover:text-white transition-colors">Contact</Link>
        <Link href="#" className="hover:text-white transition-colors">Careers</Link>
        <Link href="#" className="hover:text-white transition-colors">Get Newsletter</Link>
        <Link href="#" className="hover:text-white transition-colors">Locations</Link>
      </div>
    </footer>
  );
}
