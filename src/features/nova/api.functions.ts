import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { getRequest } from '@tanstack/react-start/server';
import type { Database, Json } from '@/integrations/supabase/types';
export const catalogue = createServerFn({method:'GET'}).handler(async () => {
 const url=process.env['SUPABASE_URL']; const key=process.env['SUPABASE_PUBLISHABLE_KEY']; if(!url||!key) throw new Error('Catalogue is temporarily unavailable.');
 const client=createClient<Database>(url,key,{auth:{persistSession:false},global:{fetch:(input,init)=>{const h=new Headers(init?.headers);if(h.get('Authorization')===`Bearer ${key}`)h.delete('Authorization');h.set('apikey',key);return fetch(input,{...init,headers:h});}}});
 const [products,settings]=await Promise.all([client.from('products').select('*').eq('published',true).order('created_at'),client.from('site_settings').select('*').eq('id','main').single()]); if(products.error||settings.error)throw new Error('Could not load the catalogue. Please try again.'); return {products:products.data,settings:settings.data};
});
export const enquirySchema=z.object({name:z.string().trim().min(2).max(100),email:z.email().max(255),phone:z.string().trim().min(5).max(30),country:z.string().trim().min(2).max(80),city:z.string().trim().min(2).max(80),model:z.string().max(80),units:z.number().int().min(1).max(1000),requirements:z.string().max(4000),consent:z.literal(true),configuration:z.record(z.string(),z.union([z.string().max(500),z.array(z.string().max(100)).max(30)])).nullable(),website:z.string().max(0)});
export const submitEnquiry=createServerFn({method:'POST'}).inputValidator((v:unknown)=>enquirySchema.parse(v)).handler(async({data})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const bearer=getRequest().headers.get('authorization')?.replace(/^Bearer /,''); let userId:string|null=null; if(bearer){const {data:user,error}=await supabaseAdmin.auth.getUser(bearer);if(error)throw new Error('Your session expired. Please sign in again.');userId=user.user?.id??null;}
 const {website: _website,...fields}=data; const {data:row,error}=await supabaseAdmin.from('enquiries').insert({...fields,user_id:userId,configuration:fields.configuration as Json}).select('id').single(); if(error)throw new Error('Your enquiry could not be saved. Please try again.');return {id:row.id};
});
