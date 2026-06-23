import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../Zustand/store';
import type { Product } from '../Zustand/slices/cartSlice';
import { useProductsQuery } from '../hooks/Tanstack';

const PAGE_SIZE = 12;

const THEME: Record<string, { badge: string; btn: string; qty: string }> = {
  "electronics":      { badge: "bg-cat-electronics/10 border-cat-electronics/30 text-cat-electronics", btn: "bg-cat-electronics hover:bg-cat-electronics/80", qty: "border-cat-electronics/30" },
  "jewelery":         { badge: "bg-cat-jewelery/10 border-cat-jewelery/30 text-cat-jewelery",          btn: "bg-cat-jewelery hover:bg-cat-jewelery/80",       qty: "border-cat-jewelery/30" },
  "men's clothing":   { badge: "bg-cat-mens/10 border-cat-mens/30 text-cat-mens",                      btn: "bg-cat-mens hover:bg-cat-mens/80",               qty: "border-cat-mens/30" },
  "women's clothing": { badge: "bg-cat-womens/10 border-cat-womens/30 text-cat-womens",                btn: "bg-cat-womens hover:bg-cat-womens/80",           qty: "border-cat-womens/30" },
};
const fallback = { badge: "bg-cat-default/10 border-cat-default/30 text-cat-default", btn: "bg-cat-default hover:bg-cat-default/80", qty: "border-cat-default/30" };

const Pro = () => {
  const { data: products = [],isPending: loading,isError: error } = useProductsQuery();
  const addToCart    = useStore((s) => s.addToCart);
  const increaseQty  = useStore((s) => s.increaseQty);
  const decreaseQty  = useStore((s) => s.decreaseQty);
  const cartProducts = useStore((s) => s.products);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const getQty = (id: number) =>
    cartProducts.find((p) => p.productId === id)?.quantity ?? 0;

  return (
    <div className="min-h-screen bg-bg-dark font-dm">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="mb-12">
          <p className="font-outfit text-[11px] tracking-[0.25em] text-b4 uppercase mb-2">
            Our Collection
          </p>
          <div className="flex items-end justify-between">
            <h1 className="font-outfit font-extrabold text-4xl md:text-5xl text-wh1 leading-none tracking-tight">
              All Products
            </h1>
            <span className="text-sl6 text-sm pb-1">{products.length} items</span>
          </div>
          <div className="h-px bg-gradient-to-r from-b4/30 to-transparent mt-3" />
        </div>

        {error && (
          <div className="bg-r6/10 border border-r6 text-r4 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        {loading && products.length === 0 && (
          <div className="flex justify-center py-24">
            <div className="w-10 h-10 border-[3px] border-b4 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
          {products.slice(0, visibleCount).map( (product, i) => {
            const qty = getQty(product.id);
            const theme = THEME[product.category] ?? fallback;

            return (
              <div
                key={product.id}
                className="bg-card border border-white/5 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-white/15 hover:shadow-2xl hover:shadow-black/50"
                style={{ animationDelay: `${Math.min(i, 11) * 0.05}s` }}
              >
                {/* Image */}
                <Link to={`/product/${product.id}`} className="block">
                  <div className="bg-sl-dark h-48 flex items-center justify-center p-6 relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="max-h-36 max-w-full object-contain relative z-10 transition-transform duration-300 hover:scale-110"
                    />
                    <span className={`absolute top-3 left-3 text-[10px] font-semibold capitalize px-2.5 py-1 rounded-full border font-outfit tracking-wider ${theme.badge}`}>
                      {product.category}
                    </span>
                  </div>
                </Link>

                {/* Info */}
                <div className="p-4 flex flex-col flex-1">
                  <Link to={`/product/${product.id}`} className="no-underline">
                    <p className="text-[13px] font-medium text-gy3 leading-snug line-clamp-2">
                      {product.title}
                    </p>
                  </Link>

                  <div className="mt-auto pt-4 flex items-center justify-between gap-2">
                    <span className="font-outfit font-bold text-xl text-gn4 tracking-tight">
                      ${product.price}
                    </span>

                    {qty === 0 ? (
                      <button
                        onClick={() => addToCart(product.id)}
                        className={`text-bg-dark text-xs font-bold font-outfit px-4 py-2 rounded-lg cursor-pointer transition-colors whitespace-nowrap active:scale-95 ${theme.btn}`}
                      >
                        + Add
                      </button>
                    ) : (
                      <div className={`flex items-center gap-0.5 bg-sl-dark rounded-lg p-0.5 border ${theme.qty}`}>
                        <button
                          onClick={() => decreaseQty(product.id)}
                          className="w-7 h-7 rounded-md text-r4 text-base font-bold cursor-pointer hover:bg-gy8 transition-colors flex items-center justify-center"
                        >
                          −
                        </button>
                        <span className="w-6 text-center font-outfit font-bold text-sm text-wh1">
                          {qty}
                        </span>
                        <button
                          onClick={() => increaseQty(product.id)}
                          className="w-7 h-7 rounded-md text-gn4 text-base font-bold cursor-pointer hover:bg-gy8 transition-colors flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load more */}
        {visibleCount < products.length && (
          <div className="text-center mt-14">
            <button
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="bg-transparent border border-white/15 text-sl5 px-10 py-3.5 rounded-xl text-sm font-semibold font-outfit cursor-pointer transition-all hover:border-b4 hover:text-b4 hover:bg-b4/5"
            >
              Load more · {products.length - visibleCount} remaining
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Pro;
