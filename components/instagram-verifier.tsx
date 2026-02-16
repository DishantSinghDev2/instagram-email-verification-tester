'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Copy, Mail } from 'lucide-react'

const DEMO_DOMAINS = [
  'areureally.info',
  'ditapi.info',
  'ditcloud.info',
  'ditdrive.info',
  'ditgame.info',
  'ditlearn.info',
  'ditpay.info',
  'ditplay.info',
  'ditube.info',
  'junkstopper.info',
]

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString()
const getRandomDomain = () => DEMO_DOMAINS[Math.floor(Math.random() * DEMO_DOMAINS.length)]

export function InstagramVerifier() {
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState<string | null>(null)
  const [demoEmail, setDemoEmail] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleSendCode = () => {
    if (!email) {
      alert('Please enter an email address')
      return
    }

    const newOtp = generateOTP()
    const newDemoEmail = `noreply@${getRandomDomain()}`

    setOtp(newOtp)
    setDemoEmail(newDemoEmail)
    setCopied(false)
  }

  const handleCopyOTP = () => {
    if (otp) {
      navigator.clipboard.writeText(otp)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="space-y-4">
        {/* Input Section */}
        <div>
          <label className="block text-sm font-medium mb-2">Email Address</label>
          <Input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendCode()}
          />
        </div>

        {/* Send Button */}
        <Button onClick={handleSendCode} className="w-full" size="lg">
          <Mail className="w-4 h-4 mr-2" />
          Send Instagram Code
        </Button>

        {/* OTP Display */}
        {otp && (
          <Card className="p-6 space-y-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Your Instagram verification code:</p>
              <div className="relative">
                <div className="text-4xl font-bold tracking-widest text-center select-all">
                  {otp}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopyOTP}
                  className="absolute right-0 top-1/2 -translate-y-1/2"
                  title="Copy OTP"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              {copied && <p className="text-xs text-green-600 mt-2">Copied!</p>}
            </div>

            {/* Fake Email Preview */}
            <div className="border-t pt-4 space-y-3">
              <p className="text-sm font-medium">Email Preview:</p>
              <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg space-y-2 text-sm">
                <div className="flex gap-2">
                  <span className="text-muted-foreground">From:</span>
                  <span>{demoEmail}</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-muted-foreground">To:</span>
                  <span>{email}</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-muted-foreground">Subject:</span>
                  <span>Your Instagram verification code</span>
                </div>
                <div className="border-t pt-3 mt-3">
                  <p className="text-muted-foreground mb-2">Your Instagram code:</p>
                  <div className="text-2xl font-bold tracking-widest text-center py-2">
                    {otp}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Help Section */}
        {otp && (
          <Card className="p-4 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-900 dark:text-blue-100 mb-3">
              Need a working inbox for Instagram verification?
            </p>
            <Button
              asChild
              variant="outline"
              className="w-full bg-white dark:bg-slate-900"
            >
              <a
                href="https://www.freecustom.email/temp-mail-for-instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                Temp Mail for Instagram →
              </a>
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}
