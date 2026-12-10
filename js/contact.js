const form = document.getElementById('contact-form');

const el = id => document.getElementById(id);

function setError(id, pesan) {
  el('err-' + id).textContent = pesan;
  const input = el(id);
  if (input) input.classList.toggle('invalid', pesan !== '');
}

function validasi() {
  let valid = true;

  const nama = el('nama').value.trim();
  if (nama.length < 3) { setError('nama', 'Nama minimal 3 karakter.'); valid = false; }
  else setError('nama', '');

  if (el('subjek').value === '') { setError('subjek', 'Pilih salah satu topik.'); valid = false; }
  else setError('subjek', '');

  const email = el('email').value.trim();
  const pola = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pola.test(email)) { setError('email', 'Format email belum benar.'); valid = false; }
  else setError('email', '');

  const hp = el('hp').value.trim();
  if (hp !== '' && !/^(\+62|62|0)8[0-9]{8,11}$/.test(hp.replace(/[\s-]/g, ''))) {
    setError('hp', 'Nomor HP tidak valid (contoh: 0812 3456 7890).'); valid = false;
  } else setError('hp', '');

  const pesan = el('pesan').value.trim();
  if (pesan.length < 10) { setError('pesan', 'Pesan minimal 10 karakter.'); valid = false; }
  else setError('pesan', '');

  if (!el('setuju').checked) { el('err-setuju').textContent = 'Centang persetujuan dulu.'; valid = false; }
  else el('err-setuju').textContent = '';

  return valid;
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const sukses = el('form-success');

  if (!validasi()) {
    sukses.hidden = true;
    return;
  }

  const nama = el('nama').value.trim();
  const balas = form.elements['balas'].value === 'email' ? 'email' : 'WhatsApp';
  sukses.textContent = 'Terima kasih, ' + nama + '! Pesanmu sudah kami terima dan akan dibalas lewat ' + balas + '.';
  sukses.hidden = false;
  form.reset();
});

// Hapus pesan error saat pengguna mengetik ulang
form.querySelectorAll('input, select, textarea').forEach(function (input) {
  input.addEventListener('input', function () {
    input.classList.remove('invalid');
    const err = el('err-' + input.id);
    if (err) err.textContent = '';
  });
});