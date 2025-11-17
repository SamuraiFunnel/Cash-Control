import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Cash Control
          </h1>
          <p className="text-xl text-gray-600">
            Gestisci il tuo denaro in modo intelligente
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link
            href="/gestione-denaro"
            className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow"
          >
            <div className="text-4xl mb-4">💰</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Gestione Denaro
            </h2>
            <p className="text-gray-600">
              Monitora entrate e spese, ripartisci il budget secondo le tue priorità
            </p>
          </Link>

          <div className="bg-white rounded-lg shadow-lg p-8 opacity-50 cursor-not-allowed">
            <div className="text-4xl mb-4">🎯</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Goal Setter
            </h2>
            <p className="text-gray-600">
              Definisci e raggiungi i tuoi obiettivi finanziari
            </p>
            <span className="text-sm text-gray-500 mt-2 block">In arrivo</span>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 opacity-50 cursor-not-allowed">
            <div className="text-4xl mb-4">📊</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Gestione Debiti
            </h2>
            <p className="text-gray-600">
              Tieni traccia e pianifica il pagamento dei debiti
            </p>
            <span className="text-sm text-gray-500 mt-2 block">In arrivo</span>
          </div>
        </div>
      </div>
    </main>
  )
}
