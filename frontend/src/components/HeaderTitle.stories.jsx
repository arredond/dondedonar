import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import HeaderTitle from './HeaderTitle'
import { DONATION_TYPES } from '../lib/donationTypes'
import { REGIONS } from '../lib/regions'

/** @type {import('@storybook/react-vite').Meta<typeof HeaderTitle>} */
const meta = {
  title: 'Components/HeaderTitle',
  component: HeaderTitle,
  parameters: {
    docs: {
      description: {
        component:
          '"dónde donar [sangre] en [región]": both red words are dropdowns, and the ⓘ opens the region\'s official pages.',
      },
    },
  },
  args: {
    donationType: 'sangre',
    region: 'Comunidad de Madrid',
    onSelectDonationType: fn(),
    onSelectRegion: fn(),
  },
  argTypes: {
    donationType: { control: 'inline-radio', options: DONATION_TYPES },
    region: { control: 'select', options: REGIONS },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <HeaderTitle
        {...args}
        onSelectDonationType={donationType => {
          args.onSelectDonationType(donationType)
          updateArgs({ donationType })
        }}
        onSelectRegion={region => {
          args.onSelectRegion(region)
          updateArgs({ region })
        }}
      />
    )
  },
}
export default meta

export const Sangre = {}

/** The ⓘ links to the region's médula page where it has one. */
export const Medula = { args: { donationType: 'medula', region: 'Castilla y León' } }

/** Before the map's region is known. */
export const NoRegion = { args: { region: null } }

/** A long region name is truncated so the title stays on one line. */
export const Truncated = {
  args: { region: 'Comunidad Foral de Navarra' },
  decorators: [
    Story => (
      <div className="w-72 flex">
        <Story />
      </div>
    ),
  ],
}
