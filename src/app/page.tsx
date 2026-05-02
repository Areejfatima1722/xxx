"use client";
import { useState } from "react";

type PageType = "home" | "accounts" | "transactions" | "loans" | "contact";

export default function Page(){
  const [page,setPage]=useState<PageType>("home");

  const img: Record<PageType,string>={
    home:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
    accounts:"https://images.unsplash.com/photo-1554224155-6726b3ff858f",
    transactions:"https://images.unsplash.com/photo-1554224154-26032fced8bd",
    loans:"https://images.unsplash.com/photo-1563013544-824ae1b704d3",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  return(
    <div className="min-h-screen flex flex-col bg-blue-100">
      <nav className="flex justify-between p-4 bg-blue-600 text-white">
        <h1>Bank</h1>
        <div className="flex gap-6">
          {(["home","accounts","transactions","loans","contact"] as PageType[]).map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-blue-600 text-white mt-auto">© 2026</footer>
    </div>
  );
}cd