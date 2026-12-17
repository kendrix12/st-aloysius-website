import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// SUPABASE CONNECTION

const SUPABASE_URL = 'https://iskfzsyubayrnhpwdwym.supabase.co';

const SUPABASE_KEY = 'sb_publishable_ld0HrPMaJgBt-Y5WswlNVQ_1J0Zwcoq';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

console.log('St Aloysius website connected to Supabase!');
// LOAD PUBLISHED SCHOOL NEWS

async function loadNews() {
    const { data, error } = await supabase
        .from('news')
        .select('*')
        .eq('is_published', true)
        .order('published_at', { ascending: false });

    if (error) {
        console.error('Error loading news:', error);
        return;
    }

    const newsContainer = document.querySelector('.news-container');

    newsContainer.innerHTML = '';

    if (data.length === 0) {
        newsContainer.innerHTML = '<p>No news available at the moment.</p>';
        return;
    }

    data.forEach(article => {
        const card = document.createElement('div');
        card.className = 'news-card';

        const title = document.createElement('h3');
        title.textContent = article.title;
const date = document.createElement('p');

date.textContent = article.published_at
    ? new Date(article.published_at).toLocaleDateString('en-GB')
    : '';

        const category = document.createElement('p');
        category.textContent = article.category;

        const content = document.createElement('p');
        content.textContent = article.content;

if (article.image_url) {
    const image = document.createElement('img');
    image.src = article.image_url;
    image.alt = article.title;
    image.className = 'news-image';
    card.appendChild(image);
}

card.append(title, date, category, content);

        newsContainer.appendChild(card);
    });
}

loadNews();
