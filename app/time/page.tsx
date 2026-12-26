
import { connection } from "next/server";
import { Suspense } from "react";

async function CurrentTime() {
  await connection();

  const currentTime = new Date().toLocaleTimeString();

  return <p>Current Time: {currentTime}</p>;
}

export default function TimePage() {
  return (
    <main>
      <h1>Server Rendering Time</h1>

      <Suspense fallback={<p>Loading time...</p>}>
        <CurrentTime />
      </Suspense>
    </main>
  );
}
