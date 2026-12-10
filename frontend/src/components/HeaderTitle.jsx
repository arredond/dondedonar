import Dropdown, { DropdownItem } from './Dropdown'
import { ExternalLinkIcon, InfoIcon } from './icons'
import { REGIONS, regionLink, regionEntity, requirementsLink } from '../lib/regions'
import { DONATION_TYPES, DONATION_TYPE_LABELS } from '../lib/donationTypes'

// One clickable red word in the title (donation type or region).
const TITLE_WORD =
  'block max-w-full truncate pb-1 text-brand underline decoration-2 decoration-brand-200 underline-offset-4 hover:decoration-brand-400 transition-colors'

// Info icon after the region dropdown, opening a small menu of the region's
// official pages: the body that runs blood donation there (its plasma / bone
// marrow page while that donation type is selected, where it has one — see
// regionLink in lib/regions.js) and its "who can donate" requirements page.
const TYPE_LINK_TITLES = { plasma: 'Donar plasma', medula: 'Donar médula' }

function RegionInfoMenu({ region, donationType }) {
  const link = regionLink(region, donationType)
  if (!link) return null

  const items = [
    {
      label: regionEntity(region) ?? 'Web oficial de donación',
      detail: link.isTypeSpecific ? TYPE_LINK_TITLES[donationType] : null,
      url: link.url,
    },
    { label: 'Requisitos para donar', detail: null, url: requirementsLink(region) },
  ].filter(item => item.url)

  return (
    <Dropdown
      className="shrink-0 self-center"
      title={`Webs oficiales de donación en ${region}`}
      label={<InfoIcon size="0.8em" strokeWidth={2.5} />}
      triggerClassName={open =>
        `flex ml-1.5 transition-colors ${open ? 'text-brand' : 'text-gray-700 hover:text-brand'}`
      }
      panelClassName="min-w-[13rem]"
    >
      {items.map(item => (
        <DropdownItem
          key={item.label}
          href={item.url}
          icon={<ExternalLinkIcon size={14} className="text-gray-400" />}
        >
          <span className="flex flex-col">
            <span>{item.label}</span>
            {item.detail && <span className="text-xs text-gray-500">{item.detail}</span>}
          </span>
        </DropdownItem>
      ))}
    </Dropdown>
  )
}

// "dónde donar [sangre] en [Castilla y León]" — the two bracketed words track
// the donation-type filter and the region the map is currently centered on
// (see regionAt in lib/regions.js), and are independently clickable to
// override either one directly from the title instead. Always one line: a
// region name too long for the screen is truncated (full name on hover and in
// the dropdown), so the header keeps the same height in every region.
export default function HeaderTitle({
  donationType,
  onSelectDonationType,
  region,
  onSelectRegion,
}) {
  const typeLabel = DONATION_TYPE_LABELS[donationType] ?? donationType
  return (
    <div className="flex items-baseline whitespace-nowrap text-base sm:text-2xl font-bold tracking-tight leading-tight min-w-0">
      {/* Flex items drop trailing plain spaces, hence the non-breaking ones. */}
      <span className="text-black shrink-0">{'dónde donar '}</span>
      <Dropdown
        className="shrink-0"
        label={typeLabel}
        title={typeLabel}
        triggerClassName={TITLE_WORD}
        panelClassName="min-w-[11rem]"
      >
        {DONATION_TYPES.map(type => (
          <DropdownItem
            key={type}
            selected={type === donationType}
            onClick={() => onSelectDonationType(type)}
          >
            {DONATION_TYPE_LABELS[type]}
          </DropdownItem>
        ))}
      </Dropdown>
      <span className="text-black shrink-0">{' en '}</span>
      {/* min-w-0: this word gives up width (truncated) to keep one line. */}
      <Dropdown
        className="min-w-0"
        label={region ?? '…'}
        title={region ?? undefined}
        triggerClassName={TITLE_WORD}
        panelClassName="min-w-[11rem] max-h-[60vh] overflow-y-auto"
      >
        {REGIONS.map(option => (
          <DropdownItem
            key={option}
            selected={option === region}
            onClick={() => onSelectRegion(option)}
          >
            {option}
          </DropdownItem>
        ))}
      </Dropdown>
      <RegionInfoMenu region={region} donationType={donationType} />
    </div>
  )
}
