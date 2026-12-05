import { useEffect, useCallback, useRef } from 'react'
import type { PointerEvent, TouchEvent } from 'react'
import { LightboxOverlay } from './styles'

export interface ImageLightboxModalProps {
  isOpen: boolean
  photos: string[]
  currentIndex: number
  onClose: () => void
  onSelectIndex: (index: number) => void
}

const SWIPE_THRESHOLD_PX = 40

export function ImageLightboxModal({
  isOpen,
  photos,
  currentIndex,
  onClose,
  onSelectIndex,
}: ImageLightboxModalProps) {
  const dragStartXRef = useRef<number | null>(null)
  const pointerIdRef = useRef<number | null>(null)
  const wasDraggingRef = useRef(false)

  const handlePrev = useCallback(() => {
    onSelectIndex((currentIndex - 1 + photos.length) % photos.length)
  }, [currentIndex, photos.length, onSelectIndex])

  const handleNext = useCallback(() => {
    onSelectIndex((currentIndex + 1) % photos.length)
  }, [currentIndex, photos.length, onSelectIndex])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowLeft') {
        handlePrev()
      } else if (e.key === 'ArrowRight') {
        handleNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose, handlePrev, handleNext])

  if (!isOpen || photos.length === 0) return null

  const currentPhoto = photos[currentIndex] || photos[0]

  const startDrag = (clientX: number) => {
    dragStartXRef.current = clientX
    wasDraggingRef.current = false
  }

  const finishDrag = (clientX: number, fromPointer: boolean) => {
    if (dragStartXRef.current === null) return
    const deltaX = clientX - dragStartXRef.current
    dragStartXRef.current = null

    if (Math.abs(deltaX) > SWIPE_THRESHOLD_PX) {
      if (fromPointer) {
        wasDraggingRef.current = true
        window.setTimeout(() => {
          wasDraggingRef.current = false
        }, 0)
      }
      if (deltaX < 0) {
        handleNext()
      } else {
        handlePrev()
      }
    }
  }

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    pointerIdRef.current = e.pointerId
    startDrag(e.clientX)
    if (typeof e.currentTarget.setPointerCapture === 'function') {
      try {
        e.currentTarget.setPointerCapture(e.pointerId)
      } catch {
        // Ignora se o elemento não suportar capture no ambiente de teste
      }
    }
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId || dragStartXRef.current === null) return
    if (Math.abs(e.clientX - dragStartXRef.current) > 8) {
      wasDraggingRef.current = true
    }
  }

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return
    finishDrag(e.clientX, true)
    if (
      typeof e.currentTarget.hasPointerCapture === 'function' &&
      e.currentTarget.hasPointerCapture(e.pointerId)
    ) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    pointerIdRef.current = null
  }

  const handlePointerCancel = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return
    finishDrag(e.clientX, true)
    if (
      typeof e.currentTarget.hasPointerCapture === 'function' &&
      e.currentTarget.hasPointerCapture(e.pointerId)
    ) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    pointerIdRef.current = null
  }

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      startDrag(e.touches[0].clientX)
    }
  }

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (e.changedTouches.length > 0) {
      finishDrag(e.changedTouches[0].clientX, false)
    }
  }

  const handleOverlayClick = () => {
    if (wasDraggingRef.current) {
      wasDraggingRef.current = false
      return
    }
    onClose()
  }

  return (
    <LightboxOverlay
      $active={isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Visualizador de Fotos"
      onClick={handleOverlayClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <button
        type="button"
        className="lightbox-close"
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
        aria-label="Fechar visualizador"
        data-testid="lightbox-close"
      >
        &times;
      </button>

      <div
        className="lightbox-content"
        onClick={(e) => e.stopPropagation()}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        <button
          type="button"
          className="lightbox-btn prev"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation()
            handlePrev()
          }}
          aria-label="Foto anterior"
          data-testid="lightbox-prev"
        >
          &#10094;
        </button>

        <img
          src={currentPhoto}
          alt={`Foto expandida ${currentIndex + 1} de ${photos.length}`}
          data-testid="lightbox-current-image"
          draggable={false}
          onClick={(e) => e.stopPropagation()}
        />

        <button
          type="button"
          className="lightbox-btn next"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation()
            handleNext()
          }}
          aria-label="Próxima foto"
          data-testid="lightbox-next"
        >
          &#10095;
        </button>
      </div>

      <div
        className="lightbox-counter"
        data-testid="lightbox-counter"
        onClick={(e) => e.stopPropagation()}
      >
        {currentIndex + 1} / {photos.length}
      </div>
    </LightboxOverlay>
  )
}
