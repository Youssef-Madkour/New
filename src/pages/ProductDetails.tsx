import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../hooks/api';
import { useStore } from '../Zustand/store';
import type { Product } from '../Zustand/slices/cartSlice';

const CATEGORY_GLOW: Record<string, string> = {
  "electronics":      "#60a5fa",
  "jewelery":         "#f472b6",
  "men's clothing":   "#34d399",
  "women's clothing": "#fb923c",
};
const glow = (cat: string) => CATEGORY_GLOW[cat] ?? "#a78bfa";

interface DetailState {
  id: string | null;
  product: Product | null;
  error: boolean;
}

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const addToCart    = useStore((state) => state.addToCart);
  const increaseQty  = useStore((state) => state.increaseQty);
  const decreaseQty  = useStore((state) => state.decreaseQty);
  const cartProducts = useStore((state) => state.products);
  const [data, setData] = useState<DetailState>({ id: null, product: null, error: false });

  const qty = id ? cartProducts.find((p) => p.productId === parseInt(id))?.quantity ?? 0 : 0;

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    api
      .get<Product>(`/products/${id}`)
      .then((res) => {
        if (!cancelled) setData({ id, product: res.data, error: false });
      })
      .catch((err: Error) => {
        if (!cancelled) {
          console.error('Failed to load product', err);
          setData({ id, product: null, error: true });
        }
      });
    return () => { cancelled = true; };
  }, [id]);

  const loading = data.id !== id;
  const product = data.product;

  if (loading) {
    return (
      <div className="bg-bg-dark min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 rounded-full animate-spin border-2 border-b4 border-t-transparent" />
      </div>
    );
  }

  if (data.error || !product) {
    return (
      <div className="bg-bg-dark min-h-screen flex flex-col items-center justify-center font-dm">
        <p className="text-r4 text-lg font-semibold mb-3">Product not found</p>
        <Link to='/product' className="text-b4 text-sm no-underline">← Back to Shop</Link>
      </div>
    );
  }

  const accentColor = glow(product.category);

  return (
    <div className="bg-bg-dark min-h-screen font-dm">
      <div className="max-w-4xl mx-auto px-6 py-12">

        <Link to='/product' className="text-b4 text-sm no-underline inline-block mb-8">
          ← Back to Shop
        </Link>

        <div className="bg-card rounded-2xl overflow-hidden grid grid-cols-2 flex-col-mobile [animation:fadeUp_0.4s_ease_both]">

          {/* Image */}
          <div className="bg-sl-dark flex items-center justify-center p-12 relative min-h-80">
            <div
              className="absolute inset-0"
              style={{ background: `radial-gradient(circle at 50% 50%, ${accentColor}18 0%, transparent 70%)` }}
            />
            <img
              src={product.image}
              alt={product.title}
              className="max-h-64 max-w-full object-contain relative z-10"
            />
            <span
              className="absolute top-4 left-4 text-xs font-semibold capitalize px-3 py-1 rounded-full font-outfit tracking-widest"
              style={{
                background: `${accentColor}22`,
                border: `1px solid ${accentColor}55`,
                color: accentColor,
              }}
            >
              {product.category}
            </span>
          </div>

          {/* Info */}
          <div className="px-9 py-10 flex flex-col justify-between">
            <div>
              <h1
                className="text-wh1 text-2xl font-extrabold leading-tight mb-4 font-outfit tracking-tight"
              >
                {product.title}
              </h1>
              <p className="text-gn4 text-3xl font-extrabold mb-5 font-outfit tracking-tight">
                ${product.price}
              </p>
              <p className="text-sm text-sl5 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="mt-8">
              {qty === 0 ? (
                <button
                  onClick={() => addToCart(product.id)}
                  className="w-full border-none rounded-xl py-3.5 font-bold text-sm cursor-pointer transition-opacity duration-150 text-bg-dark font-outfit"
                  style={{ background: accentColor }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.85'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '1'; }}
                >
                  Add to Cart
                </button>
              ) : (
                <div
                  className="flex items-center justify-between bg-sl-dark rounded-xl p-1"
                  style={{ border: `1px solid ${accentColor}44` }}
                >
                  <button
                    onClick={() => decreaseQty(product.id)}
                    className="w-11 h-11 rounded-lg border-none bg-transparent text-r4 text-xl font-bold cursor-pointer"
                  >
                    −
                  </button>
                  <div className="text-center">
                    <span className="text-wh1 text-xl font-extrabold font-outfit">
                      {qty}
                    </span>
                    <p className="text-xs text-sl6 m-0">in cart</p>
                  </div>
                  <button
                    onClick={() => increaseQty(product.id)}
                    className="w-11 h-11 rounded-lg border-none bg-transparent text-gn4 text-xl font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              )}

              <Link to='/cart' className="block text-center text-b4 text-sm no-underline mt-3">
                View Cart →
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
