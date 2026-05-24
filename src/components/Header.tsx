import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-3 md:py-4 w-full bg-gradient-to-b from-black/80 via-black/40 to-transparent transition-all duration-300">
      <div className="flex items-center shrink-0">
        <Link href="/" className="flex items-center relative w-32 h-8 md:w-56 md:h-16">
          <Image 
            src="/logo.png" 
            alt="Linux Solar" 
            fill
            className="object-contain opacity-90 hover:opacity-100 transition-opacity"
            priority
          />
        </Link>
      </div>
      <nav className="hidden lg:flex items-center gap-8">
        <Link className="font-semibold text-sm text-white/90 hover:text-white transition-colors duration-300" href="#">Solar Panels</Link>
        <Link className="font-semibold text-sm text-white/90 hover:text-white transition-colors duration-300" href="#">Energy Storage</Link>
        <Link className="font-semibold text-sm text-white/90 hover:text-white transition-colors duration-300" href="#">Consultancy</Link>
      </nav>
      <div className="flex items-center gap-3 md:gap-4 shrink-0">
        <Link href="https://www.youtube.com/@LinuxSolar" target="_blank" className="text-white hover:text-gray-300 transition-colors hidden sm:block">
          <span className="material-symbols-outlined text-[24px]">play_circle</span>
        </Link>
        <a href="#contact" className="bg-transparent border border-white text-white font-semibold text-xs md:text-sm px-4 py-2 md:px-6 md:py-2 rounded hover:bg-white hover:text-black transition-colors duration-300 backdrop-blur-sm">
          Contact Us
        </a>
      </div>
    </header>
  );
}
