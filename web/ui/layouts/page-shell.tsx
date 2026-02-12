interface PageShellProps {
  children: React.ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-zinc-900 via-black to-zinc-900 text-white px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-semibold mb-2">Secure Documents</h1>
        <p className="text-zinc-400 mb-10">
          Generate temporary, one-time-use links for sensitive files.
        </p>
        {children}
      </div>
    </main>
  );
}
