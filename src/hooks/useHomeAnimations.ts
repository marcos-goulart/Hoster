import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useHomeAnimations(containerRef: RefObject<HTMLDivElement | null>, hotelsCount = 0) {
  useLayoutEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const isAppReady = Boolean(
      (window as unknown as { __hosterAppReady?: boolean }).__hosterAppReady,
    )

    let bannerPlayed = false
    const playBannerEntrance = () => {
      if (bannerPlayed) return
      bannerPlayed = true

      const bannerTexts = container.querySelectorAll<HTMLElement>('.background-banner .text-reveal')
      const bannerCard = container.querySelectorAll<HTMLElement>('.background-banner .card-reveal')

      if (bannerTexts.length > 0) {
        gsap.fromTo(
          bannerTexts,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform,opacity',
          },
        )
      }

      if (bannerCard.length > 0) {
        gsap.fromTo(
          bannerCard,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            delay: 0.18,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform,opacity',
          },
        )
      }
    }

    const ctx = gsap.context(() => {
      // Hero / Banner: aguarda #initial-loader sair no F5 ou anima imediatamente em navegações SPA
      const bannerElements = container.querySelectorAll<HTMLElement>(
        '.background-banner .text-reveal, .background-banner .card-reveal',
      )

      if (isAppReady) {
        playBannerEntrance()
      } else if (bannerElements.length > 0) {
        gsap.set(bannerElements, { opacity: 0 })
      }

      // 1. Revelação dos Cards/Divs Containers estáticos abaixo do Banner
      const revealContainers = gsap.utils
        .toArray<HTMLElement>('.card-reveal')
        .filter((el) => !el.closest('.background-banner') && !el.closest('#destaques, #promocoes'))

      revealContainers.forEach((card) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 35,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 75%',
              once: true,
              toggleActions: 'play none none none',
            },
          },
        )
      })

      // 2. Animação de Texto/Títulos estáticos abaixo do Banner
      const textElements = gsap.utils
        .toArray<HTMLElement>('.text-reveal')
        .filter((el) => !el.closest('.background-banner') && !el.closest('#destaques, #promocoes'))

      textElements.forEach((el) => {
        gsap.fromTo(
          el,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.15,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              once: true,
              toggleActions: 'play none none none',
            },
          },
        )
      })

      // 3. Estrelas de Avaliação (Entrada sequencial limpa)
      const starContainers = gsap.utils.toArray<HTMLElement>('.stars-reveal')
      starContainers.forEach((starContainer) => {
        const stars = starContainer.querySelectorAll('.star')
        gsap.fromTo(
          stars,
          {
            opacity: 0,
            scale: 0.3,
          },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.12,
            ease: 'back.out(1.5)',
            force3D: true,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: starContainer,
              start: 'top 75%',
              once: true,
              toggleActions: 'play none none none',
            },
          },
        )
      })

      // 4. Parallax Estável (Apenas move o transform da imagem, sem afetar o container)
      const parallaxImages = gsap.utils.toArray<HTMLElement>('.parallax-img')
      parallaxImages.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: img.parentElement || img,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.3,
            },
          },
        )
      })
    }, container)

    const handleAppReady = () => {
      playBannerEntrance()
    }

    if (!isAppReady) {
      window.addEventListener('hoster:app-ready', handleAppReady, { once: true })
    }

    return () => {
      window.removeEventListener('hoster:app-ready', handleAppReady)
      ctx.revert()
    }
  }, [containerRef])

  // Contexto dedicado para os cards dinâmicos de hotéis (#destaques e #promocoes) após fetch da API
  useLayoutEffect(() => {
    if (!containerRef.current || hotelsCount <= 0) return

    const container = containerRef.current
    const ctx = gsap.context(() => {
      const sections = ['#destaques', '#promocoes']

      sections.forEach((selector) => {
        const sectionEl = container.querySelector<HTMLElement>(selector)
        if (!sectionEl) return

        const cards = sectionEl.querySelectorAll<HTMLElement>('.card-reveal')
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            {
              opacity: 0,
              y: 35,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.14,
              ease: 'power3.out',
              force3D: true,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: sectionEl,
                start: 'top 78%',
                once: true,
                toggleActions: 'play none none none',
              },
            },
          )
        }

        const texts = sectionEl.querySelectorAll<HTMLElement>('.text-reveal')
        texts.forEach((el) => {
          gsap.fromTo(
            el,
            {
              opacity: 0,
              y: 20,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: 0.15,
              ease: 'power3.out',
              force3D: true,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: 'top 95%',
                once: true,
                toggleActions: 'play none none none',
              },
            },
          )
        })
      })
    }, container)

    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => ctx.revert()
  }, [containerRef, hotelsCount])
}
