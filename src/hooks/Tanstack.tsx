import { QueryClient , useMutation, useQuery } from "@tanstack/react-query";


interface FakeStoreCartProduct {
  productId: number;
  quantity: number;
}

interface FakeStoreCart {
  id: number;
  userId: number;
  date: string;
  product:FakeStoreCartProduct[];
 }

interface Product{
id: number;
title: string;
price: number;
description: string;
category: string;
image: string;
}

export const queryClient = new QueryClient();

export function useProductQuery(id: string | undefined) {
  return useQuery<Product>({
    queryKey: ['products', id],
    queryFn: () => fetch(`https://fakestoreapi.com/products/${id}`).then(res => res.json()),
  
  });
}
export function useProductsQuery()
{
  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: () => fetch(`https://fakestoreapi.com/products`).then(res => res.json()),
 });
}
         // getuser
export function useUser(id: number| undefined) {
return useQuery<FakeStoreCart>({
queryKey:['users',id] ,
queryFn : () =>fetch(`https://fakestoreapi.com/users/${id}`).then(res => res.json()),
 enabled: id !== undefined,
 });
}

export function useCreateUser() {
  return useMutation({
    mutationFn: (newUserData: any) =>
      fetch('https://fakestoreapi.com/users', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(newUserData),
      }).then((res) => {
        if (!res.ok) throw new Error('Failed to create user');
        return res.json();
      }),
    onSuccess: (data ) => {
       console.log("Response from server:", data);
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}
export function useUpdateUser() {
  return useMutation({
    mutationFn: ({ id, updatedData }: { id: number; updatedData: any }) =>
      fetch(`https://fakestoreapi.com/users/${id}`, { 
        method: 'PUT', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      }).then((res) => {
        if (!res.ok) throw new Error('Failed to update user');
        return res.json();
      }),
    onSuccess: (data, variables) => {
      console.log("Response from server:", data);
       queryClient.invalidateQueries({ queryKey: ['users', variables.id] });
    },
  });
}


export function useDeleteUser() {
  return useMutation({
    mutationFn: ( id : number ) =>
      fetch(`https://fakestoreapi.com/users/${id}`, { 
        method: 'DELETE', 
      }).then((res) => {
        if (!res.ok) throw new Error('Failed to update user');
        return res.json();
      }),
    onSuccess: (data,id ) => {
      console.log("Response from server:", data);
       queryClient.invalidateQueries({ queryKey: ['users', id] });
    },
  });
}
///////////////////////////////////////............................///////////////////////////////

export function useUserCartsQuery(userId: number | undefined) {
  return useQuery<FakeStoreCart[]>({
    queryKey: ['carts', 'user', userId],
    queryFn: () => fetch(`https://fakestoreapi.com/carts/user/${userId}`).then(res => res.json()),
    enabled: userId !== undefined,
  });
}

export function useCreateCart() {
  return useMutation({
    mutationFn: (data: { userId: number; date: string; products: FakeStoreCartProduct[] }) =>
      fetch('https://fakestoreapi.com/carts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).then(res => res.json()),
    onSuccess: (data ) => {
       console.log("Response from server:", data); 
       queryClient.invalidateQueries({ queryKey: ['carts'] });
      },
  });
}

export function useUpdateCart() {
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: { userId: number; date: string; products: FakeStoreCartProduct[] } }) =>
      fetch(`https://fakestoreapi.com/carts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).then((res) => {
        if (!res.ok) throw new Error('Failed to update user');
        return res.json();
      }),
    onSuccess: (data) =>
      {  console.log("Response from server:", data);
         queryClient.invalidateQueries({ queryKey: ['carts'] });
        },
  });
}

export function useDeleteCart() {
  return useMutation({
    mutationFn: (id: number) =>
      fetch(`https://fakestoreapi.com/carts/${id}`,
  
        {  method: 'DELETE' }).then(res => res.json()),
      
        onSuccess: (data ) => {
      console.log("Response from server:", data);
       queryClient.invalidateQueries({ queryKey: ['carts'] });
    },
  });
}