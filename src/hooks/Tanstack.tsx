import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";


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
const {isPending ,error,data}=useQuery<Product[]>({
queryKey:['products'],
 queryFn: () => fetch('https://fakestoreapi.com/products')
 .then((res)=>res.json())
})

if (isPending) return 'Loading...';
if (error) return 'An error has occurred: ' + error.message;
if (data) return (
 <div>
    <h1>Products</h1>
    {data.map((product) => (
      <div key={product.id}>
        <h2>{product.title}</h2>
        <p>Price: ${product.price}</p>
        <img src={product.image} width="100" />
      </div>
    ))}
  </div>
)

}