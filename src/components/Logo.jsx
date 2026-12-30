"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export const Map2CloseLogo = ({ className }) => {
  return (
    <Link href="/" className={cn("flex items-center gap-2 group", className)}>
      <div className="relative h-8 w-40">
        <Image 
          src="/logo-white.png"
          alt="Map2Close® logo"
          fill
          className="object-contain"
          priority
        />
      </div>
    </Link>
  );
}

export default Map2CloseLogo;
