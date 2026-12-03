import { createFileRoute, useParams } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { fetchNewsItem } from '../../lib/api';
import styles from '../../styles/newsdetail.module.css';
import {useTranslation} from "react-i18next";

// Базовый URL для изображений
const API_BASE_URL = 'https://api.ahpc.edu.kz';

export const Route = createFileRoute('/news/$newsId')({
    component: NewsDetail,
});

function NewsDetail() {
    const { i18n } = useTranslation();
    const { newsId } = useParams({ strict: false });
    const [news, setNews] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);
    const currentLang = i18n.language

    useEffect(() => {
        fetchNewsItem(newsId, currentLang)
            .then((data) => {
                setNews(data);
            })
            .catch((err) => {
                console.error('Ошибка при запросе:', err);
                setError('Ошибка при загрузке новости');
            });
    }, [newsId, currentLang]);

    if (error) return <div>{error}</div>;
    if (!news) return <div>Загрузка...</div>;

    const photo = news.photo;
    let imageUrl = '';
    if (photo?.url) {
        imageUrl = photo.url.startsWith('http')
            ? photo.url
            : `${API_BASE_URL}${photo.url}`;
    }

    const imageName = photo?.alternativeText || photo?.name || 'news image';
    const title = news.title || '';
    const itemDate = news.date || '';
    const article = news.arcticle || news.short_description || '';

    return (
        <div className={styles.newsContainer}>
            <p className={styles.newsDate}>{itemDate}</p>
            <h1 className={styles.newsTitle}>{title}</h1>
            {imageUrl && <img className={styles.newsImage} src={imageUrl} alt={imageName} />}
            <div className={styles.newsContent}>
                <p>{article}</p>
            </div>
        </div>
    );
}