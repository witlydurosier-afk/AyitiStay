

let activeFilter = 'all';
let activeHotels = [...HOTELS];

function normalizeText(value) {
    return String(value || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
}

function isSameCity(a, b) {
    return normalizeText(a) === normalizeText(b);
}

function hotelHasAmenity(hotel, pattern) {
    return (hotel.amenities || []).some(a => pattern.test(normalizeText(a)));
}

function populateCityOptions() {
    const select = document.getElementById('searchVille');
    if (!select) return;

    const cities = [...new Set(HOTELS.map(h => h.city).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b, 'fr', { sensitivity: 'base' }));

    select.innerHTML = `
        <option value="">Toutes les villes</option>
        ${cities.map(c => `<option value="${c}">${c}</option>`).join('')}
    `;
}

document.addEventListener('DOMContentLoaded', function () {

    
    document.getElementById('searchCheckin').value  = todayPlus(1);
    document.getElementById('searchCheckout').value = todayPlus(3);

    
    populateCityOptions();

    
    readUrlParams();

    
    renderList(activeHotels);
});

function readUrlParams() {
    const params = new URLSearchParams(window.location.search);

    
    const ville = params.get('ville');
    if (ville) {
        activeHotels = HOTELS.filter(h => isSameCity(h.city, ville));
        const villeLabel = activeHotels[0]?.city || ville;
        document.getElementById('searchVille').value = villeLabel;
        updateResultsHeader(villeLabel, activeHotels.length);
        return;
    }

    
    const checkin  = params.get('checkin');
    const checkout = params.get('checkout');
    if (checkin)  document.getElementById('searchCheckin').value  = checkin;
    if (checkout) document.getElementById('searchCheckout').value = checkout;

    
    const guests = params.get('guests');
    if (guests) {
        const sel = document.getElementById('searchGuests');
        for (const opt of sel.options) {
            if (opt.value === guests) { opt.selected = true; break; }
        }
    }

    
    activeHotels = [...HOTELS];
    updateResultsHeader('', HOTELS.length);
}

function applySearch() {
    const ville    = document.getElementById('searchVille').value;
    const checkin  = document.getElementById('searchCheckin').value;
    const checkout = document.getElementById('searchCheckout').value;

    if (checkin && checkout && new Date(checkout) <= new Date(checkin)) {
        showToast('La date de depart doit etre apres l\'arrivee');
        return;
    }

    if (ville) {
        activeHotels = HOTELS.filter(h => isSameCity(h.city, ville));
    } else {
        activeHotels = [...HOTELS];
    }

    activeFilter = 'all';
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    document.querySelector('.chip').classList.add('active');

    updateResultsHeader(ville, activeHotels.length);
    renderList(activeHotels);
}

function setFilter(filterKey, chipEl) {

    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chipEl.classList.add('active');

    activeFilter = filterKey;

    const villeSelectionnee = document.getElementById('searchVille').value;
    const base = villeSelectionnee
        ?HOTELS.filter(h => isSameCity(h.city, villeSelectionnee))
        : [...HOTELS];

    let filtered;

    switch (filterKey) {
        case 'all':
            filtered = base;
            break;

        case 'stars-5':
            filtered = base.filter(h => h.stars === 5);
            break;

        case 'stars-4':
            filtered = base.filter(h => h.stars === 4);
            break;

        case 'stars-3':
            filtered = base.filter(h => h.stars === 3);
            break;

        case 'price-low':
            filtered = base.filter(h => h.price < 100);
            break;

        case 'price-mid':
            filtered = base.filter(h => h.price >= 100 && h.price <= 200);
            break;

        case 'price-high':
            filtered = base.filter(h => h.price > 200);
            break;

        case 'piscine':
            filtered = base.filter(h => hotelHasAmenity(h, /(piscine|pool|swimming)/));
            break;

        case 'plage':
            filtered = base.filter(h => hotelHasAmenity(h, /(plage|beach|ocean|sea|waterfront)/));
            break;

        case 'spa':
            filtered = base.filter(h => hotelHasAmenity(h, /(spa|wellness|massage)/));
            break;

        default:
            filtered = base;
    }

    activeHotels = filtered;
    updateResultsHeader(villeSelectionnee, filtered.length);
    renderList(filtered);
}

function sortResults() {
    const criterion = document.getElementById('sortSelect').value;
    const sorted = [...activeHotels];

    switch (criterion) {
        case 'price-asc':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'stars-desc':
            sorted.sort((a, b) => b.stars - a.stars);
            break;
        case 'score-desc':
            sorted.sort((a, b) => b.score - a.score);
            break;
        default:
            sorted.sort((a, b) => b.score - a.score);
    }

    renderList(sorted);
}

function renderList(hotels) {
    const container = document.getElementById('hotelsList');
    if (!container) return;

    if (hotels.length === 0) {
        container.innerHTML = `
        <div class="empty-state">
            <div class="es-icon"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></div>
            <p>Aucun hotel trouve pour ces criteres.</p>
            <button class="btn-primary" style="margin-top:16px" onclick="resetFilters()">
                Voir tous les hotels
            </button>
        </div>`;
        return;
    }

    container.innerHTML = hotels.map(h => buildHotelCard(h)).join('');
}

function resetFilters() {
    activeHotels = [...HOTELS];
    activeFilter = 'all';

    document.getElementById('searchVille').value = '';
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    document.querySelector('.chip').classList.add('active');

    updateResultsHeader('', HOTELS.length);
    renderList(HOTELS);
}

function updateResultsHeader(ville, count) {
    const title = document.getElementById('resultsTitle');
    const sub   = document.getElementById('resultsSub');

    if (ville) {
        title.textContent = `Hotels a ${ville}`;
    } else {
        title.textContent = 'Tous les hotels en Haiti';
    }

    sub.textContent = `${count} etablissement${count > 1 ?'s' : ''} trouve${count > 1 ?'s' : ''}`;
}
