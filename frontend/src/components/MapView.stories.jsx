import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import MapView from './MapView'
import { fixedPoint, fixedPoints, mobilePoint, mobilePoints } from '../stories/fixtures'

/** @type {import('@storybook/react-vite').Meta<typeof MapView>} */
const meta = {
  title: 'Map/MapView',
  component: MapView,
  parameters: {
    docs: {
      description: {
        component:
          'The MapLibre map (live OpenFreeMap tiles) with a marker per point: a hospital for fixed points, a bus for mobile ones. Selected is red, hovered (from the list) gets a red ring, temporarily closed is amber, permanently closed is greyed out. Click a marker to select it.',
      },
    },
    layout: 'fullscreen',
  },
  args: {
    fixedPoints,
    mobilePoints,
    selectedPoint: null,
    hoveredPoint: null,
    onSelectPoint: fn(),
    onUserLocation: fn(),
    onCenterChange: fn(),
  },
  argTypes: {
    selectedPoint: { control: false },
    hoveredPoint: { control: false },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <div className="h-[600px]">
        <MapView
          {...args}
          onSelectPoint={point => {
            args.onSelectPoint(point)
            updateArgs({ selectedPoint: point })
          }}
        />
      </div>
    )
  },
}
export default meta

export const Default = {}

export const Selected = { args: { selectedPoint: fixedPoint } }

export const Hovered = { args: { hoveredPoint: mobilePoint } }
