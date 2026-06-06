import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import HomePage from "@/pages/HomePage";
import EntitiesPage from "@/pages/EntitiesPage";
import { Button } from "@/components/ui/button";

function App() {
  return (
    <BrowserRouter>
      <header className="border-b bg-background">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-xl font-bold">
            Trivia React
          </Link>

          <div className="flex gap-3">
            <Button asChild variant="ghost">
              <Link to="/">Home</Link>
            </Button>

            <Button asChild>
              <Link to="/entities">Entities</Link>
            </Button>
          </div>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/entities" element={<EntitiesPage />} />
      </Routes>

      <Toaster position="top-right" richColors />
    </BrowserRouter>
  );
}

export default App;
