import { ApplianceLanding, type PortfolioItem } from '@/components/appliance-landing'
import { cms } from '@/lib/cms'

export default async function Page() {
  const entries = await cms.getEntries('portfolio')
  const portfolio: PortfolioItem[] = entries
    .filter((entry) => entry.data.status === 'published')
    .map((entry) => ({
      title: entry.title,
      description: entry.data.description ?? '',
      image: entry.data.image,
      altText: entry.data.altText,
      photos: entry.data.photos,
    }))

  return <ApplianceLanding portfolio={portfolio} />
}
