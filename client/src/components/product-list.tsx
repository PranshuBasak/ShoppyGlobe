import { Grid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductItem from "./product-item";
import { useAppSelector } from "@/store/hooks";
import { Skeleton } from "@/components/ui/skeleton";
import { Product } from "@shared/schema";

export default function ProductList() {
  const { filteredProducts, isLoading, error, searchQuery } = useAppSelector(
    (state) => state.products
  );

  if (isLoading) {
    return (
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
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
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <div className="text-center py-12">
          <div className="text-red-500 text-lg font-semibold mb-4">Error Loading Products</div>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button 
            onClick={() => window.location.reload()} 
            variant="outline"
          >
            Try Again
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section>
      {searchQuery && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Search results for "<span className="text-secondary">{searchQuery}</span>" 
            ({filteredProducts.length} products found)
          </h3>
        </div>
      )}

      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">
          {searchQuery ? "Search Results" : "Featured Products"}
        </h2>
        <div className="flex items-center space-x-4">
          <Select>
            <SelectTrigger className="w-48 border border-gray-300 rounded-lg px-4 py-2 bg-white focus:ring-2 focus:ring-secondary focus:border-transparent">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Sort by</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            <Button size="icon" className="bg-secondary text-white">
              <Grid className="w-4 h-4" />
            </Button>
            <Button size="icon" variant="ghost" className="bg-white text-gray-700 hover:bg-gray-50">
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg mb-4">
            {searchQuery ? "No products found matching your search." : "No products available."}
          </div>
          {searchQuery && (
            <p className="text-gray-400">Try searching with different keywords.</p>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {filteredProducts.map((product: Product) => (
              <ProductItem key={product.id} product={product} />
            ))}
          </div>

          {!searchQuery && (
            <div className="flex justify-center">
              <Button
                variant="outline"
                className="bg-white border border-gray-300 hover:bg-gray-50 px-8 py-3 rounded-lg font-medium transition-colors"
              >
                Load More Products
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
