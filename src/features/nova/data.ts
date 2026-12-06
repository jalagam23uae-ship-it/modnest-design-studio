import { queryOptions } from '@tanstack/react-query';
import { catalogue } from './api.functions';
export const catalogueOptions=queryOptions({queryKey:['catalogue'],queryFn:()=>catalogue(),staleTime:60_000});
export function pageHead(title:string,description:string){return {meta:[{title:`${title} | NOVA Capsule Homes`},{name:'description',content:description},{property:'og:title',content:`${title} | NOVA Capsule Homes`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};}
