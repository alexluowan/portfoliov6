// pages/wise.tsx
'use client'

import {useEffect, useRef, useState} from 'react'
import {motion} from 'framer-motion'
import Lenis from '@studio-freight/lenis'
import WorksNav, {Section} from '@/components/home/WorksNav'
import CaseStudyContent from '@/components/projects/CaseStudyContent'
import AnimatedSection from '@/components/AnimatedSection'
import {heroAnimation, fadeInUp} from '@/animations/animationVariants'
import Image from 'next/image'
import Link from 'next/link'
import ShareMeta from '@/components/projects/ShareMeta'

export default function PhlurCaseStudy() {
    const mainRef = useRef<HTMLDivElement>(null)
    const [scrollY, setScrollY] = useState<number>(0)
    const [isHovered, setIsHovered] = useState(false)

    const sections: Section[] = [
        {label: 'Intro', sectionId: 'hero'},
        {label: 'Problem', sectionId: 'problem'},
        {label: 'Idea', sectionId: 'idea'},
        {label: 'Final Design', sectionId: 'final-design'},
        {label: 'Component', sectionId: 'component'},
        {label: 'Result', sectionId: 'result'},
        {label: 'Also at Phlur', sectionId: 'also-at-phlur'},
    ]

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

    const metaLabel = 'Product Design · 2024–25'

    return (
        <div className="flex flex-col gap-x-4 px-4 md:flex-row md:h-screen md:overflow-hidden max-w-[1800px] mx-auto">
            <ShareMeta
                title="Phlur Membership Module"
                description="A slim, one-click membership add-on for Phlur's product pages and cart that drove a 12% lift in membership attachments."
                path="/phlur"
                image="/project-covers/phlurthumbnail.png"
                imageAlt="Phlur cart panel with a slim membership module"
                width={1600}
                height={900}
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
                    <h1>Phlur Membership Module</h1>
                    <p className="caption text-[#5e5e5d]">{metaLabel}</p>
                </div>
                <div className="mt-8">
                    <WorksNav
                        scrollContainerRef={mainRef}
                        sections={sections}
                        showTimeline={true}
                    />
                </div>
            </aside>

            <main
                ref={mainRef}
                className="w-full md:overflow-y-auto overflow-hidden relative pt-4 pb-16 scrollbar-hidden"
            >
                {/* Mobile header */}
                <div className="flex flex-col md:hidden pt-4 pb-4 max-w-[768px] mx-auto w-full">
                    <Link href="/" className="w-fit text-[14px] leading-[18px] text-[#575757] font-[350] hover:text-[#F25410] transition-colors duration-200 ease-in-out hover-target-small">
                        ← Back
                    </Link>
                    <h1 className="mt-4">Phlur Membership Module</h1>
                    <p className="caption text-[#5e5e5d] mt-2">{metaLabel}</p>
                </div>

                <div className="flex flex-col gap-y-[6rem]">
                    <motion.div
                        data-section="hero"
                        variants={heroAnimation}
                        initial="hidden"
                        animate="visible"
                    >
                        <div className="w-full max-w-[768px] mx-auto">
                            <Image
                                src="/work/phlur/membership-cart-panel-desktop.png"
                                alt="Phlur cart panel with a slim membership module: Membership, $50/yr, Add"
                                width={1600}
                                height={900}
                                priority
                                sizes="(max-width: 768px) calc(100vw - 2rem), 768px"
                                className="w-full h-auto"
                            />
                            <h2 className="mt-[2rem] text-black">
                                I conceived and designed a slim, one-click membership add-on for the PDP and cart. It drove a 12% lift in membership attachments.
                            </h2>
                            <div className="flex flex-wrap gap-y-4 mt-4">
                                <div className="w-1/2 md:w-1/4 pr-4 flex flex-col gap-y-2">
                                    <p className="caption text-[#5e5e5d]">Project</p>
                                    <p className="text-[#5e5e5d]">Phlur Membership Module</p>
                                </div>
                                <div className="w-1/2 md:w-1/4 pr-4 flex flex-col gap-y-2">
                                    <p className="caption text-[#5e5e5d]">Role</p>
                                    <p className="text-[#5e5e5d]">Freelance Product Designer</p>
                                </div>
                                <div className="w-1/2 md:w-1/4 pr-4 flex flex-col gap-y-2">
                                    <p className="caption text-[#5e5e5d]">Timeline</p>
                                    <p className="text-[#5e5e5d]">Aug 2024 – Apr 2025</p>
                                </div>
                                <div className="w-1/2 md:w-1/4 flex flex-col gap-y-2">
                                    <p className="caption text-[#5e5e5d]">Result</p>
                                    <p className="text-[#5e5e5d]">12% lift in membership attachments</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="flex flex-col gap-y-[8rem]">
                        <AnimatedSection
                            data-section="problem"
                            variants={fadeInUp}
                        >
                            <CaseStudyContent
                                subtitle="problem"
                                title="Membership was easy to miss"
                                description="Phlur needed a way to offer membership in the shopping flow without cluttering clean, photo-led product pages."
                            />
                        </AnimatedSection>

                        <AnimatedSection
                            data-section="idea"
                            variants={fadeInUp}
                            className="flex flex-col gap-y-[2.5rem]"
                        >
                            <CaseStudyContent
                                subtitle="idea"
                                title="Starting loud, then going quiet"
                                description="The concept was mine. I explored louder patterns first: a refined toggle, radio selector, join button, dropdown, promo photo card and a light/dark membership banner. Then I chose a slim, one-click module. Member pricing shows a strikethrough price and highlighted savings."
                            />
                            <Figure
                                src="/work/phlur/membership-exploration-toggle.png"
                                alt="Early exploration: a refined membership toggle on the product page with a strikethrough price and highlighted savings"
                                width={1600}
                                height={1100}
                                caption="Early exploration: a refined toggle with a strikethrough price and highlighted savings."
                            />
                            <Figure
                                src="/work/phlur/membership-exploration-banner.png"
                                alt="Early exploration: a light membership banner below the add to cart button"
                                width={1600}
                                height={1100}
                                caption="Early exploration: a light membership banner below add to cart."
                            />
                        </AnimatedSection>

                        <AnimatedSection
                            data-section="final-design"
                            variants={fadeInUp}
                            className="flex flex-col gap-y-[2.5rem]"
                        >
                            <CaseStudyContent
                                subtitle="final design"
                                title="One slim, one-click module"
                                description="The final module sits inside the existing PDP and cart without competing with the product photography."
                            />
                            <Figure
                                src="/work/phlur/membership-pdp-callout-desktop.png"
                                alt="Phlur Rose Whip product page with the membership callout under the add to cart button"
                                width={1600}
                                height={900}
                                caption="On the PDP: a single line and a link."
                            />
                            <div className="w-full max-w-[768px] mx-auto">
                                <div className="flex flex-row gap-x-4 items-end">
                                    <Image
                                        src="/work/phlur/membership-cart-panel-desktop.png"
                                        alt="Phlur cart panel on desktop with a slim membership module above best sellers"
                                        width={1600}
                                        height={900}
                                        sizes="(max-width: 768px) 60vw, 460px"
                                        className="w-[68%] h-auto"
                                    />
                                    <Image
                                        src="/work/phlur/membership-cart-panel-mobile.png"
                                        alt="Phlur cart panel on mobile with a slim membership module above best sellers"
                                        width={393}
                                        height={812}
                                        sizes="(max-width: 768px) 30vw, 230px"
                                        className="w-[30%] h-auto"
                                    />
                                </div>
                                <p className="text-[#5e5e5d] mt-[1rem]">
                                    In the cart: one click to add, on desktop and mobile.
                                </p>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection
                            data-section="component"
                            variants={fadeInUp}
                            className="flex flex-col gap-y-[2.5rem]"
                        >
                            <CaseStudyContent
                                subtitle="component"
                                title="Built to be reused"
                                description="The module is a reusable component with large and small variants."
                            />
                            <div className="w-full max-w-[768px] mx-auto">
                                <Image
                                    src="/work/phlur/membership-cart-module-component.png"
                                    alt="The Membership Cart Module component in large and small variants"
                                    width={667}
                                    height={460}
                                    sizes="(max-width: 768px) calc(100vw - 2rem), 480px"
                                    className="w-full max-w-[480px] h-auto"
                                />
                            </div>
                        </AnimatedSection>

                        <AnimatedSection
                            data-section="result"
                            variants={fadeInUp}
                        >
                            <div className="w-full max-w-[768px] mx-auto">
                                <p className="caption text-[#5e5e5d]">result</p>
                                <h2 className="text-black mt-[0.5rem]">12% lift in membership attachments</h2>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection
                            data-section="also-at-phlur"
                            variants={fadeInUp}
                        >
                            <div className="w-full max-w-[768px] mx-auto border-t border-[#e5e5e5] pt-[2rem]">
                                <p className="caption text-[#5e5e5d]">also at phlur</p>
                                <div className="grid grid-cols-2 gap-4 mt-[1.5rem]">
                                    <Image
                                        src="/work/phlur/amazon-module-hero.png"
                                        alt="Phlur Amazon brand store module"
                                        width={2000}
                                        height={1000}
                                        sizes="(max-width: 768px) 50vw, 376px"
                                        className="w-full h-auto"
                                    />
                                    <Image
                                        src="/work/phlur/amazon-module-variant-1.png"
                                        alt="Phlur Amazon brand store module, second layout"
                                        width={2000}
                                        height={1000}
                                        sizes="(max-width: 768px) 50vw, 376px"
                                        className="w-full h-auto"
                                    />
                                </div>
                                <Image
                                    src="/work/phlur/deodorant-benefits-desktop.png"
                                    alt="Phlur deodorant product page benefits section: No aluminum. No baking soda. No irritation."
                                    width={1600}
                                    height={620}
                                    sizes="(max-width: 768px) calc(100vw - 2rem), 768px"
                                    className="w-full h-auto mt-4"
                                />
                                <p className="text-[#5e5e5d] mt-[1rem]">
                                    Amazon brand store modules and a deodorant PDP section. Layout and typography by me, photography by Phlur.
                                </p>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </main>

            <div className="hidden md:block md:w-[320px] shrink-0" />
        </div>
    )
}

function Figure({src, alt, width, height, caption}: {
    src: string
    alt: string
    width: number
    height: number
    caption?: string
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
            />
            {caption && <p className="text-[#5e5e5d] mt-[1rem]">{caption}</p>}
        </div>
    )
}
