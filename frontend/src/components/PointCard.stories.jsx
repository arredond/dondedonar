import { fn } from 'storybook/test'
import PointCard from './PointCard'
import {
  appointmentPoint,
  fixedPoint,
  mobilePoint,
  permanentlyClosedPoint,
  temporarilyClosedPoint,
} from '../stories/fixtures'

/** @type {import('@storybook/react-vite').Meta<typeof PointCard>} */
const meta = {
  title: 'Components/PointCard',
  component: PointCard,
  parameters: { docs: { description: { component: 'One row of the list panel.' } } },
  args: {
    point: fixedPoint,
    isSelected: false,
    distanceKm: null,
    onClick: fn(),
    onPointerEnter: fn(),
    onPointerLeave: fn(),
  },
  decorators: [
    Story => (
      <div className="w-[420px] bg-white">
        <Story />
      </div>
    ),
  ],
}
export default meta

export const Fixed = {}

export const Mobile = { args: { point: mobilePoint } }

export const Selected = { args: { isSelected: true } }

export const DistanceInMetres = { args: { distanceKm: 0.42 } }

export const DistanceInKilometres = { args: { distanceKm: 3.27 } }

export const AppointmentRequired = { args: { point: appointmentPoint, distanceKm: 1.8 } }

export const TemporarilyClosed = { args: { point: temporarilyClosedPoint } }

export const PermanentlyClosed = { args: { point: permanentlyClosedPoint } }
