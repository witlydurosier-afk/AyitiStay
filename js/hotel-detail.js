
function getGalleryImages(hotelId) {
    const currentHotel = HOTELS.find(h => h.id === hotelId);
    const bookingUrls = (currentHotel?.gallery || [])
        .map(photo => photo?.url)
        .filter(url => typeof url === 'string' && url.startsWith('http'));

    if (bookingUrls.length) return bookingUrls;

    return [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=75',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&q=75',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=75',
        'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=500&q=75'
    ];
}

let hotel      = null;   
let lbIndex    = 0;      

document.addEventListener('DOMContentLoaded', function () {

    
    const params = new URLSearchParams(window.location.search);
    const id     = parseInt(params.get('id'));

    
    hotel = HOTELS.find(h => h.id === id);

    if (!hotel) {
        
        document.title = 'Hôtel introuvable - AyitiStay';
        document.getElementById('heroName').textContent = 'Hôtel introuvable';
        return;
    }

    
    document.title = hotel.name + ' - AyitiStay';

    
    fillHero();
    fillDescription();
    fillAmenities();
    fillGallery();
    fillRooms();
    fillBookingForm();
});

function fillHero() {

    
    document.getElementById('detailHero').style.background = 'var(--blue)';

    
    const heroEl = document.getElementById('detailHero');
    if (hotel.image) {
        const heroImg = document.createElement('img');
        heroImg.src       = hotel.image;
        heroImg.className = 'detail-hero-img';
        heroImg.alt       = hotel.name;
        heroEl.insertBefore(heroImg, heroEl.firstChild);
    }

    
    document.getElementById('heroBg').innerHTML = '<i class="fa-solid fa-hotel" aria-hidden="true"></i>';

    
    document.getElementById('heroStars').textContent = '★'.repeat(hotel.stars);

    
    document.getElementById('heroName').textContent = hotel.name;

    
    document.getElementById('heroLocation').textContent = `${hotel.city}, Haïti - ${hotel.address}`;

    
    document.getElementById('heroScore').textContent = `${hotel.score} - ${hotel.scoreLabel}`;

    
    const info = document.getElementById('heroStars').parentElement;
    const favBtn = document.createElement('button');
    favBtn.id        = 'heroFavBtn';
    favBtn.className = 'hero-fav-btn';
    favBtn.textContent = isFav(hotel.id) ?'Dans mes favoris' : 'Ajouter aux favoris';
    favBtn.onclick   = toggleHeroFav;
    info.appendChild(favBtn);
}

function toggleHeroFav() {
    const result = toggleFav(hotel.id);   
    if (result === null) return;
    const btn = document.getElementById('heroFavBtn');
    btn.textContent = result ?'Dans mes favoris' : 'Ajouter aux favoris';
}

function fillDescription() {

    
    document.getElementById('hotelDesc').textContent = hotel.desc;

    
    const badgeClasses = ['badge-green', 'badge-blue', 'badge-coral'];
    document.getElementById('hotelBadges').innerHTML = hotel.badges
        .map((b, i) => `<span class="badge ${badgeClasses[i % 3]}">${b}</span>`)
        .join('');

    
    const hasPhone = hotel.phone && hotel.phone !== 'Non disponible';
    const hasEmail = hotel.email && hotel.email.includes('@');
    const phoneHtml = hasPhone ?`<a href="tel:${hotel.phone}">${hotel.phone}</a>` : 'Non disponible';
    const emailHtml = hasEmail ?`<a href="mailto:${hotel.email}">${hotel.email}</a>` : 'Non disponible';
    document.getElementById('hotelContact').innerHTML = `
        <span><i class="fa-solid fa-phone" aria-hidden="true"></i> ${phoneHtml}</span>
        <span><i class="fa-solid fa-envelope" aria-hidden="true"></i> ${emailHtml}</span>
    `;

    
    document.getElementById('mapAddress').textContent = hotel.address;
}

function fillAmenities() {
    const container = document.getElementById('hotelAmenities');

    container.innerHTML = hotel.amenities.map(a => {
        
        const parts = a.split(' ');
        const icon  = parts[0];
        const text  = parts.slice(1).join(' ');
        return `<div class="amenity-item"><span>${icon}</span><span>${text}</span></div>`;
    }).join('');
}

function fillGallery() {

    const galleryItems = Array.isArray(hotel.gallery) ?hotel.gallery : [];

    
    document.getElementById('galleryCount').textContent = `${galleryItems.length} photos`;

    
    const grid = document.getElementById('galleryGrid');

    
    const galleryImgs = getGalleryImages(hotel.id);

    grid.innerHTML = galleryItems.map((photo, index) => {
        const imgUrl = photo.url || galleryImgs[index % galleryImgs.length];
        const label  = photo.label || `Photo ${index + 1}`;
        const icon   = '<i class="fa-solid fa-camera" aria-hidden="true"></i>';
        return `
        <div class="gallery-item" onclick="openLightbox(${index})" title="${label}">
            <img src="${imgUrl}" alt="${label}" loading="lazy" onerror="this.style.display='none'">
            <div class="gi-emoji" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:1.5rem;opacity:.5;z-index:0">${icon}</div>
            <div class="gi-label">${label}</div>
        </div>`;
    }).join('');
}

