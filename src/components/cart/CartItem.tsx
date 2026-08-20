import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, X } from 'lucide-react';
import { CartItem as CartItemType } from '../../types';
import { formatPrice } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

const CartItemComponent: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 md:gap-6 py-6 border-b border-warm-border/50 last:border-b-0">
      {/* Image */}
      <Link
        to={`/product/${item.product.id}`}
        className="flex-shrink-0 w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden bg-cream/50"
      >
        <img
          src={item.product.images[0]}
          alt={item.product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              to={`/product/${item.product.id}`}
              className="font-heading text-base font-semibold text-rich-black hover:text-gold transition-colors line-clamp-1"
            >
              {item.product.name}
            </Link>
            <p className="text-caption text-rich-black/50 font-body mt-1">
              {item.product.material}
              {item.selectedSize && ` · Size ${item.selectedSize}`}
            </p>
          </div>
          <button
            onClick={() => removeItem(item.product.id)}
            className="p-1.5 rounded-lg hover:bg-cream transition-colors text-rich-black/40 hover:text-red-500"
            aria-label="Remove item"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex items-end justify-between mt-4">
          {/* Quantity */}
          <div className="flex items-center gap-1 border border-warm-border rounded-xl overflow-hidden">
            <button
              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
              className="w-9 h-9 flex items-center justify-center hover:bg-cream transition-colors text-rich-black/60"
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>
            <span className="w-10 text-center font-body font-medium text-sm">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
              className="w-9 h-9 flex items-center justify-center hover:bg-cream transition-colors text-rich-black/60"
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>

          {/* Price */}
          <span className="font-body font-semibold text-rich-black">
            {formatPrice(item.product.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CartItemComponent;
