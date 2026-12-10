import * as icons from './icons'

/** @type {import('@storybook/react-vite').Meta} */
const meta = {
  title: 'Building blocks/Icons',
  parameters: {
    docs: {
      description: {
        component:
          'Every UI icon, from `src/components/icons.jsx`. They take `size` and `className` and inherit the text colour.',
      },
    },
  },
}
export default meta

export const All = {
  render: () => (
    <div className="grid grid-cols-3 gap-6 text-gray-700">
      {Object.entries(icons).map(([name, Icon]) => (
        <div key={name} className="flex items-center gap-3 text-sm">
          <Icon size={24} />
          <code>{name}</code>
        </div>
      ))}
    </div>
  ),
}
