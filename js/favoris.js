
document.addEventListener('DOMContentLoaded', function () {
    const user = getUser();
    const container = document.getElementById('favsContent');

    
    if (!user) {
        container.innerHTML = `
        <div class="not-logged">
            <div class="nl-icon">🔐</div>
            <h2>Connectez-vous pour voir vos favoris</h2>
            <p>Créez un compte gratuit pour sauvegarder vos hôtels préférés et les retrouver à tout moment.</p>
            <button class="btn-primary" onclick="showModal('login')">Se connecter</button>
            &nbsp;
            <button class="btn-outline" onclick="showModal('register')">Créer un compte</button>
        </div>`;
        return;
    }

    
    const favIds    = getFavs();
    const favHotels = HOTELS.filter(h => favIds.includes(h.id));

    if (favHotels.length === 0) {
        container.innerHTML = `
        <div class="empty-state">
            <div class="es-icon">❤️</div>
            <p>Vous n'avez pas encore de favoris.</p>
            <a href="hotels.html" class="btn-primary" style="display:inline-block; margin-top:16px; text-decoration:none; padding:12px 28px; border-radius:10px; background:var(--deep-blue); color:white; font-weight:600">
                Explorer les hôtels
            </a>
        </div>`;
        return;
    }

    
    const header = document.createElement('div');
    header.innerHTML = `
        <h2 class="section-title">${favHotels.length} hôtel${favHotels.length > 1 ?'s' : ''} favori${favHotels.length > 1 ?'s' : ''}</h2>
        <p class="section-sub" style="margin-bottom:24px">Vos établissements sauvegardés</p>`;
    container.appendChild(header);

    
    const list = document.createElement('div');
    list.className = 'hotels-list';
    list.innerHTML  = favHotels.map(h => buildHotelCard(h)).join('');
    container.appendChild(list);
});
