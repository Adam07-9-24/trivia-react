import { useEffect, useState } from "react";
import { toast } from "sonner";
import { obtenerPreguntasTrivia } from "@/services/triviaService";
import type { TriviaQuestion } from "@/types/trivia";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const FAVORITOS_KEY = "trivia_favoritos";

export default function EntitiesPage() {
  const [preguntas, setPreguntas] = useState<TriviaQuestion[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [favoritos, setFavoritos] = useState<string[]>(() => {
    const favoritosGuardados = localStorage.getItem(FAVORITOS_KEY);

    if (favoritosGuardados) {
      return JSON.parse(favoritosGuardados);
    }

    return [];
  });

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

  const alternarFavorito = (pregunta: string) => {
    const esFavorito = favoritos.includes(pregunta);

    const favoritosActualizados = esFavorito
      ? favoritos.filter((favorito) => favorito !== pregunta)
      : [...favoritos, pregunta];

    setFavoritos(favoritosActualizados);
    localStorage.setItem(FAVORITOS_KEY, JSON.stringify(favoritosActualizados));

    if (esFavorito) {
      toast.warning("Pregunta eliminada de favoritos");
      return;
    }

    toast.success("Pregunta agregada a favoritos");
  };

  return (
    <main className="min-h-screen bg-background px-6 py-10 text-foreground">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8">
          <Badge className="mb-3">Entities</Badge>

          <h1 className="text-3xl font-bold">Listado de preguntas</h1>

          <p className="mt-2 text-muted-foreground">
            Esta ruta muestra entidades obtenidas desde la API pública,
            renderizando propiedades como categoría, dificultad, tipo y
            pregunta.
          </p>
        </div>

        {cargando && (
          <div className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-48 w-full rounded-xl" />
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
            {preguntas.map((pregunta, index) => {
              const esFavorito = favoritos.includes(pregunta.question);

              return (
                <Card key={index}>
                  <CardHeader>
                    <div className="mb-2 flex flex-wrap gap-2">
                      <Badge
                        variant="secondary"
                        dangerouslySetInnerHTML={{
                          __html: pregunta.category,
                        }}
                      />
                      <Badge>{pregunta.difficulty}</Badge>
                      <Badge variant="outline">{pregunta.type}</Badge>
                    </div>

                    <CardTitle
                      className="text-lg"
                      dangerouslySetInnerHTML={{ __html: pregunta.question }}
                    />
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Respuesta correcta
                      </p>

                      <p
                        className="font-semibold"
                        dangerouslySetInnerHTML={{
                          __html: pregunta.correct_answer,
                        }}
                      />
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground">
                        Respuestas incorrectas
                      </p>

                      <ul className="mt-1 list-inside list-disc text-sm">
                        {pregunta.incorrect_answers.map((respuesta, i) => (
                          <li
                            key={i}
                            dangerouslySetInnerHTML={{ __html: respuesta }}
                          />
                        ))}
                      </ul>
                    </div>

                    <Button
                      type="button"
                      variant={esFavorito ? "secondary" : "default"}
                      onClick={() => alternarFavorito(pregunta.question)}
                    >
                      {esFavorito
                        ? "Quitar de favoritos"
                        : "Agregar a favoritos"}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
