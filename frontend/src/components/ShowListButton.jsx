import Button from './Button'
import { ListIcon } from './icons'

// Floating pill under the date tabs that opens the list panel (which has its
// own "Ocultar lista" button to collapse back to this).
export default function ShowListButton({ onClick }) {
  return (
    <Button variant="floating" onClick={onClick} className="self-start">
      <ListIcon />
      Mostrar lista
    </Button>
  )
}
