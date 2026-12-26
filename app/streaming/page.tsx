
import { Suspense } from "react";

async function SlowComponent() {
  await new Promise((resolve) => {
    setTimeout(resolve, 3000);
  });

  return (
    <h2>Content Loaded Successfully!</h2>
  );
}

export default function StreamingPage() {
  return (
    <main>
      <h1>Streaming Example</h1>

      <Suspense fallback={<p>Loading...</p>}>
        <SlowComponent />
      </Suspense>
    </main>
  );
}
