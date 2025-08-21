import { Suspense } from "react";
import { useProducts } from "@/hooks/use-products";
import HeroSection from "@/components/hero-section";
import ProductList from "@/components/product-list";
import { Skeleton } from "@/components/ui/skeleton";

function HomeContent() {
  const { isLoading, error } = useProducts();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <HeroSection />
      <ProductList />
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-12">
          <Skeleton className="h-48 w-full rounded-2xl" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="h-64 w-full rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </div>
      </main>
    }>
      <HomeContent />
    </Suspense>
  );
}
