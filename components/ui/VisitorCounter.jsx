"use client";

import { useEffect, useState } from "react";

export default function VisitorCounter() {
  const [count, setCount] = useState("0000000");

  useEffect(() => {
    fetch("https://api.countapi.xyz/hit/dreamnet-y2k/visits")
      .then((res) => res.json())
      .then((data) => {
        setCount(String(data.value).padStart(7, "0"));
      })
      .catch(() => {
        setCount("0000000");
      });
  }, []);

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-[15px] pixel-font text-white/80">
        VISITOR COUNT
      </span>

      <div className="visitor-counter text-xl md:text-2xl">
        {count}
      </div>
    </div>
  );
}