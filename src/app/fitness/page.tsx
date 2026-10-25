import { getSiteSettings } from '@/lib/sanity/queries'
import FitnessContent from './FitnessContent'

export const metadata = {
  title: 'Fitness — Sungmin Lee',
  description:
    'NASM-certified personal trainer (in progress). Strength, mobility, and sustainable habits with Sungmin Lee.',
}

export default async function FitnessPage() {
  const settings = await getSiteSettings()
  return <FitnessContent settings={settings} />
}
