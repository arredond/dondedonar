import dayjs from 'dayjs'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import DateNav from './DateNav'

/** @type {import('@storybook/react-vite').Meta<typeof DateNav>} */
const meta = {
  title: 'Components/DateNav',
  component: DateNav,
  parameters: {
    docs: {
      description: {
        component: 'Date tabs: "Abierto ahora" plus the next five days. Click a tab to switch.',
      },
    },
  },
  args: { selectedDate: null, onSelectDate: fn() },
  argTypes: { selectedDate: { control: false } },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <DateNav
        {...args}
        onSelectDate={date => {
          args.onSelectDate(date)
          updateArgs({ selectedDate: date })
        }}
      />
    )
  },
}
export default meta

export const OpenNow = {}

export const Today = { args: { selectedDate: dayjs() } }

export const Tomorrow = { args: { selectedDate: dayjs().add(1, 'day') } }
