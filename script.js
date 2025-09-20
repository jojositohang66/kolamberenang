// Ambil parameter URL
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Isi form dari URL
document.addEventListener('DOMContentLoaded', function() {
    const tipe = getQueryParam('tipe');
    const harga = getQueryParam('harga');

    if (!tipe || !harga) {
        alert('Tiket tidak valid!');
        window.location.href = 'tiket.html';
        return;
    }

    document.getElementById('tipe-tiket').textContent = tipe;
    document.getElementById('harga-tiket').textContent = `Rp ${parseInt(harga).toLocaleString()}`;
    document.getElementById('tipe').value = tipe;
    document.getElementById('harga').value = harga;

    // Update total saat jumlah berubah
    const jumlahInput = document.getElementById('jumlah');
    const totalSpan = document.getElementById('total-harga');

    function updateTotal() {
        const total = parseInt(harga) * parseInt(jumlahInput.value);
        totalSpan.textContent = total.toLocaleString();
    }

    jumlahInput.addEventListener('input', updateTotal);
    updateTotal(); // inisialisasi
});

// Handle submit form
function handleSubmit(event) {
    event.preventDefault();

    const formData = {
        tipe: document.getElementById('tipe').value,
        harga: parseInt(document.getElementById('harga').value),
        nama: document.getElementById('nama').value,
        email: document.getElementById('email').value,
        tanggal: document.getElementById('tanggal').value,
        jumlah: parseInt(document.getElementById('jumlah').value),
        catatan: document.getElementById('catatan').value || '-',
        total: parseInt(document.getElementById('harga').value) * parseInt(document.getElementById('jumlah').value),
        kode: 'AQF-' + Date.now().toString(36).toUpperCase().slice(-6)
    };

    // Simpan ke localStorage
    localStorage.setItem('pesanan', JSON.stringify(formData));

    // Redirect ke halaman konfirmasi
    window.location.href = 'konfirmasi.html';
    return false;
}