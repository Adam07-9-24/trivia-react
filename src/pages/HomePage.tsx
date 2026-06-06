import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { obtenerPreguntasTrivia } from "@/services/triviaService";
import type { TriviaQuestion } from "@/types/trivia";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function HomePage() {
  const [preguntas, setPreguntas] = useState<TriviaQuestion[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarPreguntas = async () => {
      try {
        const data = await obtenerPreguntasTrivia();
        setPreguntas(data);
      } catch {
        setError("No se pudieron cargar las preguntas.");
      } finally {
        setCargando(false);
      }
    };

    cargarPreguntas();
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 text-center">
          <Badge className="mb-4">Trivia Challenge</Badge>

          <h1 className="mb-5 text-4xl font-bold tracking-tight md:text-6xl">
            Pon a prueba tus conocimientos
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground md:text-lg">
            Aplicación desarrollada con React, Vite, React Router, Axios,
            Tailwind y Shadcn. Consume preguntas desde la API pública Open
            Trivia DB.
          </p>

          <Button asChild>
            <Link to="/entities">Ver listado completo</Link>
          </Button>
        </div>

        {cargando && (
          <div className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-40 w-full rounded-xl" />
            ))}
          </div>
        )}

        {error && (
          <p className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-center text-destructive">
            {error}
          </p>
        )}

        {!cargando && !error && (
          <div className="grid gap-4 md:grid-cols-2">
            {preguntas.slice(0, 4).map((pregunta, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="mb-2 flex flex-wrap gap-2">
                    <Badge variant="secondary">{pregunta.category}</Badge>
                    <Badge>{pregunta.difficulty}</Badge>
                  </div>

                  <CardTitle
                    dangerouslySetInnerHTML={{ __html: pregunta.question }}
                  />
                </CardHeader>

                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Respuesta correcta:
                  </p>
                  <p
                    className="font-semibold"
                    dangerouslySetInnerHTML={{
                      __html: pregunta.correct_answer,
                    }}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
