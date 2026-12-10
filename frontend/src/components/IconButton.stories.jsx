import { fn } from 'storybook/test'
import IconButton from './IconButton'
import { CloseIcon } from './icons'

/** @type {import('@storybook/react-vite').Meta<typeof IconButton>} */
const meta = {
  title: 'Building blocks/IconButton',
  component: IconButton,
  parameters: {
    docs: {
      description: {
        component:
          'A bare icon button (close, clear search). `label` is required: it is the accessible name and the hover title.',
      },
    },
  },
  args: { label: 'Cerrar', onClick: fn(), children: <CloseIcon size={20} /> },
}
export default meta

export const Close = {}
