import { useEffect, useState, useRef } from 'react'
import clsx from 'clsx'
import { primaryButton, secondaryButton } from '../lib/ui'

interface UpdatePromptProps {
  needRefresh: boolean
  updateServiceWorker: (reloadPage: boolean) => void
  offlineReady: boolean
}

export default function UpdatePrompt({ needRefresh, updateServiceWorker, offlineReady }: UpdatePromptProps) {
  const [showOfflineReady, setShowOfflineReady] = useState(false)
  const [showUpdate, setShowUpdate] = useState(false)
  const hasShownOfflineReady = useRef(false)

  useEffect(() => {
    if (offlineReady && !hasShownOfflineReady.current) {
      hasShownOfflineReady.current = true
      const timer = setTimeout(() => {
        setShowOfflineReady(true)
        const hideTimer = setTimeout(() => setShowOfflineReady(false), 4000)
        return () => clearTimeout(hideTimer)
      }, 0)
      return () => clearTimeout(timer)
    }
  }, [offlineReady])

  useEffect(() => {
    if (needRefresh) {
      const timer = setTimeout(() => setShowUpdate(true), 0)
      return () => clearTimeout(timer)
    }
  }, [needRefresh])

  if (!showUpdate && !showOfflineReady) return null

  return (
    <>
      {showOfflineReady && (
        <div
          role="status"
          aria-live="polite"
          className="lacquer fixed bottom-20 left-4 right-4 md:left-auto md:right-4 md:bottom-4 md:w-[320px] z-50 rounded-xl border border-gold/30 px-4 py-3 animate-rise shadow-xl"
        >
          <p className="text-porcelain text-sm text-center">The academy now works offline.</p>
        </div>
      )}
      {showUpdate && (
        <div
          role="alert"
          aria-live="assertive"
          className="lacquer fixed bottom-20 left-4 right-4 md:left-auto md:right-4 md:bottom-4 md:w-[320px] z-50 rounded-xl border border-gold/30 px-4 py-3 animate-rise shadow-xl"
        >
          <p className="text-porcelain text-sm mb-3 text-center">A new version of the academy is ready.</p>
          <div className="flex gap-2">
            <button
              onClick={() => updateServiceWorker(true)}
              className={clsx(primaryButton, 'flex-1')}
            >
              Update now
            </button>
            <button
              onClick={() => setShowUpdate(false)}
              className={clsx(secondaryButton, 'flex-1')}
            >
              Later
            </button>
          </div>
        </div>
      )}
    </>
  )
}