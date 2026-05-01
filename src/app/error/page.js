export default function ErrorPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-950 p-4 text-center">
      <div className="space-y-6">
        <h1 className="text-4xl font-bold text-white">Oops!</h1>
        <p className="text-zinc-400 max-w-md mx-auto">
          Something went wrong with your authentication request. Please check your credentials and try again.
        </p>
        <a
          href="/login"
          className="inline-block px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors border border-zinc-700"
        >
          Back to Login
        </a>
      </div>
    </main>
  )
}
