import { apiFetch } from "@/lib/api";

export const dynamic = "force-dynamic";

async function getStatus(): Promise<string> {
  try {
    const data = await apiFetch<{ status: string }>("/health", { cache: "no-store" });
    return data.status;
  } catch {
    return "unreachable";
  }
}

export default async function Home() {
  const status = await getStatus();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-3xl font-semibold">Alfa</h1>
      <p>
        Backend status:{" "}
        <span className={status === "ok" ? "text-green-600" : "text-red-600"}>{status}</span>
      </p>
    </main>
  );
}
