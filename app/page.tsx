import Navbar from "@/components/Navbar";
import StickyScrollLayout from "@/components/StickyScrollLayout";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black">
      <Navbar />
      <StickyScrollLayout />
      <div className="h-[50vh] bg-black text-white/20 flex items-center justify-center">
        Footer / Post-Experience Area
      </div>
    </main>
  );
}
