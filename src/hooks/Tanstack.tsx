import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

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
const {isPending ,error,data}=useQuery({
queryKey:['post'],
 queryFn: () => fetch('https://fakestoreapi.com')
 .then((res)=>res.json())
})

if (isPending) return 'Loading...';
if (error) return 'An error has occurred: ' + error.message;
if (data) return (
  <div>
    {JSON.stringify(data)}
  </div>
)
}