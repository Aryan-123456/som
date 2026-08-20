import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight, Truck, Shield, RotateCcw } from 'lucide-react';
import Breadcrumb from '../components/ui/Breadcrumb';
import CartItemComponent from '../components/cart/CartItem';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatters';

const Cart: React.FC = () => {
  const { items, totalItems, totalPrice, clearCart } = useCart();

  const shippingCost = totalPrice >= 500 ? 0 : 25;
  const orderTotal = totalPrice + shippingCost;

  return (
    <>
      <Helmet>
        <title>Shopping Cart — Style Oriented Material</title>
        <meta name="description" content="Review your shopping cart and proceed to checkout." />
      </Helmet>

      <div className="bg-ivory min-h-screen">
        <div className="container-main py-4 pb-20">
          <Breadcrumb items={[{ label: 'Cart' }]} />

          <h1 className="font-heading text-h1 font-bold text-rich-black tracking-tight mb-2">
            Shopping Cart
          </h1>
          <p className="font-body text-rich-black/50 mb-8">
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </p>

          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-cream flex items-center justify-center">
                <ShoppingBag size={32} className="text-rich-black/30" />
              </div>
              <h2 className="font-heading text-h3 text-rich-black mb-3">Your cart is empty</h2>
              <p className="font-body text-rich-black/50 mb-8 max-w-sm mx-auto">
                Looks like you haven't added any pieces to your collection yet.
              </p>
              <Link to="/shop" className="btn-primary">
                Start Shopping
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Cart items */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl border border-warm-border/50 p-6">
                  {items.map((item) => (
                    <CartItemComponent key={item.product.id} item={item} />
                  ))}
                </div>

                <div className="flex items-center justify-between mt-4">
                  <Link to="/shop" className="btn-ghost px-0">
                    ← Continue Shopping
                  </Link>
                  <button
                    onClick={clearCart}
                    className="text-caption font-body text-red-500 hover:text-red-600 transition-colors"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>

              {/* Order summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl border border-warm-border/50 p-6 sticky top-28">
                  <h2 className="font-heading text-h4 font-semibold text-rich-black mb-6">
                    Order Summary
                  </h2>

                  <div className="space-y-3 pb-5 border-b border-warm-border/50">
                    <div className="flex justify-between font-body text-sm">
                      <span className="text-rich-black/60">Subtotal</span>
                      <span className="text-rich-black font-medium">{formatPrice(totalPrice)}</span>
                    </div>
                    <div className="flex justify-between font-body text-sm">
                      <span className="text-rich-black/60">Shipping</span>
                      <span className={`font-medium ${shippingCost === 0 ? 'text-green-600' : 'text-rich-black'}`}>
                        {shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}
                      </span>
                    </div>
                    {totalPrice < 500 && (
                      <p className="text-caption text-gold font-body">
                        Add {formatPrice(500 - totalPrice)} more for free shipping
                      </p>
                    )}
                  </div>

                  <div className="flex justify-between py-5 border-b border-warm-border/50">
                    <span className="font-body font-semibold text-rich-black">Total</span>
                    <span className="font-heading text-h3 font-bold text-rich-black">
                      {formatPrice(orderTotal)}
                    </span>
                  </div>

                  <button className="btn-primary w-full mt-6 py-4 text-base">
                    Proceed to Checkout
                  </button>

                  {/* Trust signals */}
                  <div className="mt-6 space-y-3">
                    {[
                      { icon: Truck, text: 'Free shipping over $500' },
                      { icon: Shield, text: 'Secure payment' },
                      { icon: RotateCcw, text: '30-day returns' },
                    ].map(({ icon: Icon, text }) => (
                      <div key={text} className="flex items-center gap-2.5">
                        <Icon size={14} className="text-gold" />
                        <span className="font-body text-caption text-rich-black/50">{text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
