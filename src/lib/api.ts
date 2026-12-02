const API_BASE = 'https://api.ahpc.edu.kz/api';

export async function fetchNewsList(locale: string) {
    const params = new URLSearchParams({
        locale,
        sort: 'createdAt:desc',
        'pagination[pageSize]': '12',
        'fields[0]': 'title',
        'fields[1]': 'description',
        'fields[2]': 'slug',
        'fields[3]': 'createdAt',
        'populate[cover][fields][0]': 'url',
        'populate[cover][fields][1]': 'formats',
        'populate[cover][fields][2]': 'alternativeText',
    });
    const response = await fetch(`${API_BASE}/newss?${params}`);
    if (!response.ok) throw new Error('Ошибка при загрузке новостей');
    const data = await response.json();
    return data.data;
}

export async function fetchNewsItem(newsId: string | undefined, locale: string) {
    const params = new URLSearchParams({
        locale,
        'fields[0]': 'title',
        'fields[1]': 'description',
        'fields[2]': 'content',
        'fields[3]': 'createdAt',
        'populate[cover][fields][0]': 'url',
        'populate[cover][fields][1]': 'formats',
        'populate[cover][fields][2]': 'alternativeText',
    });
    const response = await fetch(`${API_BASE}/newss/${newsId}?${params}`);
    if (!response.ok) throw new Error('Ошибка при загрузке новости');
    const data = await response.json();
    return data.data;
}

export async function fetchExamsList(locale: string) {
    const params = new URLSearchParams({
        locale,
        sort: 'createdAt:desc',
        'pagination[pageSize]': '20',
        'fields[0]': 'title',
        'fields[1]': 'date',
        'fields[2]': 'description',
        'fields[3]': 'createdAt',
    });
    const response = await fetch(`${API_BASE}/exams?${params}`);
    if (!response.ok) throw new Error('Ошибка при загрузке экзаменов');
    const data = await response.json();
    return data.data;
}
