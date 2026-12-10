import dayjs from 'dayjs'
import 'dayjs/locale/es'
import '../src/index.css'

// Same as App.jsx: day/month names (DateNav) are in Spanish.
dayjs.locale('es')

/** @type {import('@storybook/react-vite').Preview} */
const preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: { expanded: true },
    options: {
      storySort: { order: ['Foundations', 'Building blocks', 'Components', 'Map'] },
    },
  },
}

export default preview
