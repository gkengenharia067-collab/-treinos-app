import { Mail, MessageCircle } from 'lucide-react'

const EMAIL = (import.meta.env.VITE_SUPORTE_EMAIL as string | undefined)?.trim() || 'suporte@treinaplus.app'
const WHATSAPP = (import.meta.env.VITE_SUPORTE_WHATSAPP as string | undefined)?.trim() || ''

function whatsappUrl() {
  const digits = WHATSAPP.replace(/\D/g, '')
  if (!digits) return 'https://wa.me/5500000000000'
  return `https://wa.me/${digits}`
}

export function SupportLinks({ className }: { className?: string }) {
  return (
    <div className={className}>
      <a
        href={`mailto:${EMAIL}?subject=Suporte%20Treina%2B`}
        className="inline-flex items-center gap-2 text-sm text-primary underline-offset-4 hover:underline"
      >
        <Mail className="h-4 w-4" /> E-mail
      </a>
      <span className="mx-2 text-muted-foreground">?</span>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 text-sm text-primary underline-offset-4 hover:underline"
      >
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
    </div>
  )
}

export function SupportFloatingButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com suporte no WhatsApp"
      title="Falar com suporte"
      className="fixed bottom-20 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 md:bottom-6"
    >
      <MessageCircle className="h-5 w-5" />
    </a>
  )
}
