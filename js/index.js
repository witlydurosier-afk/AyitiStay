

const DEST_IMAGES = {
    'Petionville':       'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&q=75',
    'Port-au-Prince':    'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&q=75',
    'Jacmel':            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=75',
    'Cap-Haitien':       'https://images.unsplash.com/photo-1455587734955-081b22074882?w=500&q=75',
    'Cap-Haïtien':       'https://images.unsplash.com/photo-1455587734955-081b22074882?w=500&q=75',
    'Cote des Arcadins': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&q=75',
    'Montrouis':         'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=500&q=75',
    'Arcahaie':          'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=500&q=75',
    'Kenscoff':          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=75'
};

const MAP_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;

function normalizeText(value) {
    return String(value || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function pickDestinationImage(city) {
    if (DEST_IMAGES[city]) return DEST_IMAGES[city];
    const normalized = normalizeText(city);
    const key = Object.keys(DEST_IMAGES).find(k => normalizeText(k) === normalized);
    return key ? DEST_IMAGES[key] : '';
}

function populateHomeDestinationOptions() {
    const select = document.getElementById('homeDestination');
    if (!select) return;

    const cities = [...new Set(HOTELS.map(h => h.city).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b, 'fr', { sensitivity: 'base' }));

    select.innerHTML = `
        <option value="">Toutes les villes</option>
        ${cities.map(c => `<option value="${c}">${c}</option>`).join('')}
    `;
}

document.addEventListener('DOMContentLoaded', function () {
    populateHomeDestinationOptions();
    initDates();
    renderDestinations();
    renderFeatured();
});

function initDates() {
    const ci = document.getElementById('homeCheckin');
    const co = document.getElementById('homeCheckout');
    if (ci) ci.value = todayPlus(1);
    if (co) co.value = todayPlus(3);
}

function renderDestinations() {
    const container = document.getElementById('destinations');
    if (!container) return;

    const citiesWithHotels = CITIES.filter(c => HOTELS.some(h => h.city === c.name));
    container.innerHTML = citiesWithHotels.map((city, i) => {
        const count = HOTELS.filter(h => h.city === city.name).length;
        const img   = pickDestinationImage(city.name);
        const isTop = i < 3;
        return `
        <a href="hotels.html?ville=${encodeURIComponent(city.name)}" class="dest-card">
            ${img ? `<img class="dest-img" src="${img}" alt="${city.name}" loading="lazy">` : ''}
            <div class="dest-emoji-bg">${MAP_ICON}</div>
            <div class="dest-overlay"></div>
            ${isTop ? `<span class="dest-tag">Top</span>` : ''}
            <div class="dest-lbl">
                <div class="city">${city.name}</div>
                <div class="count">${count} hotel${count > 1 ? 's' : ''}</div>
            </div>
        </a>`;
    }).join('');
}

function renderFeatured() {
    const container = document.getElementById('featuredHotels');
    if (!container) return;

    const featured = HOTELS.filter(h => h.score >= 8.5).slice(0, 6);
    container.innerHTML = featured.map(h => buildHotelCard(h)).join('');
}

function doSearch() {
    const ville    = document.getElementById('homeDestination').value;
    const checkin  = document.getElementById('homeCheckin').value;
    const checkout = document.getElementById('homeCheckout').value;
    const guests   = document.getElementById('homeGuests').value;

    const params = new URLSearchParams();
    if (ville)    params.set('ville', ville);
    if (checkin)  params.set('checkin', checkin);
    if (checkout) params.set('checkout', checkout);
    if (guests)   params.set('guests', guests);

    window.location.href = 'hotels.html?' + params.toString();
}

function subscribeNewsletter() {
    const input = document.getElementById('newsletterEmail');
    if (!input) return;

    const email = input.value.trim();
    if (!email || !email.includes('@')) {
        showToast('Veuillez entrer un email valide');
        return;
    }

    input.value = '';
    showToast('Merci ! Vous etes abonne(e) a la newsletter AyitiStay.');
}
