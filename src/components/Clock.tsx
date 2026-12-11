"use client";

import { useEffect, useState } from "react";

const nairobiTime = () =>
  new Date().toLocaleTimeString("en-GB", {
    timeZone: "Africa/Nairobi",
    hour: "2-digit",
    minute: "2-digit",
  });

/** Live Nairobi time. Renders plain "EAT" on the server so the HTML never mismatches. */
export default function Clock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(nairobiTime());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return <>{time ? `EAT · ${time}` : "EAT"}</>;
}
