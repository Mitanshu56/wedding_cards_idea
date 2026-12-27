import { preload } from 'react-dom'
import styles from './scene-art.module.css'

const tall = '(max-aspect-ratio: 13/20)'
const square = '(max-aspect-ratio: 11/10)'

/** Full-scene painting with separate wide, square and tall versions. */
export function SceneArt({ name, eager = false }: { name: string; eager?: boolean }) {
  if (eager) preload(`/art/${name}-tall.webp`, { as: 'image', media: tall })
  return (
    <picture>
      <source media={tall} srcSet={`/art/${name}-tall.webp`} />
      <source media={square} srcSet={`/art/${name}-square.webp`} />
      <img className={styles.art} src={`/art/${name}-wide.webp`} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>
  )
}
