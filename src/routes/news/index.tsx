import { createFileRoute, Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { fetchNewsList } from '../../lib/api';
import s from '../../styles/newspage.module.css';
import { usePageTitle } from '@/components/usePageTitile.tsx';

const API_BASE = 'https://api.ahpc.edu.kz';

export const Route = createFileRoute('/news/')({ component: NewsPage });

function SkeletonCard() {
    return (
        <div className={s.skeleton}>
            <div className={s.skelImg} />
            <div className={s.skelBody}>
                <div className={s.skelLine} style={{ width: '32%' }} />
                <div className={s.skelLine} style={{ width: '90%' }} />
                <div className={s.skelLine} style={{ width: '75%' }} />
                <div className={s.skelLine} style={{ width: '55%', marginTop: '0.3rem' }} />
                <div className={s.skelLine} style={{ width: '40%', height: '2rem', marginTop: '0.5rem' }} />
            </div>
        </div>
    );
}

function NewsPage() {
    usePageTitle('Новости');
    const { t, i18n } = useTranslation('news');
    const [items, setItems] = useState<any[]>([]);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState('');
    const [dQuery, setDQuery] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const lang = i18n.language;

    useEffect(() => {
        const t = setTimeout(() => { setDQuery(query); setPage(1); }, 350);
        return () => clearTimeout(t);
    }, [query]);

    useEffect(() => { setPage(1); }, [lang]);

    useEffect(() => {
        setLoading(true);
        setError(false);
        fetchNewsList(lang, page, dQuery)
            .then(({ data, pagination }) => {
                setItems(data);
                setTotalPages(pagination.pageCount || 1);
                setLoading(false);
            })
            .catch(() => { setError(true); setLoading(false); });
    }, [lang, page, dQuery]);

    const goTo = (p: number) => {
        if (p < 1 || p > totalPages) return;
        setPage(p);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const renderPages = () => {
        if (totalPages <= 1) return null;
        const list: (number | '...')[] = [];
        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) list.push(i);
        } else {
            list.push(1);
            if (page > 3) list.push('...');
            for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) list.push(i);
            if (page < totalPages - 2) list.push('...');
            list.push(totalPages);
        }
        return (
            <div className={s.pagination}>
                <button className={s.pgBtn} onClick={() => goTo(page - 1)} disabled={page === 1}>←</button>
                {list.map((p, i) =>
                    p === '...'
                        ? <span key={`d${i}`} className={s.pgDots}>…</span>
                        : <button key={p} className={`${s.pgBtn} ${p === page ? s.pgActive : ''}`} onClick={() => goTo(p as number)}>{p}</button>
                )}
                <button className={s.pgBtn} onClick={() => goTo(page + 1)} disabled={page === totalPages}>→</button>
            </div>
        );
    };

    return (
        <div className={s.page}>
            <div className={s.header}>
                <div className={s.headerInner}>
                    <h1 className={s.heading}>{t('News')}</h1>
                    <div className={s.searchBox}>
                        <input
                            className={s.searchInput}
                            type="text"
                            placeholder={t('Search placeholder') || 'Поиск...'}
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                        />
                        <svg className={s.searchIcon} width="15" height="15" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7,0C4.24,0,2,2.24,2,5c0,1.2,0.44,2.29,1.15,3.15L0,11.29L0.71,12l3.14-3.14C4.71,9.56,5.8,10,7,10c2.76,0,5-2.24,5-5S9.76,0,7,0z M7,9C4.79,9,3,7.21,3,5s1.79-4,4-4s4,1.79,4,4S9.21,9,7,9z" fill="#fff"/>
                        </svg>
                    </div>
                </div>
            </div>

            <div className={s.content}>
                {error ? (
                    <div className={s.errorWrap}>
                        <h2>Не удалось загрузить новости</h2>
                        <p>Попробуйте обновить страницу</p>
                    </div>
                ) : (
                    <>
                        <div className={s.grid}>
                            {loading
                                ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
                                : items.length === 0
                                    ? <div className={s.empty}>Новости не найдены</div>
                                    : items.map(item => {
                                        const photo = item.photo;
                                        const url = photo?.url
                                            ? (photo.url.startsWith('http') ? photo.url : `${API_BASE}${photo.url}`)
                                            : '';
                                        return (
                                            <div className={s.card} key={item.id}>
                                                <div className={s.imgWrap}>
                                                    {url
                                                        ? <img src={url} alt={photo?.alternativeText || 'news'} loading="lazy" />
                                                        : (
                                                            <div className={s.imgPlaceholder}>
                                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                                                                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                                                                    <circle cx="8.5" cy="8.5" r="1.5"/>
                                                                    <path d="M21 15l-5-5L5 21"/>
                                                                </svg>
                                                            </div>
                                                        )}
                                                </div>
                                                <div className={s.cardBody}>
                                                    {item.date && <div className={s.cardDate}>{item.date}</div>}
                                                    <div className={s.cardTitle}>{item.title || ''}</div>
                                                    {item.short_description && <div className={s.cardDesc}>{item.short_description}</div>}
                                                    <div className={s.cardFooter}>
                                                        <Link to={`/news/${item.documentId}` as any} className={s.cardBtn}>
                                                            {t('Read')} →
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })
                            }
                        </div>
                        {!loading && renderPages()}
                    </>
                )}
            </div>
        </div>
    );
}
