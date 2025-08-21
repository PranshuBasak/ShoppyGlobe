import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="mb-12">
      <div className="relative bg-gradient-to-r from-primary to-gray-800 rounded-2xl p-8 md:p-12 text-white overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Discover Amazing Products</h2>
          <p className="text-xl mb-6 opacity-90">Shop from our curated collection of premium items</p>
          <Button className="bg-secondary hover:bg-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors">
            Shop Now
          </Button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary opacity-10 rounded-full translate-y-24 -translate-x-24"></div>
      </div>
    </section>
  );
}
