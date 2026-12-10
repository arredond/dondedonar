// Sample data for stories, shaped like the GeoJSON features and blood_levels
// rows the app gets from Supabase (lib/supabase.js). Fixed points are real
// rows; mobile points follow etl/regions/madrid.py's output and are dated
// today, so they always show up as today's.
import dayjs from 'dayjs'

const today = dayjs()
const OSM_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]
const osmToday = `${today.year()} ${OSM_MONTHS[today.month()]} ${today.date()}`

function feature(lng, lat, properties) {
  return { type: 'Feature', geometry: { type: 'Point', coordinates: [lng, lat] }, properties }
}

export const fixedPoint = feature(-3.615422, 40.396334, {
  name: 'Centro de Transfusión de la Comunidad de Madrid',
  url: null,
  horario: 'De 8:30 a 21 horas, de lunes a sábado (excepto festivos).',
  observaciones:
    'Cuenta con párking para donantes. Medios de transporte: Autobuses: 71, 130, 8. Metro: Valdebernardo (Línea 9)',
  informacion_al_donante: 'Tlfno: 900 303 530',
  direccion: 'esquina con Avenida de las Comunidades, Av. de la Democracia, s/n',
  localidad: 'Madrid',
  codigo_postal: '28032',
  gmaps_url: 'https://www.google.com/maps?q=40.396334+-3.615422',
  opening_hours: 'Mo-Sa 08:30-21:00; PH off',
  plasma: true,
  medula: true,
  region: 'Comunidad de Madrid',
  cita_previa: false,
})

export const fixedPointWithRoom = feature(-3.687, 40.4206, {
  name: 'Hospital General Universitario Gregorio Marañón',
  url: 'https://donarsangre.sanidadmadrid.org/',
  horario: 'De lunes a viernes de 8:30 a 20:30 h. Sábados de 9 a 14 h.',
  ubicacion_de_las_salas_de_donacion: 'Edificio Materno-Infantil, planta baja',
  informacion_al_donante: 'Tfno: 91 586 80 00',
  direccion: 'Calle del Dr. Esquerdo, 46',
  localidad: 'Madrid',
  codigo_postal: '28007',
  gmaps_url: 'https://www.google.com/maps?q=40.4206+-3.687',
  opening_hours: 'Mo-Fr 08:30-20:30; Sa 09:00-14:00; PH off',
  region: 'Comunidad de Madrid',
  cita_previa: false,
})

export const appointmentPoint = feature(-15.542446, 27.772627, {
  name: 'Hospiten Roca San Agustin',
  url: 'https://www3.gobiernodecanarias.org/sanidad/scs/PuntosHemodonacion/',
  horario:
    'Con cita previa telefónica 928 730 362 (opción 3) o en la app Hospiten. Viernes de 08:00 a 14:00h. Excepto festivos',
  direccion: 'Calle Buganvilla, 1',
  localidad: 'San Bartolomé de Tirajana',
  gmaps_url: 'https://www.google.com/maps?q=27.772627+-15.542446',
  opening_hours: 'Fr 08:00-14:00; PH off',
  region: 'Canarias',
  cita_previa: true,
})

export const permanentlyClosedPoint = feature(-3.616583, 40.387335, {
  name: 'Hospital Universitario Infanta Leonor',
  url: 'https://donarsangre.sanidadmadrid.org/detalleCentros.aspx?ID=2662',
  horario: 'PROVISIONALMENTE CERRADO',
  ubicacion_de_las_salas_de_donacion: '1ª planta satélite B- (color violeta)',
  direccion: 'AVDA DE LA GRAN VIA DEL ESTE, 80',
  localidad: 'Madrid',
  codigo_postal: '28031',
  gmaps_url: 'https://www.google.com/maps?q=40.387335+-3.616583',
  opening_hours: 'closed',
  region: 'Comunidad de Madrid',
})

export const temporarilyClosedPoint = feature(-3.7125371, 40.4068307, {
  name: 'Centro Especialidades Pontones',
  url: 'https://donarsangre.sanidadmadrid.org/detalleCentros.aspx?ID=2591',
  horario: 'Cerrado temporalmente',
  direccion: 'RONDA DE SEGOVIA, 52',
  localidad: 'Madrid',
  codigo_postal: '28005',
  gmaps_url: 'https://www.google.com/maps?q=40.4068307+-3.7125371',
  opening_hours: 'temporarily closed',
  region: 'Comunidad de Madrid',
})

export const mobilePoint = feature(-3.7273, 40.4502, {
  name: 'Equipo móvil en Universidad Complutense - Facultad de Medicina',
  direccion: 'Plaza de Ramón y Cajal, s/n',
  localidad: 'Madrid',
  fecha: today.format('DD/MM/YYYY'),
  horario: '09:30 a 14:30 y 16:00 a 20:00',
  opening_hours: `${osmToday} 09:30-14:30,16:00-20:00`,
  url: 'https://www.google.com/maps?q=40.4502+-3.7273',
  region: 'Comunidad de Madrid',
})

export const mobilePointAllDay = feature(-3.7039, 40.4168, {
  name: 'Equipo móvil en Puerta del Sol',
  direccion: 'Puerta del Sol, s/n',
  localidad: 'Madrid',
  fecha: today.format('DD/MM/YYYY'),
  horario: '00:00 a 23:59',
  opening_hours: `${osmToday} 00:00-23:59`,
  url: 'https://www.google.com/maps?q=40.4168+-3.7039',
  region: 'Comunidad de Madrid',
})

export const fixedPoints = [
  fixedPoint,
  fixedPointWithRoom,
  permanentlyClosedPoint,
  temporarilyClosedPoint,
]
export const mobilePoints = [mobilePoint, mobilePointAllDay]

// One row per blood type, already deduped and in BLOOD_TYPE_ORDER, as
// useBloodLevels returns them. Statuses are each source's own colours.
function levels(statuses, labels) {
  return ['O+', 'A+', 'AB+', 'B+', 'O-', 'A-', 'AB-', 'B-'].map((bloodType, i) => ({
    blood_type: bloodType,
    status: statuses[i],
    label: labels[statuses[i]],
  }))
}

export const bloodLevelsMadrid = levels(
  ['green', 'green', 'orange', 'green', 'red', 'green', 'orange', 'green'],
  {
    green: 'Dona dentro de unas semanas',
    orange: 'Dona en los próximos días',
    red: 'Dona hoy',
  }
)

export const bloodLevelsGalicia = levels(
  ['green', 'yellow', 'green', 'green', 'orange', 'green', 'green', 'red'],
  {
    green: 'Nivel verde',
    yellow: 'Nivel amarillo',
    orange: 'Nivel naranja',
    red: 'Nivel rojo',
  }
)
