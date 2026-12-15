import { createFileRoute, useParams, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { fetchNewsItem } from '../../lib/api';
import s from '../../styles/newsdetail.module.css';
import { useTranslation } from 'react-i18next';
import { usePageTitle } from '@/components/usePageTitile.tsx';

const API_BASE = 'https://api.ahpc.edu.kz';

export const Route = createFileRoute('/news/$newsId')({ component: NewsDetail });

function NewsDetail() {
    const { i18n, t } = useTranslation('news');
    const { newsId } = useParams({ strict: false });
    const [news, setNews] = useState<any>(null);
    const [error, setError] = useState(false);
    const lang = i18n.language;

    usePageTitle(news?.title || 'Новость');

    useEffect(() => {
        setNews(null);
        setError(false);
        fetchNewsItem(newsId, lang)
            .then(data => setNews(data))
            .catch(() => setError(true));
    }, [newsId, lang]);

    if (error) return (
        <div className={s.page}>
            <div className={s.errWrap}>
                <p className={s.errTitle}>Не удалось загрузить новость</p>
                <p className={s.errSub}>Попробуйте обновить страницу</p>
                <Link to="/news" className={s.backBtn} style={{ marginTop: '1.5rem' }}>← {t('News')}</Link>
            </div>
        </div>
    );

    if (!news) return (
        <div className={s.page}>
            <div className={s.loadWrap}>
                <div className={s.spinner} />
                <p className={s.loadText}>Загрузка</p>
            </div>
        </div>
    );

    const photo = news.photo;
    const imageUrl = photo?.url
        ? (photo.url.startsWith('http') ? photo.url : `${API_BASE}${photo.url}`)
        : '';
    const imageName = photo?.alternativeText || photo?.name || 'news';
    const title = news.title || '';
    const date = news.date || '';
    const article = news.arcticle || news.short_description || '';

    return (
        <div className={s.page}>
            {/* фиксированная кнопка назад снизу слева */}
            <Link to="/news" className={s.backBtn}>← {t('News')}</Link>

            {/* заголовок на тёмном фоне */}
            <div className={s.hero}>
                <div className={s.heroInner}>
                    {date && <span className={s.articleDate}>{date}</span>}
                    <h1 className={s.articleTitle}>{title}</h1>
                </div>
            </div>

            {/* белая карточка со статьёй */}
            <div className={s.cardWrap}>
                <div className={s.articleCard}>
                    {imageUrl && <img className={s.articleImg} src={imageUrl} alt={imageName} />}
                    <div className={s.articleBody}>
                        <div className={s.articleText}>
                            <p>{article}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
