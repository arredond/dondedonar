import OpenStatusBadge from './OpenStatusBadge'

/** @type {import('@storybook/react-vite').Meta<typeof OpenStatusBadge>} */
const meta = {
  title: 'Components/OpenStatusBadge',
  component: OpenStatusBadge,
  args: { region: 'Comunidad de Madrid' },
  argTypes: {
    openingHours: { control: 'text', description: 'OSM opening_hours string, or a sentinel' },
  },
}
export default meta

export const Open = { args: { openingHours: '24/7' } }

export const Closed = { args: { openingHours: 'off' } }

export const TemporarilyClosed = { args: { openingHours: 'temporarily closed' } }

export const PermanentlyClosed = { args: { openingHours: 'closed' } }

/** Missing or unparseable opening_hours: renders nothing. */
export const Unknown = { args: { openingHours: null } }
