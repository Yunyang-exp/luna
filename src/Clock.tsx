import { useEffect, useState } from "react";

export default function Clock() {
  const [time, setTime] = useState(currentTime);

  useEffect(() => {
    // Check every second, so the minute changes on time.
    const timer = setInterval(() => setTime(currentTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  return <span>{time}</span>;
}

// [] means the visitor's own language, so they get 3:07 PM or 15:07.
function currentTime() {
  return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
