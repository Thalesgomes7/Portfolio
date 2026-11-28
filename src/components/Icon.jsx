import { SOCIAL_ICONS } from '../icons'
export default function Icon({ name }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={SOCIAL_ICONS[name].path} /></svg>
}
