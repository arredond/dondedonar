import { fn } from 'storybook/test'
import Header from './Header'
import { REGIONS } from '../lib/regions'
import { bloodLevelsGalicia, bloodLevelsMadrid } from '../stories/fixtures'

/** @type {import('@storybook/react-vite').Meta<typeof Header>} */
const meta = {
  title: 'Components/Header',
  component: Header,
  parameters: { layout: 'fullscreen' },
  args: {
    hideOnMobile: false,
    donationType: 'sangre',
    region: 'Comunidad de Madrid',
    bloodLevels: bloodLevelsMadrid,
    bloodLevelsLoaded: true,
    onSelectDonationType: fn(),
    onSelectRegion: fn(),
  },
  argTypes: { region: { control: 'select', options: REGIONS } },
}
export default meta

export const Madrid = {}

export const Galicia = { args: { region: 'Galicia', bloodLevels: bloodLevelsGalicia } }

export const NoBloodLevels = { args: { region: 'Castilla-La Mancha', bloodLevels: [] } }

export const LoadingBloodLevels = { args: { bloodLevels: [], bloodLevelsLoaded: false } }
