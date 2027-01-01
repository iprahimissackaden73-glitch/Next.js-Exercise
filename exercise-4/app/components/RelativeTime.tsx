
"use client";

import { useEffect, useState } from "react";

interface RelativeTimeProps {
  date: string;
}

export default function RelativeTime({ date }: RelativeTimeProps) {
  const [relativeTime, setRelativeTime] = useState("Just now");

  useEffect(() => {
    const updateRelativeTime = () => {
      const timestamp = new Date(date).getTime();

      if (Number.isNaN(timestamp)) {
        setRelativeTime("Unknown time");
        return;
      }

      const seconds = Math.max(
        0,
        Math.floor((Date.now() - timestamp) / 1000)
      );

      if (seconds < 60) {
        setRelativeTime("Just now");
      } else if (seconds < 3600) {
        const minutes = Math.floor(seconds / 60);
        setRelativeTime(`${minutes} minute${minutes === 1 ? "" : "s"} ago`);
      } else if (seconds < 86400) {
        const hours = Math.floor(seconds / 3600);
        setRelativeTime(`${hours} hour${hours === 1 ? "" : "s"} ago`);
      } else if (seconds < 604800) {
        const days = Math.floor(seconds / 86400);
        setRelativeTime(`${days} day${days === 1 ? "" : "s"} ago`);
      } else {
        setRelativeTime(
          new Date(timestamp).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        );
      }
    };

    updateRelativeTime();

    const interval = setInterval(updateRelativeTime, 60_000);

    return () => clearInterval(interval);
  }, [date]);

  return (
    <time dateTime={date} title={new Date(date).toLocaleString()}>
      {relativeTime}
    </time>
  );
}
