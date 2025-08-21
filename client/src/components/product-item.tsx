import { useDispatch } from "react-redux";
import { Link } from "wouter";
import { ShoppingCart, Eye, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { addToCart } from "@/store/cart-slice";
import { Product } from "@shared/schema";

interface ProductItemProps {
  product: Product;
}

export default function ProductItem({ product }: ProductItemProps) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const renderStars = (rating: string | null) => {
    if (!rating) return null;
    const numRating = parseFloat(rating);
    const fullStars = Math.floor(numRating);
    const hasHalfStar = numRating % 1 !== 0;

    return (
      <div className="flex text-warning">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < fullStars || (i === fullStars && hasHalfStar)
                ? "fill-current"
                : ""
            }`}
          />
        ))}
      </div>
    );
  };

  const originalPrice = product.discountPercentage 
    ? (parseFloat(product.price) / (1 - parseFloat(product.discountPercentage) / 100)).toFixed(2)
    : null;

  return (
    <Card className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group border border-gray-100">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.discountPercentage && parseFloat(product.discountPercentage) > 0 && (
          <div className="absolute top-3 left-3">
            <span className="bg-warning text-white px-2 py-1 rounded-md text-sm font-medium">
              Sale
            </span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 p-2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full transition-all"
        >
          <Heart className="w-4 h-4 text-gray-600" />
        </Button>
      </div>

      <CardContent className="p-4">
        <div className="mb-2">
          <span className="text-sm text-secondary font-medium">{product.category}</span>
        </div>
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.title}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>

        {product.rating && (
          <div className="flex items-center mb-3">
            {renderStars(product.rating)}
            <span className="text-gray-600 text-sm ml-2">({product.rating})</span>
          </div>
        )}

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-2xl font-bold text-gray-900">${product.price}</span>
            {originalPrice && (
              <span className="text-gray-500 line-through ml-2">${originalPrice}</span>
            )}
          </div>
        </div>

        <div className="flex space-x-2">
          <Button
            onClick={handleAddToCart}
            className="flex-1 bg-secondary hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add to Cart</span>
          </Button>
          <Link href={`/product/${product.id}`}>
            <Button
              variant="outline"
              size="icon"
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Eye className="w-4 h-4 text-gray-600" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
