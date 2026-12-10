import { useState, useEffect } from 'react'
import { medulaInfo } from '../lib/medula'
import { regionLink } from '../lib/regions'
import Button from './Button'
import IconButton from './IconButton'
import { CloseIcon } from './icons'

// Shown while "médula" is the selected donation type: how to register as a
// bone marrow donor in the region the map is on, with its phone, sign-up form
// and official page. In most regions you phone or fill in a form first rather
// than just walking in, so this — not the map — is the main thing to show
// (see lib/medula.js). Collapsible to a pill so it doesn't hide the map;
// reopens whenever the region changes.
export default function MedulaInfoCard({ region }) {
  const [collapsed, setCollapsed] = useState(false)
  useEffect(() => setCollapsed(false), [region])

  const info = medulaInfo(region)
  const url = info.url ?? regionLink(region, 'medula')?.url

  if (collapsed) {
    return (
      <Button variant="floating" onClick={() => setCollapsed(false)}>
        Cómo hacerse donante de médula
      </Button>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 md:w-80 text-left">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-semibold text-gray-900">
          Hazte donante de médula{region ? ` en ${region}` : ''}
        </p>
        <IconButton label="Ocultar" onClick={() => setCollapsed(true)} className="-mt-1 -mr-1">
          <CloseIcon />
        </IconButton>
      </div>
      <p className="mt-1.5 text-sm text-gray-700">{info.summary}</p>
      <p className="mt-1.5 text-xs text-gray-500">
        Para registrarte necesitas tener entre 18 y 40 años.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {info.formUrl && (
          <Button size="sm" href={info.formUrl}>
            Inscríbete online
          </Button>
        )}
        {info.phone && (
          <Button
            // "983 328 000 ext. 89133" dials the extension after a pause (the comma)
            href={`tel:${info.phone.replace(/\s*ext\.?\s*/i, ',').replace(/\s/g, '')}`}
            // The phone is the main action unless there's a form to fill in.
            variant={info.formUrl ? 'secondary' : 'primary'}
            size="sm"
          >
            Llamar al {info.phone}
          </Button>
        )}
        {url && (
          <Button variant="secondary" size="sm" href={url}>
            Más información
          </Button>
        )}
      </div>
    </div>
  )
}
