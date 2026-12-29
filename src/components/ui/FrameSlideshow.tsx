import styles from './FrameSlideshow.module.css';

interface FrameSlideshowProps {
  images: [string, string, string];
  label: string;
  /** Pan and zoom each photo, with the same zoom range as the app */
  kenBurns?: boolean;
  /** Clock text that stays still while the photos move */
  clock?: string;
}

export function FrameSlideshow({ images, label, kenBurns = false, clock }: FrameSlideshowProps) {
  return (
    <div className={`${styles.slideshow} ${kenBurns ? styles.kenBurns : ''}`} role="img" aria-label={label}>
      {images.map((image) => (
        <img key={image} loading="lazy" src={image} alt="" className={styles.photo} />
      ))}
      {clock && <span className={styles.clock}>{clock}</span>}
    </div>
  );
}
