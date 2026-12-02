import { createFileRoute } from '@tanstack/react-router'
import styles from './collegeMission.module.css'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/components/usePageTitile.tsx'

export const Route = createFileRoute('/collegeMission/')({
    component: RouteComponent,
})

function RouteComponent() {
    const { t } = useTranslation('collegeMission')
    usePageTitle('Миссия колледжа')

    const values = [
        { title: t('pillar1Title'), desc: t('pillar1Desc') },
        { title: t('pillar2Title'), desc: t('pillar2Desc') },
        { title: t('pillar3Title'), desc: t('pillar3Desc') },
        { title: t('pillar4Title'), desc: t('pillar4Desc') },
    ]

    return (
        <>
            <div className={styles.headContent}>
                <div className={styles.headContentHashtag}>
                    <h1>{t('title')}</h1>
                </div>
            </div>

            <section className={styles.missionSection}>
                <div className={styles.missionInner}>
                    <div>
                        <p className={styles.missionLabel}>{t('missionLabel')}</p>
                        <h2 className={styles.missionHeading}>{t('title')}</h2>
                        <div className={styles.missionBody}>
                            <p className={styles.missionText}>{t('mission')}</p>
                        </div>
                    </div>

                    <div className={styles.missionRight}>
                        <p className={styles.missionRightLabel}>{t('valuesLabel')}</p>
                        <div className={styles.valuesList}>
                            {values.map((v, i) => (
                                <div className={styles.valueItem} key={i}>
                                    <span className={styles.valueNumber}>0{i + 1}</span>
                                    <div className={styles.valueContent}>
                                        <h3>{v.title}</h3>
                                        <p>{v.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.pillarsSection}>
                <div className={styles.pillarsInner}>
                    <h2 className={styles.sectionHeading}>{t('pillarsTitle')}</h2>
                    <div className={styles.pillarsGrid}>
                        {values.map((v, i) => (
                            <div className={styles.pillarCard} key={i}>
                                <p className={styles.pillarIndex}>{t('pillarLabel')} {String(i + 1).padStart(2, '0')}</p>
                                <h3>{v.title}</h3>
                                <p>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
