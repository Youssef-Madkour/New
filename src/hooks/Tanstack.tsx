import { QueryClient , useQuery } from "@tanstack/react-query";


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