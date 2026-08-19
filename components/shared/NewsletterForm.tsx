'use client'

import { useState } from 'react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setStatus('loading')
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800))
    setStatus('success')
    setEmail('')
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-3 py-4">
        <div className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))]">
          ✓ Subscribed
        </div>
        <p className="font-sans text-sm text-[rgb(var(--text-secondary))] text-center">
          You&apos;ll receive the next issue of The Sovereignty Brief in your inbox.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <div className="flex-1">
        <Input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={status === 'loading'}
        />
      </div>
      <Button
        type="submit"
        variant="gold"
        size="md"
        disabled={status === 'loading'}
        className="whitespace-nowrap"
      >
        {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
      </Button>
    </form>
  )
}
