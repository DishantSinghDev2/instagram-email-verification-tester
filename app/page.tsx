import { InstagramVerifier } from '@/components/instagram-verifier'

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Instagram Email Verification</h1>
          <p className="text-muted-foreground">Test social media verification flows</p>
        </div>

        <InstagramVerifier />

        <div className="text-center text-xs text-muted-foreground">
          <p>This is a demonstration tool for testing email verification flows.</p>
        </div>
      </div>
    </main>
  )
}
