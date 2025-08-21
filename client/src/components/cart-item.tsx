import { useDispatch } from "react-redux";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { incrementQuantity, decrementQuantity, removeFromCart } from "@/store/cart-slice";

interface CartItemProps {
  item: {
    id: number;
    title: string;
    price: string;
    thumbnail: string;
    quantity: number;
  };
}

export default function CartItem({ item }: CartItemProps) {
  const dispatch = useDispatch();

  const handleIncrement = () => {
    dispatch(incrementQuantity(item.id));
  };

  const handleDecrement = () => {
    dispatch(decrementQuantity(item.id));
  };

  const handleRemove = () => {
    dispatch(removeFromCart(item.id));
  };

  return (
    <div className="flex items-center space-x-4 mb-6 pb-6 border-b">
      <img
        src={item.thumbnail}
        alt={item.title}
        className="w-16 h-16 object-cover rounded-lg"
      />
      <div className="flex-1">
        <h3 className="font-medium text-gray-900">{item.title}</h3>
        <p className="text-secondary font-semibold">${item.price}</p>
        <div className="flex items-center mt-2">
          <Button
            size="icon"
            variant="outline"
            onClick={handleDecrement}
            className="w-6 h-6 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-50"
          >
            <Minus className="w-3 h-3" />
          </Button>
          <span className="px-3 py-1 text-sm">{item.quantity}</span>
          <Button
            size="icon"
            variant="outline"
            onClick={handleIncrement}
            className="w-6 h-6 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-50"
          >
            <Plus className="w-3 h-3" />
          </Button>
        </div>
      </div>
      <Button
        size="icon"
        variant="ghost"
        onClick={handleRemove}
        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}
