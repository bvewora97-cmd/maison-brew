"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { products, type Product } from "@/data/products";
type CartLine={slug:string;quantity:number};
type CartContextValue={lines:CartLine[];count:number;subtotal:number;add:(product:Product,quantity?:number)=>void;remove:(slug:string)=>void;setQuantity:(slug:string,quantity:number)=>void;clear:()=>void};
const CartContext=createContext<CartContextValue|null>(null);
export function CartProvider({children}:{children:ReactNode}){
 const [lines,setLines]=useState<CartLine[]>([]); const [ready,setReady]=useState(false);
 useEffect(()=>{try{const raw=localStorage.getItem("maison-brew-cart");if(raw)setLines(JSON.parse(raw) as CartLine[])}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)localStorage.setItem("maison-brew-cart",JSON.stringify(lines))},[lines,ready]);
 const value=useMemo<CartContextValue>(()=>({lines,count:lines.reduce((s,l)=>s+l.quantity,0),subtotal:lines.reduce((s,l)=>{const p=requireProduct(l.slug);return s+(p?.price??0)*l.quantity},0),add:(p,q=1)=>setLines(old=>{const found=old.find(l=>l.slug===p.slug);return found?old.map(l=>l.slug===p.slug?{...l,quantity:l.quantity+q}:l):[...old,{slug:p.slug,quantity:q}]}),remove:slug=>setLines(old=>old.filter(l=>l.slug!==slug)),setQuantity:(slug,quantity)=>setLines(old=>quantity<1?old.filter(l=>l.slug!==slug):old.map(l=>l.slug===slug?{...l,quantity}:l)),clear:()=>setLines([])}),[lines]);
 return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
function requireProduct(slug:string){return products.find((p)=>p.slug===slug)}
export function useCart(){const value=useContext(CartContext);if(!value)throw new Error("useCart must be used within CartProvider");return value}
