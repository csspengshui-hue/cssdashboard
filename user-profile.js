// user-profile.js

/**
 * Memuat dan menampilkan informasi profil pengguna dari localStorage
 */
function loadUserProfile() {
    // Ambil data dari localStorage
    const userName = localStorage.getItem('adminName') || 'Nama Masing Masing';
    const userRole = localStorage.getItem('adminRole') || 'Customer Service Support';
    const userImage = localStorage.getItem('adminProfileImage') || 'https://iili.io/Fpiva7S.png';
    
    // Perbarui semua elemen profil pengguna di halaman
    updateProfileElements(userName, userRole, userImage);
}

/**
 * Memperbarui semua elemen profil di halaman
 */
function updateProfileElements(name, role, imageUrl) {
    // Perbarui gambar profil
    const profileImages = document.querySelectorAll('.user-profile img, .profile-img');
    profileImages.forEach(img => {
        img.src = imageUrl;
        img.alt = `${name} Profile`;
    });
    
    // Perbarui nama pengguna
    const nameElements = document.querySelectorAll('.user-info h4, .profile-name');
    nameElements.forEach(el => {
        el.textContent = name;
    });
    
    // Perbarui peran pengguna
    const roleElements = document.querySelectorAll('.user-info p, .profile-role');
    roleElements.forEach(el => {
        el.textContent = role;
    });
}

/**
 * Mendengarkan perubahan pada localStorage untuk update real-time
 */
function setupProfileChangeListener() {
    window.addEventListener('storage', function(e) {
        if (e.key === 'adminName' || e.key === 'adminRole' || e.key === 'adminProfileImage') {
            loadUserProfile();
        }
    });
}

// Jalankan saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    loadUserProfile();
    setupProfileChangeListener();
});