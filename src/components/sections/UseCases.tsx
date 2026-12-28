import { motion } from 'framer-motion';
import { useTranslation, Trans } from 'react-i18next';
import { Heading, Text, SerifItalic } from '../ui';
import officeImage from '../../assets/screenshots/rooms/office.webp';
import entrywayImage from '../../assets/screenshots/rooms/entryway.webp';
import livingRoomImage from '../../assets/screenshots/rooms/living-room.webp';
import nightstandImage from '../../assets/screenshots/rooms/nightstand.webp';
import styles from './UseCases.module.css';

const useCases = [
  { key: 'family', image: livingRoomImage },
  { key: 'homeOffice', image: officeImage },
  { key: 'entryway', image: entrywayImage },
  { key: 'nightstand', image: nightstandImage },
] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4 },
  },
};

export function UseCases() {
  const { t } = useTranslation('home');

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Heading as="h2" serif className={styles.title}>
            <Trans i18nKey="useCases.heading" ns="home">
              Perfect for <SerifItalic>every</SerifItalic> home
            </Trans>
          </Heading>
          <Text muted className={styles.subtitle}>
            {t('useCases.subtitle')}
          </Text>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {useCases.map(({ key, image }) => (
            <motion.article key={key} className={styles.card} variants={itemVariants}>
              <img src={image} alt="" loading="lazy" className={styles.cardImage} />
              <div className={styles.cardText}>
                <Text className={styles.cardTitle}>{t(`useCases.cases.${key}.title`)}</Text>
                <Text size="sm" muted>{t(`useCases.cases.${key}.description`)}</Text>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
