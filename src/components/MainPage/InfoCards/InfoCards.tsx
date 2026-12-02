import React, { useEffect, useRef } from 'react';
import styles from './InfoCards.module.css';
import {useTranslation} from "react-i18next";

function animateValue(ref: React.RefObject<HTMLElement | null>, end: number, duration: number) {
    let start = 0;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        if (ref.current) {
            ref.current.textContent = value.toLocaleString(); // добавляет пробелы
        }
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };

    window.requestAnimationFrame(step);
}

export default function InfoCards() {
    const studentsRef = useRef(null);
    const graduatesRef = useRef(null);
    const specialtiesRef = useRef(null);
    const { t } = useTranslation();

    useEffect(() => {
        animateValue(studentsRef, 2359 , 700);
        animateValue(graduatesRef, 20000, 700);
        animateValue(specialtiesRef, 12, 700);
    }, []);

    return (
        <div className={styles.infoCards}>


            <div className={styles.cardsItem}>
                <div className={styles.itemTitle}>
                    <span ref={studentsRef} aria-label="2359 студентов">0</span>
                </div>
                <div className={styles.itemSubtitle}>
                    <p>{t('students')}</p>
                </div>
            </div>

            <div className={styles.cardsItem}>
                <div className={styles.itemTitle}>
                    <span ref={graduatesRef} aria-label="20000 выпускников">0</span>
                </div>
                <div className={styles.itemSubtitle}>
                    <p>{t('graduates')}</p>
                </div>
            </div>

            <div className={styles.cardsItem}>
                <div className={styles.itemTitle}>
                    <span ref={specialtiesRef} aria-label="12 специальностей">0</span>
                </div>
                <div className={styles.itemSubtitle}>
                    <p>{t('specialties')}</p>
                </div>
            </div>
        </div>
    );
}
