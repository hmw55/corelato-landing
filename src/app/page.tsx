import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0b1020] text-white">
      <Navbar />
      <Hero />
    </main>
  );
}