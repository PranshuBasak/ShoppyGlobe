import { useSelector, useDispatch } from "react-redux";
import { Link } from "wouter";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import CartItem from "@/components/cart-item";
import { closeCart } from "@/store/cart-slice";
import { RootState } from "@/store";

export default function Cart() {
  const dispatch = useDispatch();
  const { items, isOpen, total } = useSelector((state: RootState) => state.cart);

  const handleCloseCart = () => {
    dispatch(closeCart());
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleCloseCart}>
      <SheetContent className="w-full max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            <span>Shopping Cart</span>
            <Button size="icon" variant="ghost" onClick={handleCloseCart}>
              <X className="w-5 h-5" />
            </Button>
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full pt-6">
          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-500 text-lg mb-4">Your cart is empty</div>
                <p className="text-gray-400 mb-6">Add some products to get started</p>
                <Link href="/">
                  <Button onClick={handleCloseCart}>Continue Shopping</Button>
                </Link>
              </div>
            ) : (
              <div>
                {items.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {items.length > 0 && (
            <div className="border-t pt-2 mt-auto py-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold">Total:</span>
                <span className="text-2xl font-bold text-gray-900">${total.toFixed(2)}</span>
              </div>
              <Link href="/checkout">
                <Button
                  onClick={handleCloseCart}
                  className="w-full bg-secondary hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  Proceed to Checkout
                </Button>
              </Link>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
