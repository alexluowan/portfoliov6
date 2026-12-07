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
        {label: 'Art Direction', sectionId: 'art-direction'},
        {label: 'Membership', sectionId: 'membership'},
        {label: 'Collection & Sign-up', sectionId: 'collection'},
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
                title="Phlur"
                description="A slim, one-click membership upsell and brand modules for Phlur, a fragrance DTC brand."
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
                    <h1 className="mt-4">Phlur</h1>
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
                                src="/work/phlur/amazon-module-hero.png"
                                alt="Phlur Amazon brand store module with the headline Phlur creates scents for the present tense"
                                width={2000}
                                height={1000}
                                priority
                                sizes="(max-width: 768px) calc(100vw - 2rem), 768px"
                                className="w-full object-cover"
                            />
                            <h2 className="mt-[2rem] text-black">
                                A slim, one-click membership upsell and brand modules for a fragrance DTC brand.
                            </h2>
                            <div className="flex flex-wrap gap-y-4 mt-4">
                                <div className="w-1/2 md:w-1/4 pr-4 flex flex-col gap-y-2">
                                    <p className="caption text-[#5e5e5d]">Project</p>
                                    <p className="text-[#5e5e5d]">Phlur</p>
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
                            <p className="caption text-[#5e5e5d] mt-6">
                                Layout and typography by me. Photography is a Phlur brand asset.
                            </p>
                        </div>
                    </motion.div>

                    <div className="flex flex-col gap-y-[8rem]">
                        <AnimatedSection
                            data-section="art-direction"
                            variants={fadeInUp}
                            className="flex flex-col gap-y-[2.5rem]"
                        >
                            <CaseStudyContent
                                subtitle="art direction"
                                title="Amazon brand store modules"
                                description="Layouts and type for Phlur's Amazon brand store, across full-width, split 50/50 and grid-slice modules."
                                imageSrc="/work/phlur/amazon-module-variant-1.png"
                                imageWidth={2000}
                                imageHeight={1000}
                                mediaAlt="Phlur Amazon brand store module, variant one"
                            />
                            <Figure
                                src="/work/phlur/amazon-module-variant-2.png"
                                alt="Phlur Amazon brand store module, variant two"
                                width={2000}
                                height={1000}
                            />
                            <Figure
                                src="/work/phlur/deodorant-benefits-desktop.png"
                                alt="Phlur deodorant product page benefits section: No aluminum. No baking soda. No irritation."
                                width={1600}
                                height={620}
                                caption="The same layout and type approach on the product page, in the deodorant benefits section."
                            />
                        </AnimatedSection>

                        <AnimatedSection
                            data-section="membership"
                            variants={fadeInUp}
                            className="flex flex-col gap-y-[2.5rem]"
                        >
                            <CaseStudyContent
                                subtitle="membership"
                                title="A one-click membership upsell"
                                description="Shipped Phlur's Q2 membership upsell and a Build a Set module: slim, sticky panels on the PDP and cart that let shoppers bundle scents or add a membership in one click, on desktop and mobile."
                            />
                            <CaseStudyContent
                                subtitle="explorations"
                                title="From loud to quiet"
                                description="Early directions were louder: a refined toggle, radio selector, join button, dropdown, promo photo card and a light/dark membership banner. The final module is subtle and slim, and sits inside the existing PDP and cart without competing with the product photography. Member pricing shows a strikethrough original price with highlighted savings."
                            />
                            <Figure
                                src="/work/phlur/membership-pdp-callout-desktop.png"
                                alt="Phlur Rose Whip product page with the membership callout under the add to cart button"
                                width={1600}
                                height={900}
                                caption="The final PDP callout: one line, one link, no fight with the product shot."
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
                                    The same one-click add in the cart panel, on desktop and mobile.
                                </p>
                            </div>
                            <div className="w-full max-w-[768px] mx-auto">
                                <p className="caption text-[#5e5e5d]">result</p>
                                <h2 className="text-black mt-[0.5rem]">12% lift in membership attachments</h2>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection
                            data-section="collection"
                            variants={fadeInUp}
                            className="flex flex-col gap-y-[2.5rem]"
                        >
                            <CaseStudyContent
                                subtitle="collection"
                                title="Collection grid with a sticky CTA"
                                description="A sticky add-to-cart bar rides over the editorial image as shoppers scroll the collection."
                                imageSrc="/work/phlur/collection-grid-sticky-cta-desktop.png"
                                imageWidth={1600}
                                imageHeight={1035}
                                mediaAlt="Phlur collection page with a sticky add to cart bar over an editorial image"
                            />
                            <Figure
                                src="/work/phlur/signup-modal-desktop.png"
                                alt="Phlur editorial sign-up modal over the home page hero"
                                width={1600}
                                height={900}
                                caption="An editorial sign-up modal that invites shoppers to become a member."
                            />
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
