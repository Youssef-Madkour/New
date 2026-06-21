import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";


interface Product{
id: number;
title: string;
price: number;
description: string;
category: string;
image: string;
}

const queryClient = new QueryClient();

export default function App(){
return (
<QueryClientProvider client={queryClient}>
  <Example/>
</QueryClientProvider>
  );
}


function Example()
{
const { id } = useParams<{ id: string }>();
const {isPending ,error, data : product}=useQuery<Product>({
queryKey:['products',id],
 queryFn: () => fetch('https://fakestoreapi.com/products/${id}')
 .then((res)=>res.json()),

})

if (isPending) return 'Loading...';
if (error) return 'An error has occurred: ' + error.message;
if (product) return (
 <div>
    <h1>Products</h1>
        <h2>{product.title}</h2>
        <p>Price: ${product.price}</p>
        <img src={product.image} width="100" />
      </div>
)

}