import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-20 text-center">
        <span className="mb-4 rounded-full border px-4 py-1 text-sm">
          Trivia Challenge
        </span>

        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
          Pon a prueba tus conocimientos
        </h1>

        <p className="mb-8 max-w-2xl text-muted-foreground md:text-lg">
          Aplicación desarrollada con React, Vite, React Router, Axios y Shadcn.
          Consume preguntas desde la API pública Open Trivia DB.
        </p>

        <Button>Comenzar trivia</Button>
      </section>
    </main>
  );
}
