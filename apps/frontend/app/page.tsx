"use client"
import Image from "next/image";
import { Register } from "@/components/Register";
export default function Home() {
  return (
    <div className="w-full px-60 h-screen flex justify-center items-center">
        <Register/>
    </div>
  );
}
