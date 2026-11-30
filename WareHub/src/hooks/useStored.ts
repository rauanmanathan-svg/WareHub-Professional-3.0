import {useState,useEffect} from 'react';
export function useStored<T>(key:string,initial:T){const [value,setValue]=useState<T>(()=>{try{const raw=localStorage.getItem(key);return raw?JSON.parse(raw) as T:initial}catch{return initial}});useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{console.warn('Хранилище недоступно')}},[key,value]);return [value,setValue] as const;}
