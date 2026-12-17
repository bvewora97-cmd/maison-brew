import type {Metadata} from "next";import {CartView} from "@/components/CartView";
export const metadata:Metadata={title:"Your bag",description:"Review your MAISON BREW concept coffee selection."};
export default function Cart(){return <section className="cart-page section-pad"><p className="eyebrow">MAISON BREW / YOUR SELECTION</p><h1>Your <em>bag.</em></h1><CartView/></section>}
