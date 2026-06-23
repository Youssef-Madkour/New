import { Link } from 'react-router-dom';
import { useStore } from '../Zustand/store';
import { useProductsQuery } from '../hooks/Tanstack';

const THEME: Record<string, { border: string; qty: string }> = {
  "electronics":      { border: "border-l-cat-electronics", qty: "border-cat-electronics/30" },
  "jewelery":         { border: "border-l-cat-jewelery",    qty: "border-cat-jewelery/30" },
  "men's clothing":   { border: "border-l-cat-mens",        qty: "border-cat-mens/30" },
  "women's clothing": { border: "border-l-cat-womens",      qty: "border-cat-womens/30" },
};
const fallback = { border: "border-l-cat-default", qty: "border-cat-default/30" };


const Cart = () => {
  const cart = useStore((state) => state);
  const increaseQty    = useStore((state) => state.increaseQty);
  const decreaseQty    = useStore((state) => state.decreaseQty);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const { data: products = [], isPending: loading } = useProductsQuery();

  const items = cart.products.map((item) => ({
    item,
    product:  products.find(p => p.id === item.productId) ?? null  ,
  }));

  const totalItems: number = cart.getTotalItems();
  const totalPrice = items.reduce((sum, { item, product }) => { return product ? sum + product.price * item.quantity : sum;}, 0);

  if (loading && cart.products.length > 0 && items.every(({ product }) => !product)) {
    return (
      <div className="min-h-screen bg-bg-dark flex items-center justify-center">
        <div className="w-10 h-10 border-[3px] border-b4 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-dark font-dm">
      <div className="max-w-4xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="mb-10">
          <h1 className="font-outfit font-extrabold text-4xl md:text-5xl text-wh1 leading-none tracking-tight mb-2">
            🛒 Shopping Cart
          </h1>
          <Link to="/product" className="text-b4 text-sm no-underline hover:underline">
            ← Back to Shop
          </Link>
          <div className="h-px bg-gradient-to-r from-b4/30 to-transparent mt-4" />
        </div>

        {cart.products.length === 0 ? (
          <div className="bg-card rounded-2xl p-20 text-center">
            <p className="text-sl6 text-base mb-5">Your cart is empty</p>
            <Link
              to="/product"
              className="bg-b4 text-bg-dark font-outfit font-bold text-sm px-8 py-3 rounded-xl no-underline hover:bg-b5 transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="bg-card rounded-2xl p-5">
            <div className="flex flex-col gap-3">
              {items.map(({ item, product }, index) => {
                const theme = product ? (THEME[product.category] ?? fallback) : fallback;
                return (
                  <div
                    key={item.productId}
                    className={`bg-sl-dark rounded-xl px-4 py-3.5 flex flex-wrap items-center gap-4 border-l-4 ${theme.border}`}
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {/* # */}
                    <span className="font-outfit font-bold text-sl6 text-sm">
                      #{index + 1}
                    </span>

                    {/* Image */}
                    {product && (
                      <div className="w-16 h-16 bg-navy rounded-xl flex items-center justify-center p-2 shrink-0">
                        <img src={product.image} alt="" className="max-w-full max-h-full object-contain" />
                      </div>
                    )}

                    {/* Title + price */}
                    {product && (
                      <div className="flex-1 min-w-[120px]">
                        <p className="text-[13px] font-semibold text-gy1 leading-snug line-clamp-2">
                          {product.title}
                        </p>
                        <p className="font-outfit font-bold text-gn4 text-sm mt-1">
                          ${product.price}
                        </p>
                      </div>
                    )}

                    {/* Qty controls */}
                    <div className={`flex items-center bg-navy rounded-xl p-0.5 border ${theme.qty}`}>
                      <button
                        onClick={() => decreaseQty(item.productId)}
                        className="w-8 h-8 rounded-lg text-r4 text-base font-bold cursor-pointer hover:bg-sl-dark transition-colors flex items-center justify-center"
                      >
                        −
                      </button>
                      <span className="w-12 text-center font-outfit font-bold text-[13px] text-wh1">
                        Qty: {item.quantity}
                      </span>
                      <button
                        onClick={() => increaseQty(item.productId)}
                        className="w-8 h-8 rounded-lg text-gn4 text-base font-bold cursor-pointer hover:bg-sl-dark transition-colors flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>

                    {/* Line total */}
                    <span className="font-outfit font-bold text-base text-b4 min-w-[70px] text-right">
                      ${product ? (product.price * item.quantity).toFixed(2) : '--'}
                    </span>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="text-xs text-sl6 bg-transparent border-none cursor-pointer underline hover:text-r4 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
              <p className="font-outfit font-bold text-base text-gy3">
                Total Items: {totalItems}
              </p>
              <p className="font-outfit font-extrabold text-2xl text-gn4 tracking-tight">
                Subtotal: ${totalPrice.toFixed(2)}
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Cart;
