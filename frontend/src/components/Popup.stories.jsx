import { fn } from 'storybook/test'
import Popup from './Popup'
import {
  appointmentPoint,
  fixedPoint,
  fixedPointWithRoom,
  mobilePoint,
  permanentlyClosedPoint,
  temporarilyClosedPoint,
} from '../stories/fixtures'

/** @type {import('@storybook/react-vite').Meta<typeof Popup>} */
const meta = {
  title: 'Components/Popup',
  component: Popup,
  parameters: {
    docs: {
      description: {
        component:
          'Details of the selected point, floating over the map: a bottom sheet on mobile, a card in the bottom-right corner on desktop.',
      },
    },
    layout: 'fullscreen',
  },
  args: { point: fixedPoint, onClose: fn() },
  decorators: [
    Story => (
      <div className="relative h-[640px] bg-slate-200">
        <Story />
      </div>
    ),
  ],
}
export default meta

export const Fixed = {}

export const FixedWithRoomAndInfo = { args: { point: fixedPointWithRoom } }

export const Mobile = { args: { point: mobilePoint } }

export const AppointmentRequired = { args: { point: appointmentPoint } }

export const TemporarilyClosed = { args: { point: temporarilyClosedPoint } }

export const PermanentlyClosed = { args: { point: permanentlyClosedPoint } }
