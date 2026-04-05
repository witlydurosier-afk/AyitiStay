

document.addEventListener('DOMContentLoaded', function () {

    const user = getUser(); 

    if (!user) {
        
        document.getElementById('notLoggedSection').style.display = 'block';
        document.getElementById('loggedSection').style.display    = 'none';
        return;
    }

    
    document.getElementById('notLoggedSection').style.display = 'none';
    document.getElementById('loggedSection').style.display    = 'block';

    
    fillHeader(user);
    fillBookings();
    fillFavs();
    fillInfoForm(user);
    fillStats();

    
    document.getElementById('profileLogoutBtn').addEventListener('click', logoutUser);
});

function fillHeader(user) {
    document.getElementById('profileAv').textContent    = user.initials;
    document.getElementById('profileName').textContent  = user.firstName + ' ' + user.lastName;
    document.getElementById('profileEmail').textContent = user.email;

    
    const count = getBookings().length;
    document.getElementById('profileBkgCount').textContent =
        count + ' séjour' + (count > 1 ?'s' : '');
}

function fillBookings() {
    const container = document.getElementById('profileBookings');
    const bookings  = getBookings(); 

    if (bookings.length === 0) {
        container.innerHTML = '<p class="empty-msg">Aucune réservation pour le moment.</p>';
        return;
    }

    
    const recent = [...bookings].reverse().slice(0, 5);

    container.innerHTML = recent.map(b => `
        <div class="booking-item" onclick="window.location.href='hotels.html'">
            <span class="booking-icon">${b.emoji || '🏨'}</span>
            <div>
                <div class="booking-hotel">${b.hotel}</div>
                <div class="booking-dates">
                    ${b.room} · ${b.checkin} → ${b.checkout}
                </div>
            </div>
            <span class="booking-status">✅ Confirmé</span>
        </div>
    `).join('');
}

function fillFavs() {
    const container = document.getElementById('profileFavs');
    const favIds    = getFavs();             
    const favHotels = HOTELS.filter(h => favIds.includes(h.id));

    if (favHotels.length === 0) {
        container.innerHTML = '<p class="empty-msg">Aucun favori pour le moment.</p>';
        return;
    }

    
    container.innerHTML = favHotels.slice(0, 4).map(h => `
        <a href="hotel-detail.html?id=${h.id}" class="fav-item">
            <span class="fav-icon">${h.emoji}</span>
            <div>
                <div class="fav-name">${h.name}</div>
                <div class="fav-city">📍 ${h.city}</div>
            </div>
            <div class="fav-price">$${h.price}<span style="font-size:.74rem; font-weight:400; color:var(--muted)">/nuit</span></div>
        </a>
    `).join('');
}

function fillInfoForm(user) {
    document.getElementById('editName').value  = user.firstName + ' ' + user.lastName;
    document.getElementById('editEmail').value = user.email;
}

function saveProfile() {
    const fullname = document.getElementById('editName').value.trim();
    const email    = document.getElementById('editEmail').value.trim();

    if (!fullname || !email) {
        showToast('⚠️ Veuillez remplir tous les champs');
        return;
    }

    
    const parts     = fullname.split(' ');
    const firstName = parts[0];
    const lastName  = parts.slice(1).join(' ') || '';

    const updatedUser = {
        firstName,
        lastName,
        email,
        initials: (firstName[0] + (lastName[0] || 'X')).toUpperCase()
    };

    
    saveUser(updatedUser);

    
    fillHeader(updatedUser);

    showToast('✅ Profil mis à jour avec succès !');
}

function fillStats() {
    const bookings = getBookings();
    const favs     = getFavs();

    
    document.getElementById('statBkgs').textContent = bookings.length;

    
    document.getElementById('statFavs').textContent = favs.length;

    
    const totalSpent = bookings.reduce((sum, b) => {
        
        const amount = parseInt((b.total || '0').replace(/[^0-9]/g, ''));
        return sum + (isNaN(amount) ?0 : amount);
    }, 0);

    document.getElementById('statSpent').textContent = '$' + totalSpent;
}

function submitLoginAndReload() {
    submitLogin(); 
    
    setTimeout(() => location.reload(), 300);
}

function submitRegisterAndReload() {
    submitRegister(); 
    setTimeout(() => location.reload(), 300);
}
