import { getPointInfo, CLOSED_TEMPORARILY_FADE } from '../lib/pointHelpers'
import { DONATION_TYPES, DONATION_TYPE_LABELS } from '../lib/donationTypes'
import Button from './Button'
import IconButton from './IconButton'
import OpenStatusBadge from './OpenStatusBadge'
import { ClockIcon, CloseIcon, InfoIcon, PinIcon, WarningIcon } from './icons'

function Row({ icon, children }) {
  return (
    <div className="flex items-start gap-2 text-sm text-gray-700">
      <span className="mt-0.5 text-gray-400">{icon}</span>
      <span>{children}</span>
    </div>
  )
}

// Details of the selected point, floating over the map: a bottom sheet on
// mobile, a card in the bottom-right corner on desktop.
export default function Popup({ point, onClose }) {
  const {
    kindLabel,
    name,
    address,
    locality,
    hours,
    openingHours,
    region,
    mapsUrl,
    infoUrl,
    roomLocation,
    donorInfo,
    notes,
    zipCode,
    donationTypes,
    appointmentRequired,
    closedPermanently,
    closedTemporarily,
  } = getPointInfo(point)

  const fullAddress = [address, locality, zipCode].filter(Boolean).join(', ')
  const activeDonationTypes = DONATION_TYPES.filter(type => donationTypes[type])
  const showDirections = mapsUrl && !closedPermanently

  return (
    <div
      className={`absolute bottom-4 left-4 right-4 md:left-auto md:right-6 md:w-80 z-20 max-h-[calc(100%-2rem)] overflow-y-auto bg-white rounded-2xl shadow-xl ${closedTemporarily ? CLOSED_TEMPORARILY_FADE : ''}`}
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">{kindLabel}</p>
            <h2 className="text-base font-semibold text-gray-900 leading-snug">{name}</h2>
            <div className="mt-0.5">
              <OpenStatusBadge openingHours={openingHours} region={region} />
            </div>
            {activeDonationTypes.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {activeDonationTypes.map(type => (
                  <span
                    key={type}
                    className="text-xs font-medium text-gray-600 bg-gray-100 rounded-full px-2.5 py-0.5 capitalize"
                  >
                    {DONATION_TYPE_LABELS[type]}
                  </span>
                ))}
              </div>
            )}
          </div>
          <IconButton label="Cerrar" onClick={onClose} className="-mt-1 -mr-1">
            <CloseIcon size={20} />
          </IconButton>
        </div>

        {appointmentRequired && (
          <div className="flex items-start gap-2 mb-3 rounded-lg bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800">
            <WarningIcon className="mt-0.5 text-amber-500" />
            <span>Requiere cita previa</span>
          </div>
        )}

        <div className="space-y-2">
          {fullAddress && <Row icon={<PinIcon />}>{fullAddress}</Row>}
          {roomLocation && <Row icon={<PinIcon />}>{roomLocation}</Row>}
          {hours && !closedPermanently && <Row icon={<ClockIcon />}>{hours}</Row>}
          {donorInfo && <Row icon={<InfoIcon />}>{donorInfo}</Row>}
          {notes && <p className="text-xs text-gray-500 pl-6 leading-relaxed">{notes}</p>}
        </div>
      </div>

      {(showDirections || infoUrl) && (
        <div
          className={`px-5 pb-5 grid gap-2 ${showDirections && infoUrl ? 'grid-cols-2' : 'grid-cols-1'}`}
        >
          {showDirections && (
            <Button variant="outline" size="lg" href={mapsUrl}>
              Cómo llegar
            </Button>
          )}
          {infoUrl && (
            <Button variant="secondary" size="lg" href={infoUrl}>
              + info
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
