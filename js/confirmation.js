
document.addEventListener('DOMContentLoaded', function () {
    const p = new URLSearchParams(window.location.search);
    document.getElementById('confRef').textContent     = p.get('ref')      || 'HT-XXXXXX';
    document.getElementById('confHotel').textContent   = p.get('hotel')    || '—';
    document.getElementById('confRoom').textContent    = p.get('room')     || '—';
    document.getElementById('confCheckin').textContent = p.get('checkin')  ?formatDateFR(p.get('checkin'))  : '—';
    document.getElementById('confCheckout').textContent= p.get('checkout') ?formatDateFR(p.get('checkout')) : '—';
    document.getElementById('confGuests').textContent  = p.get('guests')   || '—';
    document.getElementById('confTotal').textContent   = p.get('total')    || '—';
});
