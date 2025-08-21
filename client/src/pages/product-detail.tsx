import { Suspense, useState, useEffect } from "react";
import { useParams } from "wouter";
import { useDispatch } from "react-redux";
import { Star, Heart, Check, Minus, Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useProduct } from "@/hooks/use-products";
import { addToCart } from "@/store/cart-slice";
import { setSelectedProduct } from "@/store/products-slice";

function ProductDetailContent() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  
  const { data: product, isLoading, error } = useProduct(id!);

  useEffect(() => {
    if (product) {
      dispatch(setSelectedProduct(product));
    }
  }, [product, dispatch]);

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        dispatch(addToCart(product));
      }
    }
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  const renderStars = (rating: string | null) => {
    if (!rating) return null;
    const numRating = parseFloat(rating);
    const fullStars = Math.floor(numRating);

    return (
      <div className="flex text-warning mr-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${i < fullStars ? "fill-current" : ""}`}
          />
        ))}
      </div>
    );
  };

  if (isLoading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <Skeleton className="aspect-square mb-4 rounded-xl" />
            <div className="grid grid-cols-4 gap-2">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-lg" />
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <div className="text-red-500 text-lg font-semibold mb-4">Error Loading Product</div>
          <p className="text-gray-600 mb-4">{error.message}</p>
          <Button onClick={() => window.location.reload()} variant="outline">
            Try Again
          </Button>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">Product not found</div>
        </div>
      </main>
    );
  }

  const originalPrice = product.discountPercentage 
    ? (parseFloat(product.price) / (1 - parseFloat(product.discountPercentage) / 100)).toFixed(2)
    : null;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        {/* Product Images */}
        <div>
          <div className="aspect-square mb-4 rounded-xl overflow-hidden">
            <img
              src={product.images[selectedImageIndex] || product.thumbnail}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`aspect-square rounded-lg overflow-hidden border-2 ${
                  selectedImageIndex === index ? "border-secondary" : "border-gray-200"
                }`}
              >
                <img
                  src={image}
                  alt={`${product.title} view ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-4">
            <span className="text-secondary font-medium">{product.category}</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>

          <div className="flex items-center mb-6">
            {renderStars(product.rating)}
            <span className="text-gray-600">
              ({product.rating}) • {Math.floor(Math.random() * 200 + 50)} reviews
            </span>
          </div>

          <div className="mb-6">
            <span className="text-4xl font-bold text-gray-900">${product.price}</span>
            {originalPrice && (
              <>
                <span className="text-gray-500 line-through ml-3 text-xl">${originalPrice}</span>
                <span className="bg-success text-white px-3 py-1 rounded-md ml-3 font-medium">
                  Save {product.discountPercentage}%
                </span>
              </>
            )}
          </div>

          <p className="text-gray-600 mb-8 text-lg">{product.description}</p>

          {/* Quantity Selector */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
            <div className="flex items-center space-x-3">
              <Button
                size="icon"
                variant="outline"
                onClick={decrementQuantity}
                className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="text-xl font-semibold px-4">{quantity}</span>
              <Button
                size="icon"
                variant="outline"
                onClick={incrementQuantity}
                className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4 mb-8">
            <Button
              onClick={handleAddToCart}
              className="flex-1 bg-secondary hover:bg-blue-600 text-white py-4 px-8 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-3"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Add to Cart</span>
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Heart className="w-5 h-5 text-gray-600" />
            </Button>
          </div>

          {/* Product Features */}
          <div className="border-t pt-8">
            <h3 className="text-lg font-semibold mb-4">Key Features</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center">
                <Check className="w-4 h-4 text-success mr-3" />
                High Quality Materials
              </li>
              <li className="flex items-center">
                <Check className="w-4 h-4 text-success mr-3" />
                Fast Shipping Available
              </li>
              <li className="flex items-center">
                <Check className="w-4 h-4 text-success mr-3" />
                30-Day Return Policy
              </li>
              <li className="flex items-center">
                <Check className="w-4 h-4 text-success mr-3" />
                Customer Support Included
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ProductDetail() {
  return (
    <Suspense fallback={
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <Skeleton className="aspect-square mb-4 rounded-xl" />
            <div className="grid grid-cols-4 gap-2">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-lg" />
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </main>
    }>
      <ProductDetailContent />
    </Suspense>
  );
}
