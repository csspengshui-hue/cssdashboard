// notifications.js - Sistem Notifikasi Terpusat

// Konstanta untuk jenis notifikasi
const NOTIFICATION_TYPES = {
    SUCCESS: 'success',
    ERROR: 'error',
    WARNING: 'warning',
    INFO: 'info'
};

// Fungsi untuk menampilkan notifikasi
function showNotification(message, type = NOTIFICATION_TYPES.INFO) {
    // Pastikan container notifikasi ada
    let notificationContainer = document.getElementById('notificationContainer');
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.id = 'notificationContainer';
        document.body.appendChild(notificationContainer);
    }

    // Buat elemen notifikasi
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Tentukan ikon berdasarkan jenis notifikasi
    let iconClass = 'fa-info-circle';
    switch(type) {
        case NOTIFICATION_TYPES.SUCCESS:
            iconClass = 'fa-check-circle';
            break;
        case NOTIFICATION_TYPES.ERROR:
            iconClass = 'fa-exclamation-circle';
            break;
        case NOTIFICATION_TYPES.WARNING:
            iconClass = 'fa-exclamation-triangle';
            break;
        default:
            iconClass = 'fa-info-circle';
    }
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${iconClass}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Tambahkan notifikasi ke container
    notificationContainer.appendChild(notification);
    
    // Tampilkan dengan animasi
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Hapus notifikasi setelah 3 detik
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
    
    // Kembalikan elemen notifikasi untuk referensi jika diperlukan
    return notification;
}

// Fungsi untuk menampilkan notifikasi sukses
function showSuccessNotification(message) {
    return showNotification(message, NOTIFICATION_TYPES.SUCCESS);
}

// Fungsi untuk menampilkan notifikasi error
function showErrorNotification(message) {
    return showNotification(message, NOTIFICATION_TYPES.ERROR);
}

// Fungsi untuk menampilkan notifikasi peringatan
function showWarningNotification(message) {
    return showNotification(message, NOTIFICATION_TYPES.WARNING);
}

// Fungsi untuk menampilkan notifikasi info
function showInfoNotification(message) {
    return showNotification(message, NOTIFICATION_TYPES.INFO);
}

// Ekspor fungsi untuk digunakan di file lain (jika menggunakan modul)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showNotification,
        showSuccessNotification,
        showErrorNotification,
        showWarningNotification,
        showInfoNotification,
        NOTIFICATION_TYPES
    };
}