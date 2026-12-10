import { fn } from 'storybook/test'
import Dropdown, { DropdownItem } from './Dropdown'
import { ExternalLinkIcon, InfoIcon } from './icons'

/** @type {import('@storybook/react-vite').Meta<typeof Dropdown>} */
const meta = {
  title: 'Building blocks/Dropdown',
  component: Dropdown,
  parameters: {
    docs: {
      description: {
        component:
          'A trigger that opens a panel below it. Closes on outside click, on Escape (focus returns to the trigger) and when a `DropdownItem` is picked; shifts itself to stay on screen.',
      },
    },
  },
  args: {
    label: 'Abrir menú',
    triggerClassName: 'text-brand underline underline-offset-4',
    panelClassName: 'min-w-[11rem]',
  },
  decorators: [
    Story => (
      <div className="h-64 pt-4">
        <Story />
      </div>
    ),
  ],
}
export default meta

const onPick = fn()

export const Menu = {
  args: {
    children: (
      <>
        <DropdownItem selected onClick={() => onPick('sangre')}>
          sangre
        </DropdownItem>
        <DropdownItem onClick={() => onPick('médula')}>médula</DropdownItem>
        <DropdownItem onClick={() => onPick('plasma')}>plasma</DropdownItem>
      </>
    ),
  },
}

export const Links = {
  args: {
    label: <InfoIcon size={20} />,
    title: 'Webs oficiales',
    triggerClassName: 'flex text-gray-700 hover:text-brand',
    panelClassName: 'min-w-[13rem]',
    children: (
      <DropdownItem
        href="https://example.com"
        icon={<ExternalLinkIcon size={14} className="text-gray-400" />}
      >
        Web oficial de donación
      </DropdownItem>
    ),
  },
}

export const Tooltip = {
  args: {
    panel: 'tooltip',
    label: 'Distancia aproximada',
    triggerClassName: 'text-xs text-amber-600',
    children: 'Las distancias se calculan desde el centro del mapa.',
  },
}

/** Opened at the right edge of the screen, the panel shifts left to stay visible. */
export const AtScreenEdge = {
  ...Menu,
  decorators: [
    Story => (
      <div className="flex justify-end w-screen pr-4">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'fullscreen' },
}
