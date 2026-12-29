import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useTranslation, Trans } from 'react-i18next';
import { Heading, Text, Label, SerifItalic, MockupPlaceholder } from '../ui';
import instantPrint from '../../assets/screenshots/styles/instant-print.webp';
import galleryMat from '../../assets/screenshots/styles/gallery-mat.webp';
import colorGlow from '../../assets/screenshots/styles/color-glow.webp';
import postcard from '../../assets/screenshots/styles/postcard.webp';
import film from '../../assets/screenshots/styles/film.webp';
import instantPrintPile from '../../assets/screenshots/styles/instant-print-pile.webp';
import smartPair from '../../assets/screenshots/styles/smart-pair.webp';
import mosaicWall from '../../assets/screenshots/styles/mosaic-wall.webp';
import styles from './PhotoStyles.module.css';

const photoStyles = [
  { key: 'postcard', image: postcard },
  { key: 'instantPrint', image: instantPrint },
  { key: 'film', image: film },
  { key: 'mosaicWall', image: mosaicWall },
  { key: 'galleryMat', image: galleryMat },
  { key: 'smartPair', image: smartPair },
  { key: 'instantPrintPile', image: instantPrintPile },
  { key: 'colorGlow', image: colorGlow },
] as const;
const ROTATION_INTERVAL = 4000;

export function PhotoStyles() {
  const { t } = useTranslation('home');
  const [current, setCurrent] = useState(0);
  const [picked, setPicked] = useState(false);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const inView = useInView(showcaseRef, { amount: 0.4 });
  const reducedMotion = useReducedMotion();
  const rotating = inView && !picked && !reducedMotion;

  // Show the styles one after another until the visitor picks one
  useEffect(() => {
    if (!rotating) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % photoStyles.length);
    }, ROTATION_INTERVAL);
    return () => clearInterval(timer);
  }, [rotating]);

  const pick = (index: number) => {
    setPicked(true);
    setCurrent(index);
  };

  return (
    <section id="photo-styles" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Label className={styles.label}>{t('photoStyles.label')}</Label>
          <Heading as="h2" serif className={styles.title}>
            <Trans
              i18nKey="photoStyles.heading"
              ns="home"
              components={{ em: <SerifItalic>style</SerifItalic> }}
            />
          </Heading>
          <Text muted className={styles.subtitle}>{t('photoStyles.subtitle')}</Text>
        </motion.div>

        <div className={styles.showcase} ref={showcaseRef}>
          <div className={styles.stage}>
            <MockupPlaceholder variant="ipad" className={styles.ipad}>
              {photoStyles.map(({ key, image }, index) => (
                <img
                  key={key}
                  loading="lazy"
                  src={image}
                  alt={t(`photoStyles.styles.${key}.name`)}
                  aria-hidden={index !== current}
                  className={`${styles.photo} ${index === current ? styles.photoCurrent : ''}`}
                />
              ))}
            </MockupPlaceholder>
          </div>

          <div className={styles.picker}>
            <div className={styles.names}>
              {photoStyles.map(({ key }, index) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={index === current}
                  className={styles.name}
                  onClick={() => pick(index)}
                >
                  {t(`photoStyles.styles.${key}.name`)}
                </button>
              ))}
            </div>
            <Text className={styles.description}>
              {t(`photoStyles.styles.${photoStyles[current].key}.description`)}
            </Text>
            <Text size="sm" muted>{t('photoStyles.premium')}</Text>
          </div>
        </div>
      </div>
    </section>
  );
}
