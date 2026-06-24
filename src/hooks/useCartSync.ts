import { useEffect, useRef } from 'react';
import { useStore } from '../Zustand/store';
import { useUserCartsQuery, useCreateCart, useUpdateCart, useDeleteCart } from './Tanstack';

const cartApiIdKey = (email: string) => `cartApiId_${email}`;
const today = () => new Date().toISOString().split('T')[0];

export function useCartSync() {
  const user = useStore((s) => s.user);
  const products = useStore((s) => s.products);

  const userId = user ? (Number(user.id) || 1) : undefined;
  const { data: userCarts } = useUserCartsQuery(userId);
  const { mutateAsync: createCart } = useCreateCart();
  const { mutateAsync: updateCart } = useUpdateCart();
  const { mutateAsync: deleteCart } = useDeleteCart();

  const cartApiIdRef = useRef<number | null>(null);
  const initializedRef = useRef(false);
  const skipSyncRef = useRef(true);

  useEffect(() => {
    if (!user?.email) {
      cartApiIdRef.current = null;
      initializedRef.current = false;
      skipSyncRef.current = true;
      return;
    }

    if (initializedRef.current) return;

    const stored = localStorage.getItem(cartApiIdKey(user.email));
    if (stored) {
      cartApiIdRef.current = parseInt(stored, 10);
      initializedRef.current = true;
      skipSyncRef.current = false;
      return;
    }

    if (userCarts === undefined) return;
    initializedRef.current = true;
    if (userCarts.length > 0) {
      cartApiIdRef.current = userCarts[0].id;
      localStorage.setItem(cartApiIdKey(user.email), String(userCarts[0].id));
    }
    skipSyncRef.current = false;
  }, [user?.email]);

  useEffect(() => {
    if (!user?.email || skipSyncRef.current) return;

    const uid = Number(user.id) || 1;

    if (products.length === 0) {
      if (cartApiIdRef.current) {
        deleteCart(cartApiIdRef.current).catch(() => {});
        localStorage.removeItem(cartApiIdKey(user.email!));
        cartApiIdRef.current = null;
        initializedRef.current = false;
      }
    } else if (cartApiIdRef.current) {
      updateCart({ id: cartApiIdRef.current, data: { userId: uid, date: today(), products } }).catch(() => {});
    } else {
      createCart({ userId: uid, date: today(), products })
        .then((cart) => {
          cartApiIdRef.current = cart.id;
          localStorage.setItem(cartApiIdKey(user.email!), String(cart.id));
        })
        .catch(() => {});
    }
  }, [products, user?.email, user?.id]);
}
