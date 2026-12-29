import { useTranslation } from 'react-i18next';
import { PageWrapper } from "../components/layout";
import { SEO } from '../components/SEO';
import { FAQItem } from "../components/ui";
import styles from "./FAQPage.module.css";

const sections = [
  'gettingStarted',
  'automation',
  'privacy',
  'compatibility',
  'features',
  'performance',
  'purchase',
  'photos',
] as const;
const specialSections = ['troubleshooting', 'tips'] as const;

export function FAQPage() {
  const { t } = useTranslation('faq');
  const items = t('items', { returnObjects: true });

  // FAQ structured data for rich search results
  const faqStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      ...items.gettingStarted,
      ...items.automation,
      ...items.privacy,
      ...items.features,
    ].slice(0, 10).map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <PageWrapper footerVariant="minimal">
      <SEO
        title={t('seo.title', 'Frequently Asked Questions')}
        description={t('seo.description', 'Find answers to common questions about PicBox. Learn about setup, features, automation, privacy, and troubleshooting for your digital photo frame.')}
        structuredData={faqStructuredData}
      />
      <article className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>{t('page.title')}</h1>
          <p className={styles.intro}>
            {t('page.intro')}
          </p>
        </header>

        {sections.map((section) => (
          <section key={section} className={styles.section}>
            <h2 className={styles.categoryTitle}>{t(`sections.${section}`)}</h2>
            <div className={styles.faqList}>
              {items[section].map((item) => (
                <FAQItem key={item.question} question={item.question} answer={item.answer} />
              ))}
            </div>
          </section>
        ))}

        {specialSections.map((section) => (
          <section key={section} className={`${styles.section} ${styles.specialSection}`}>
            <h2 className={styles.categoryTitle}>{t(`sections.${section}`)}</h2>
            <p className={styles.sectionIntro}>{t(`intros.${section}`)}</p>
            <div className={styles.faqList}>
              {items[section].map((item) => (
                <FAQItem key={item.question} question={item.question} answer={item.answer} />
              ))}
            </div>
          </section>
        ))}

        <section className={styles.contact}>
          <h2 className={styles.categoryTitle}>{t('sections.stillQuestions')}</h2>
          <p>
            {t('contact.text')}{" "}
            <a href="mailto:support@xemc.dev" className={styles.link}>
              {t('contact.email')}
            </a>.
          </p>
        </section>
      </article>
    </PageWrapper>
  );
}
