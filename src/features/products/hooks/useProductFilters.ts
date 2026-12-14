import {useMemo,useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {categories,makes} from '@/data/site';
export function useProductFilters(){
 const [params,setParams]=useSearchParams();
 const [query,setQuery]=useState('');
 const category=params.get('category')||'all';
 const make=params.get('make')||'all';
 const setCategory=(v:string)=>{const next=new URLSearchParams(params);v==='all'?next.delete('category'):next.set('category',v);setParams(next)};
 const setMake=(v:string)=>{const next=new URLSearchParams(params);v==='all'?next.delete('make'):next.set('make',v);setParams(next)};
 const filtered=useMemo(()=>categories.filter(c=>{
 const text=`${c.title} ${c.description} ${c.items.join(' ')}`.toLowerCase();
 return (category==='all'||c.id===category)&&text.includes(query.trim().toLowerCase());
 }),[category,query]);
 return {category,setCategory,query,setQuery,make,setMake,filtered};
}
