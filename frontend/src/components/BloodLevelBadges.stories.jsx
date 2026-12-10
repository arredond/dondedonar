import BloodLevelBadges from './BloodLevelBadges'
import { bloodLevelsGalicia, bloodLevelsMadrid } from '../stories/fixtures'

/** @type {import('@storybook/react-vite').Meta<typeof BloodLevelBadges>} */
const meta = {
  title: 'Components/BloodLevelBadges',
  component: BloodLevelBadges,
  args: { region: 'Comunidad de Madrid', bloodLevels: bloodLevelsMadrid, hasLoaded: true },
}
export default meta

/** Three-step scale (Madrid, Castilla y León): each badge's colour is the source's own. */
export const ThreeStepScale = {}

/** Four-step scale (Galicia), which adds yellow. */
export const FourStepScale = {
  args: { region: 'Galicia', bloodLevels: bloodLevelsGalicia },
}

/** Loaded, but the region has no blood-levels source. Desktop only; mobile shows no row. */
export const NoData = {
  args: { region: 'Castilla-La Mancha', bloodLevels: [] },
}

/** Still loading: an empty slot of the same height, so the header doesn't jump. */
export const Loading = {
  args: { bloodLevels: [], hasLoaded: false },
}
