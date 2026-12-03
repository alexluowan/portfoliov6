import Head from 'next/head'

const SITE = 'https://www.alexluowan.ca'

type ShareMetaProps = {
    title: string
    description: string
    path: string
    image: string
    imageAlt: string
    width: number
    height: number
    summary?: string
}

export default function ShareMeta({
    title,
    description,
    path,
    image,
    imageAlt,
    width,
    height,
    summary,
}: ShareMetaProps) {
    const url = `${SITE}${path}`
    const imageUrl = image.startsWith('http') ? image : `${SITE}${image}`
    const shareDescription = summary ?? description

    return (
        <Head>
            <title>{`${title} — Alex Luowan`}</title>
            <meta name="description" content={description} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={shareDescription} />
            <meta property="og:type" content="article" />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={imageUrl} />
            <meta property="og:image:width" content={String(width)} />
            <meta property="og:image:height" content={String(height)} />
            <meta property="og:image:alt" content={imageAlt} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={shareDescription} />
            <meta name="twitter:image" content={imageUrl} />
        </Head>
    )
}
