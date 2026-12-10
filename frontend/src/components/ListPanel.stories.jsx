import { fn } from 'storybook/test'
import ListPanel from './ListPanel'
import { fixedPoint, fixedPoints, mobilePoints } from '../stories/fixtures'

/** @type {import('@storybook/react-vite').Meta<typeof ListPanel>} */
const meta = {
  title: 'Components/ListPanel',
  component: ListPanel,
  parameters: {
    docs: {
      description: {
        component:
          "The searchable list of points: a full-screen overlay on mobile, a floating panel under the date tabs on desktop (where App sizes it to DateNav's width).",
      },
    },
    layout: 'fullscreen',
  },
  args: {
    fixedPoints,
    mobilePoints,
    selectedPoint: null,
    refPoint: { lat: 40.4168, lng: -3.7038 },
    locationGranted: false,
    onSelectPoint: fn(),
    onHoverPoint: fn(),
    onClose: fn(),
  },
  decorators: [
    Story => (
      <div className="flex flex-col h-[700px] p-4 bg-slate-200">
        <Story />
      </div>
    ),
  ],
}
export default meta

/** Sorted by distance from the map centre, with a note that it's approximate. */
export const Default = {}

/** With the user's location shared, distances are exact and the note goes. */
export const LocationGranted = { args: { locationGranted: true } }

export const WithSelection = { args: { selectedPoint: fixedPoint } }

export const Empty = { args: { fixedPoints: [], mobilePoints: [] } }
