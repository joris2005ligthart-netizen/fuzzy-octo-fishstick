export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="mb-6 text-gradient">Choconnect</h1>
        <p className="mb-4 text-2xl text-chocolate-700">
          Waardering geproefd
        </p>
        <p className="text-lg text-muted-foreground">
          Premium chocolade geschenken voor bedrijven
        </p>
        <div className="mt-8 rounded-lg bg-chocolate-50 p-8">
          <h2 className="mb-4 text-xl font-semibold text-chocolate-800">
            Project Geïnitialiseerd
          </h2>
          <p className="text-chocolate-600">
            De Choconnect website is klaar voor ontwikkeling.
          </p>
          <p className="mt-2 text-sm text-chocolate-500">
            Volg de 30-day roadmap om te beginnen met bouwen.
          </p>
        </div>
      </div>
    </main>
  )
}
