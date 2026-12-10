import MedulaInfoCard from './MedulaInfoCard'
import { REGIONS } from '../lib/regions'

/** @type {import('@storybook/react-vite').Meta<typeof MedulaInfoCard>} */
const meta = {
  title: 'Components/MedulaInfoCard',
  component: MedulaInfoCard,
  parameters: {
    docs: {
      description: {
        component:
          'How to register as a bone marrow donor in the map\'s region, shown while "médula" is selected. Content comes from src/data/regions.json. The ✕ collapses it to a pill.',
      },
    },
  },
  args: { region: 'Comunidad de Madrid' },
  argTypes: { region: { control: 'select', options: REGIONS } },
}
export default meta

/** At fixed points, with a phone number. */
export const FixedPoints = {}

/** Not at any point: sign up online (primary) or by phone. */
export const FormAndPhone = { args: { region: 'Castilla y León' } }

/** Phone only, which then becomes the primary button. */
export const PhoneOnly = { args: { region: 'Aragón' } }

/** Neither: just the official page. */
export const LinkOnly = { args: { region: 'Andalucía' } }
