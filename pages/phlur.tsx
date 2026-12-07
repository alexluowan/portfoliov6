// pages/phlur.tsx
'use client'

import {useEffect, useRef, useState} from 'react'
import {motion} from 'framer-motion'
import Lenis from '@studio-freight/lenis'
import AnimatedSection from '@/components/AnimatedSection'
import {heroAnimation, fadeInUp} from '@/animations/animationVariants'
import Image from 'next/image'
import Link from 'next/link'
import ShareMeta from '@/components/projects/ShareMeta'

export default function PhlurCaseStudy() {
    const mainRef = useRef<HTMLDivElement>(null)
    const [scrollY, setScrollY] = useState<number>(0)
    const [isHovered, setIsHovered] = useState(false)

    useEffect(() => {
        const currentRef = mainRef.current
        if (!currentRef) return

        const handleScroll = () => {
            const scrollPosition =
                window.innerWidth < 768 ? window.scrollY : (currentRef?.scrollTop || 0)
            setScrollY(scrollPosition)
        }

        const addScrollListener = () => {
            if (window.innerWidth < 768) {
                window.addEventListener('scroll', handleScroll)
                if (currentRef) {
                    currentRef.removeEventListener('scroll', handleScroll)
                }
            } else {
                if (currentRef) {
                    currentRef.addEventListener('scroll', handleScroll)
                }
                window.removeEventListener('scroll', handleScroll)
            }
        }

        addScrollListener()

        const handleResize = () => {
            addScrollListener()
        }

        window.addEventListener('resize', handleResize)

        return () => {
            if (currentRef) {
                currentRef.removeEventListener('scroll', handleScroll)
            }
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('resize', handleResize)
        }
    }, [])

    useEffect(() => {
        sessionStorage.setItem('lastVisitedCaseStudy', 'phlur')
    }, [])

    useEffect(() => {
        if (!mainRef.current) return
        const mq = window.matchMedia('(min-width: 1200px)')
        let lenis: Lenis | null = null
        let rafId: number | null = null
        function initLenis() {
            if (!mainRef.current) return
            lenis = new Lenis({wrapper: mainRef.current, smoothWheel: true})
            function raf(time: number) {
                lenis!.raf(time)
                rafId = requestAnimationFrame(raf)
            }
            rafId = requestAnimationFrame(raf)
        }
        function destroyLenis() {
            if (rafId) cancelAnimationFrame(rafId)
            rafId = null
            lenis?.destroy()
            lenis = null
        }
        function handleChange() {
            if (mq.matches) {
                if (!lenis) initLenis()
            } else {
                destroyLenis()
            }
        }
        handleChange()
        mq.addEventListener('change', handleChange)
        return () => {
            mq.removeEventListener('change', handleChange)
            destroyLenis()
        }
    }, [])

    const sidebarOpacity = isHovered ? 1 : Math.max(0.4, 1 - scrollY / 400)
    const oneLiner = 'Membership module, product page and Amazon brand design. Freelance, 2024–2025'
    const result = '12% lift in membership attachments'

    return (
        <div className="flex flex-col gap-x-4 px-4 md:flex-row md:h-screen md:overflow-hidden max-w-[1800px] mx-auto">
            <ShareMeta
                title="Phlur"
                description="Membership module, product page and Amazon brand design for Phlur."
                path="/phlur"
                image="/project-covers/phlurthumbnail.png"
                imageAlt="Phlur Amazon brand store module"
                width={2000}
                height={1000}
            />
            <aside
                className="hidden md:flex w-full shrink-0 pt-4 md:sticky md:top-0 md:h-svh md:w-[320px] md:py-4 flex-col transition-opacity duration-200 ease-out"
                style={{opacity: sidebarOpacity}}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <Link href="/" className="w-fit text-[14px] leading-[18px] text-[#575757] font-[350] hover:text-[#F25410] transition-colors duration-200 ease-in-out hover-target-small">
                    ← Back
                </Link>
                <div className="flex flex-col gap-y-4 pt-6">
                    <h1>Phlur</h1>
                    <p className="text-[#5e5e5d]">{oneLiner}</p>
                    <p className="caption text-[#5e5e5d]">{result}</p>
                </div>
            </aside>

            <main
                ref={mainRef}
                className="w-full md:overflow-y-auto overflow-hidden relative pt-4 pb-16 scrollbar-hidden"
            >
                <div className="flex flex-col md:hidden pt-4 pb-8 max-w-[768px] mx-auto w-full">
                    <Link href="/" className="w-fit text-[14px] leading-[18px] text-[#575757] font-[350] hover:text-[#F25410] transition-colors duration-200 ease-in-out hover-target-small">
                        ← Back
                    </Link>
                    <h1 className="mt-4">Phlur</h1>
                    <p className="text-[#5e5e5d] mt-2">{oneLiner}</p>
                    <p className="caption text-[#5e5e5d] mt-2">{result}</p>
                </div>

                <div className="flex flex-col gap-y-[3rem]">
                    <motion.div
                        variants={heroAnimation}
                        initial="hidden"
                        animate="visible"
                    >
                        <Figure
                            src="/work/phlur/amazon-module-hero.png"
                            alt="Phlur Amazon brand store module: Phlur creates scents for the present tense"
                            width={2000}
                            height={1000}
                            label="Amazon brand store"
                            priority
                        />
                    </motion.div>

                    <AnimatedSection variants={fadeInUp}>
                        <Figure
                            src="/work/phlur/amazon-module-variant-2.png"
                            alt="Phlur Amazon brand store module for Missing Person, with a Shop Now button"
                            width={2000}
                            height={1000}
                            label="Amazon brand store"
                        />
                    </AnimatedSection>

                    <AnimatedSection variants={fadeInUp}>
                        <Figure
                            src="/work/phlur/amazon-fullwidth-present-tense.jpg"
                            alt="Phlur Amazon full-width module with type over floral photography"
                            width={3000}
                            height={1500}
                            label="Amazon brand store"
                        />
                    </AnimatedSection>

                    <AnimatedSection variants={fadeInUp}>
                        <Figure
                            src="/work/phlur/deodorant-benefits-desktop.png"
                            alt="Phlur deodorant product page section: No aluminum. No baking soda. No irritation."
                            width={1600}
                            height={620}
                            label="PDP content"
                        />
                    </AnimatedSection>

                    <AnimatedSection variants={fadeInUp}>
                        <Figure
                            src="/work/phlur/membership-pdp-callout-desktop.png"
                            alt="Phlur Rose Whip product page with the membership callout"
                            width={1600}
                            height={900}
                            label="Product page callout"
                        />
                    </AnimatedSection>

                    <AnimatedSection variants={fadeInUp}>
                        <div className="w-full max-w-[768px] mx-auto">
                            <div className="flex flex-row gap-x-4 items-end">
                                <div className="w-[68%]">
                                    <Image
                                        src="/work/phlur/membership-cart-panel-desktop.png"
                                        alt="Phlur cart panel on desktop with a slim membership module"
                                        width={1600}
                                        height={900}
                                        sizes="(max-width: 768px) 60vw, 460px"
                                        className="w-full h-auto"
                                    />
                                    <p className="caption text-[#5e5e5d] mt-2">Membership in cart</p>
                                </div>
                                <div className="w-[30%]">
                                    <Image
                                        src="/work/phlur/membership-cart-panel-mobile.png"
                                        alt="Phlur cart panel on mobile with a slim membership module"
                                        width={393}
                                        height={812}
                                        sizes="(max-width: 768px) 30vw, 230px"
                                        className="w-full h-auto"
                                    />
                                    <p className="caption text-[#5e5e5d] mt-2">Mobile</p>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection variants={fadeInUp}>
                        <Figure
                            src="/work/phlur/signup-modal-desktop.png"
                            alt="Phlur editorial sign-up modal over the home page hero"
                            width={1600}
                            height={900}
                            label="Sign-up modal"
                        />
                    </AnimatedSection>

                    <AnimatedSection variants={fadeInUp}>
                        <Figure
                            src="/work/phlur/collection-grid-sticky-cta-desktop.png"
                            alt="Phlur collection page with a sticky add to cart bar"
                            width={1600}
                            height={1035}
                            label="Collection grid"
                        />
                    </AnimatedSection>
                </div>
            </main>

            <div className="hidden md:block md:w-[320px] shrink-0" />
        </div>
    )
}

function Figure({
    src,
    alt,
    width,
    height,
    label,
    priority = false,
}: {
    src: string
    alt: string
    width: number
    height: number
    label: string
    priority?: boolean
}) {
    return (
        <div className="w-full max-w-[768px] mx-auto">
            <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes="(max-width: 768px) calc(100vw - 2rem), 768px"
                className="w-full h-auto"
                priority={priority}
            />
            <p className="caption text-[#5e5e5d] mt-2">{label}</p>
        </div>
    )
}
