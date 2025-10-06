export function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="container mx-auto flex flex-col items-center justify-between px-4 md:flex-row md:px-6">
        <p className="font-semibold text-muted-foreground">
          Estrategia, Diseño y Conversión Digital.
        </p>
        <p className="mt-4 text-sm text-muted-foreground md:mt-0">
          © {new Date().getFullYear()} ADAM Gráfica. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
