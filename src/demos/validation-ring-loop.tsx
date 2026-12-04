import { useEffect, useState } from 'react'

import { ValidationRing } from '@/components/validation-ring'
import type { RingStatus } from '@/lib/validation-ring'

// Rejoue l'attente puis le résultat en boucle, pour la démo et l'aperçu du catalogue.
export function ValidationRingLoop({ result = 'success', size }: { result?: Exclude<RingStatus, 'loading'>; size?: number }) {
  const [status, setStatus] = useState<RingStatus>('loading')
  useEffect(() => {
    const timer = setTimeout(() => setStatus(status === 'loading' ? result : 'loading'), status === 'loading' ? 1800 : 3000)
    return () => clearTimeout(timer)
  }, [status, result])
  return <ValidationRing status={status} size={size} />
}
