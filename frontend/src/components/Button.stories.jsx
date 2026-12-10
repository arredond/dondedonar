import { fn } from 'storybook/test'
import Button from './Button'
import { ListIcon } from './icons'

/** @type {import('@storybook/react-vite').Meta<typeof Button>} */
const meta = {
  title: 'Building blocks/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          'The one pill button. `variant` and `size` set its look; `className` is for layout only. With `href` it renders a link (web links open in a new tab).',
      },
    },
  },
  args: { children: 'Inscríbete online', variant: 'primary', size: 'md', onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'outline', 'floating'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
}
export default meta

export const Primary = {}

export const Secondary = { args: { variant: 'secondary', children: 'Más información' } }

export const Outline = { args: { variant: 'outline', size: 'lg', children: 'Cómo llegar' } }

export const Floating = {
  args: {
    variant: 'floating',
    children: (
      <>
        <ListIcon />
        Mostrar lista
      </>
    ),
  },
  decorators: [
    Story => (
      <div className="bg-slate-200 p-8">
        <Story />
      </div>
    ),
  ],
}

export const Link = { args: { href: 'https://example.com', children: 'Abre en otra pestaña' } }

/** Every variant at every size. */
export const All = {
  render: () => (
    <div className="grid grid-cols-3 gap-4 bg-slate-100 p-6 justify-items-start">
      {['primary', 'secondary', 'outline', 'floating'].flatMap(variant =>
        ['sm', 'md', 'lg'].map(size => (
          <Button
            key={`${variant}-${size}`}
            variant={/** @type {any} */ (variant)}
            size={/** @type {any} */ (size)}
          >
            {variant} {size}
          </Button>
        ))
      )}
    </div>
  ),
}