function openLightbox(index) {
    lbIndex = index;
    refreshLightbox();
    document.getElementById('lightbox').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('show');
    document.body.style.overflow = '';
}

function lbNavigate(direction) {
    lbIndex = (lbIndex + direction + hotel.gallery.length) % hotel.gallery.length;
    refreshLightbox();
}

function refreshLightbox() {
    const photo   = hotel.gallery[lbIndex];
    const imgs    = getGalleryImages(hotel.id);
    const imgUrl  = photo.url || imgs[lbIndex % imgs.length];
    const label   = photo.label || `Photo ${lbIndex + 1}`;
    const icon    = '<i class="fa-solid fa-camera" aria-hidden="true"></i>';

    const lbImg = document.getElementById('lbImage');
    lbImg.innerHTML = `<img src="${imgUrl}" alt="${label}" style="width:100%;height:100%;object-fit:cover;border-radius:8px" onerror="this.outerHTML='<div class=lb-emoji>${icon}</div>'">`;

    document.getElementById('lbTitle').textContent   = label;
    document.getElementById('lbHotel').textContent   = hotel.name;
    document.getElementById('lbCounter').textContent = `${lbIndex + 1} / ${hotel.gallery.length}`;
}

document.addEventListener('keydown', function (e) {
    if (!document.getElementById('lightbox').classList.contains('show')) return;
    if (e.key === 'ArrowRight') lbNavigate(+1);
    if (e.key === 'ArrowLeft')  lbNavigate(-1);
    if (e.key === 'Escape')     closeLightbox();
});

document.getElementById('lightbox')?.addEventListener('click', function (e) {
    if (e.target === this) closeLightbox();
});

function fillRooms() {
    const container = document.getElementById('roomsList');

    container.innerHTML = hotel.rooms.map((room, i) => `
        <div class="room-card">

            <div class="room-thumb" style="background: linear-gradient(135deg, ${hotel.gradient})">
                <i class="fa-solid fa-bed" aria-hidden="true"></i>
            </div>

            <div class="room-info">
                <div class="room-name">${room.name}</div>
                <div class="room-feat">${room.features}</div>
                <div class="room-price">
                    $${room.price} <span>/ nuit</span>
                </div>
            </div>

            <button
                class="btn-select-room"
                onclick="selectRoom(${i})"
            >
                Sélectionner
            </button>

        </div>
    `).join('');
}

function selectRoom(roomIndex) {
    const select = document.getElementById('bookRoom');
    select.value = hotel.rooms[roomIndex].price;
    calculatePrice();

    
    document.querySelector('.booking-card').scrollIntoView({ behavior: 'smooth' });
    showToast(`${hotel.rooms[roomIndex].name} sélectionnée`);
}

function fillBookingForm() {

    
    document.getElementById('bookCheckin').value  = todayPlus(1);
    document.getElementById('bookCheckout').value = todayPlus(3);

    
    const select = document.getElementById('bookRoom');
    select.innerHTML = hotel.rooms.map(r =>
        `<option value="${r.price}">${r.name} - $${r.price}/nuit</option>`
    ).join('');

    
    calculatePrice();
}

function calculatePrice() {

    const checkin  = document.getElementById('bookCheckin').value;
    const checkout = document.getElementById('bookCheckout').value;

    if (!checkin || !checkout) return;

    
    const nights = countNights(checkin, checkout);   

    
    const pricePerNight = parseInt(document.getElementById('bookRoom').value) || hotel.price;

    const subtotal = nights * pricePerNight;
    const taxes    = Math.round(subtotal * 0.15);
    const total    = subtotal + taxes;

    
    document.getElementById('priceNights').textContent   = `${nights} nuit${nights > 1 ?'s' : ''} x $${pricePerNight}`;
    document.getElementById('priceSubtotal').textContent = `$${subtotal}`;
    document.getElementById('priceTax').textContent      = `$${taxes}`;
    document.getElementById('priceTotal').textContent    = `$${total}`;

    
    document.getElementById('priceSummary').style.display = 'block';
}

function doBooking() {

    
    const user = getUser();   
    if (!user) {
        showModal('login');
        showToast('Connectez-vous pour réserver');
        return;
    }

    const checkin  = document.getElementById('bookCheckin').value;
    const checkout = document.getElementById('bookCheckout').value;

    
    if (!checkin || !checkout) {
        showToast('Veuillez choisir des dates');
        return;
    }

    if (new Date(checkout) <= new Date(checkin)) {
        showToast('La date de départ doit être après l\'arrivée');
        return;
    }

    
    const roomSelect  = document.getElementById('bookRoom');
    const roomName    = roomSelect.options[roomSelect.selectedIndex].text.split(' - ')[0];
    const guests      = document.getElementById('bookGuests').value;
    const total       = document.getElementById('priceTotal').textContent;

    
    const ref = 'HT-' + Math.random().toString(36).substr(2, 6).toUpperCase();

    
    saveBooking({
        ref,
        hotelId:  hotel.id,
        hotel:    hotel.name,
        city:     hotel.city,
        emoji:    hotel.emoji,
        room:     roomName,
        checkin,
        checkout,
        guests,
        total,
        date:     new Date().toISOString()
    });

    
    const params = new URLSearchParams({ ref, hotel: hotel.name, room: roomName, checkin, checkout, guests, total });
    window.location.href = 'confirmation.html?' + params.toString();
}

