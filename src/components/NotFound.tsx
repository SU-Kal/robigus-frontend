
function NotFoundComponent() {

return (
  <div className="min-h-screen w-full flex items-center justify-center bg-slate-950 px-4">
    <div className="w-full max-w-md">
      <div className="rounded-2xl bg-white/95 px-8 py-10 text-center shadow-2xl border border-slate-200">
        <h1 className="text-6xl font-bold text-slate-900">404</h1>

        <h2 className="mt-4 text-3xl font-bold text-slate-900">
          Page not found
        </h2>

        <p className="mt-3 text-sm text-slate-500">
          The page you're looking for doesn't exist.
        </p>

        <a
          href="/"
          className="mt-8 inline-block w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
        >
          Go Home
        </a>

        <a
          href="/login"
          className="mt-3 inline-block text-sm font-medium text-blue-500 hover:text-blue-600"
        >
          Back to sign in
        </a>
      </div>

      <p className="mt-6 text-center text-xs text-slate-400">
        © OurCompanyNameHere
      </p>
    </div>
  </div>
);
}

export default NotFoundComponent