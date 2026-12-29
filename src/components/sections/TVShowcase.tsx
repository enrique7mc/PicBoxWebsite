import { motion } from 'framer-motion';
import { useTranslation, Trans } from 'react-i18next';
import { Heading, Text, Label, SerifItalic, FrameSlideshow, MockupPlaceholder } from '../ui';
import tvMosaic from '../../assets/screenshots/tv/mosaic.webp';
import tvFilm from '../../assets/screenshots/tv/film.webp';
import tvFill from '../../assets/screenshots/tv/fill.webp';
import ipadPostcard from '../../assets/screenshots/tv/ipad.webp';
import styles from './TVShowcase.module.css';

const points = ['styles', 'library', 'purchase'] as const;

export function TVShowcase() {
  const { t } = useTranslation('home');

  return (
    <section id="apple-tv" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Label className={styles.label}>{t('tvShowcase.label')}</Label>
          <Heading as="h2" serif className={styles.title}>
            <Trans
              i18nKey="tvShowcase.heading"
              ns="home"
              components={{ em: <SerifItalic>big screen</SerifItalic> }}
            />
          </Heading>
          <Text className={styles.subtitle}>{t('tvShowcase.subtitle')}</Text>
        </motion.div>

        <motion.div
          className={styles.devices}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className={styles.tv}>
            <div className={styles.tvScreen}>
              <FrameSlideshow images={[tvMosaic, tvFilm, tvFill]} label={t('tvShowcase.tvLabel')} />
            </div>
          </div>
          <div className={styles.tvStand} />
          <div className={styles.ipad}>
            <MockupPlaceholder variant="ipad-small" image={ipadPostcard} label={t('tvShowcase.ipadLabel')} />
          </div>
        </motion.div>

        <div className={styles.points}>
          {points.map((point) => (
            <div key={point}>
              <Heading as="h3" serif className={styles.pointTitle}>
                {t(`tvShowcase.points.${point}.title`)}
              </Heading>
              <Text size="sm" className={styles.pointText}>
                {t(`tvShowcase.points.${point}.description`)}
              </Text>
            </div>
          ))}
        </div>

        <Text size="sm" className={styles.requirement}>{t('tvShowcase.requirement')}</Text>
      </div>
    </section>
  );
}
