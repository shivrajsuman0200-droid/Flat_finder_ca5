"use client";
import { useEffect, useState } from "react";

type Props = {
  start: number;
};

export default function ListedAgo({ start }: Props) {
  const [minutes, setMinutes] = useState(start);

  useEffect(() => {
    const interval = setInterval(() => {
      setMinutes((current) => current + 1);
    }, 60_000);

    return () => clearInterval(interval);
  }, []);

  return <p className="ago">Listed {minutes} min ago</p>;
}
