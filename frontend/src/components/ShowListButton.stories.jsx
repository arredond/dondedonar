import { fn } from 'storybook/test'
import ShowListButton from './ShowListButton'

/** @type {import('@storybook/react-vite').Meta<typeof ShowListButton>} */
const meta = {
  title: 'Components/ShowListButton',
  component: ShowListButton,
  args: { onClick: fn() },
}
export default meta

export const Default = {}
