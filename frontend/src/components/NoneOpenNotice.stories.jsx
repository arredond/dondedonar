import { fn } from 'storybook/test'
import NoneOpenNotice from './NoneOpenNotice'

/** @type {import('@storybook/react-vite').Meta<typeof NoneOpenNotice>} */
const meta = {
  title: 'Components/NoneOpenNotice',
  component: NoneOpenNotice,
  parameters: { layout: 'fullscreen' },
  args: { onShowToday: fn() },
  decorators: [
    Story => (
      <div className="relative h-[400px] bg-slate-200">
        <Story />
      </div>
    ),
  ],
}
export default meta

export const Default = {}
