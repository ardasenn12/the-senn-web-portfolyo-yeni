// Sayfa Değiştirme Fonksiyonu
function showPage(pageId) {
    // Tüm sayfaları gizle
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Seçilen sayfayı göster
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Navigasyon linklerini güncelle
    const links = document.querySelectorAll('#nav-links a');
    links.forEach(link => link.classList.remove('active'));
    
    const activeLink = document.getElementById('link-' + pageId);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    // Sayfa başına dön
    window.scrollTo(0, 0);
}

// Sistem Başlatma
document.addEventListener('DOMContentLoaded', () => {
    console.log("The_senn OS v1.0 - Arda Mehmet Şirin");
});