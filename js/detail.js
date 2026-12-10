// ===== DATA PRODUK =====
const PRODUK = {
  'og-chippy': {
    nama: 'OG Chippy',
    desc: 'Cookies chocolate chip klasik dengan tekstur chewy di tengah dan crunchy di bagian luar, dipenuhi potongan cokelat. Simple, classic, never misses.',
    harga: 'Rp40.000',
    isi: '4 pcs / pack',
    rasa: 'Cokelat, butter',
    tekstur: 'Chewy, crunchy di tepi',
    chips: ['Best seller', 'Baked fresh', 'Klasik'],
    bahan: [['Chocolate chips', '30%'], ['Butter', '20%'], ['Brown sugar', '15%']],
    bahanTeks: 'Tepung terigu, butter, gula cokelat, telur, chocolate chips, garam, dan vanila.',
    karakter: [['Manis', 3], ['Chewy', 4], ['Rich', 4]],
    simpan: 'Simpan di wadah tertutup pada suhu ruang, tahan 3 hari. Hangatkan 10 detik di microwave agar kembali lembut.'
  },
  'matcha-mood': {
    nama: 'Matcha Mood',
    desc: 'Cookies matcha dengan rasa earthy dan sedikit bitter, dipadukan white chocolate yang manis dan creamy. Perfect for your matcha era.',
    harga: 'Rp40.000',
    isi: '4 pcs / pack',
    rasa: 'Matcha, white chocolate',
    tekstur: 'Lembut, creamy',
    chips: ['Matcha lover', 'Baked fresh', 'Creamy'],
    bahan: [['Matcha', '12%'], ['White chocolate', '25%'], ['Butter', '20%']],
    bahanTeks: 'Tepung terigu, butter, bubuk matcha, white chocolate, gula, telur, garam, dan vanila.',
    karakter: [['Manis', 3], ['Chewy', 4], ['Earthy', 5]],
    simpan: 'Simpan di wadah tertutup, tahan 3 hari. Hindari tempat panas agar white chocolate tidak meleleh.'
  },
  'velvet-rush': {
    nama: 'Velvet Rush',
    desc: 'Cookies red velvet yang lembut dengan sedikit cocoa, dipadukan swirl cream cheese yang creamy dan sedikit tangy. Pilihan pas buat kamu yang suka rasa manis, rich, dan creamy.',
    harga: 'Rp45.000',
    isi: '4 pcs / pack',
    rasa: 'Red velvet, cream cheese',
    tekstur: 'Lembut, moist',
    chips: ['Rich', 'Baked fresh', 'Cream cheese'],
    bahan: [['Cream cheese', '18%'], ['Cocoa', '8%'], ['Butter', '20%']],
    bahanTeks: 'Tepung terigu, butter, cocoa, pewarna makanan, cream cheese, gula, telur, dan vanila.',
    karakter: [['Manis', 4], ['Chewy', 3], ['Rich', 5]],
    simpan: 'Karena ada cream cheese, simpan di kulkas dan habiskan dalam 3 hari. Keluarkan 10 menit sebelum dimakan.'
  },
  'berry-pop': {
    nama: 'Berry Pop',
    desc: 'Cookies lembut dengan perpaduan rasa strawberry yang manis dan sedikit fruity, dilengkapi white chocolate yang creamy.',
    harga: 'Rp42.000',
    isi: '4 pcs / pack',
    rasa: 'Strawberry, white chocolate',
    tekstur: 'Lembut, chewy',
    chips: ['Fruity', 'Baked fresh', 'Fresh'],
    bahan: [['Strawberry', '15%'], ['White chocolate', '22%'], ['Butter', '20%']],
    bahanTeks: 'Tepung terigu, butter, strawberry, white chocolate, gula, telur, garam, dan vanila.',
    karakter: [['Manis', 4], ['Chewy', 4], ['Fruity', 4]],
    simpan: 'Simpan di wadah tertutup, tahan 2 sampai 3 hari. Lebih enak disajikan sedikit dingin.'
  },
  'lemon-zing': {
    nama: 'Lemon Zing',
    desc: 'Cookies dengan rasa lemon yang fresh dan sedikit citrusy, dipadukan dengan vanilla yang lembut dan glaze manis. Ringan dan refreshing.',
    harga: 'Rp42.000',
    isi: '4 pcs / pack',
    rasa: 'Lemon, vanilla',
    tekstur: 'Lembut, ringan',
    chips: ['Refreshing', 'Baked fresh', 'Tangy'],
    bahan: [['Lemon', '10%'], ['Vanilla glaze', '15%'], ['Butter', '20%']],
    bahanTeks: 'Tepung terigu, butter, perasan dan kulit lemon, gula, telur, vanila, dan glaze gula.',
    karakter: [['Manis', 3], ['Chewy', 3], ['Segar', 5]],
    simpan: 'Simpan di wadah tertutup, tahan 3 hari. Glaze bisa mengeras sedikit, itu normal.'
  },
  'blue-blast': {
    nama: 'Blue Blast',
    desc: 'Cookies dengan sensasi blueberry yang juicy dan sedikit tangy, dipadukan rasa cheesecake yang creamy. Manis, fresh, dan nggak bikin bosen.',
    harga: 'Rp42.000',
    isi: '4 pcs / pack',
    rasa: 'Blueberry, cheesecake',
    tekstur: 'Chewy, creamy',
    chips: ['New', 'Real blueberry', 'Creamy'],
    bahan: [['Blueberry', '100% real'], ['Cream cheese', '16%'], ['Butter', '20%']],
    bahanTeks: 'Tepung terigu, butter, blueberry asli, cream cheese, gula, telur, garam, dan vanila.',
    karakter: [['Manis', 4], ['Chewy', 4], ['Fresh', 5]],
    simpan: 'Simpan di kulkas dalam wadah tertutup, tahan 3 hari. Keluarkan sebentar sebelum dimakan.'
  }
};

// ===== AMBIL PRODUK DARI URL =====
const params = new URLSearchParams(window.location.search);
let slug = params.get('produk');
if (!PRODUK[slug]) slug = 'og-chippy';
const p = PRODUK[slug];

// ===== ISI HALAMAN =====
document.title = p.nama + ' | Mood Cookies';

const pack = document.getElementById('d-pack');
pack.src = 'images/' + slug + '.png';
pack.alt = 'Kemasan cookies ' + p.nama;

const nama = document.getElementById('d-name');
nama.src = 'images/name-' + slug + '.svg';
nama.alt = p.nama;

document.getElementById('d-desc').textContent = p.desc;
document.getElementById('d-price').textContent = p.harga;
document.getElementById('d-pack-size').textContent = p.isi;
document.getElementById('d-flavor').textContent = p.rasa;
document.getElementById('d-texture').textContent = p.tekstur;

document.getElementById('d-chips').innerHTML =
  p.chips.map(c => '<li>' + c + '</li>').join('');

// ===== TAB =====
const panel = document.getElementById('tab-panel');

function isiTab(nama) {
  if (nama === 'bahan') {
    panel.innerHTML =
      '<div class="stats">' +
      p.bahan.map(b =>
        '<div class="stats__item"><span>' + b[0] + '</span><strong>' + b[1] + '</strong></div>'
      ).join('') +
      '</div><p class="tabs__text">' + p.bahanTeks + '</p>';
  }
  if (nama === 'rasa') {
    panel.innerHTML =
      '<div class="meter">' +
      p.karakter.map(k => {
        let titik = '';
        for (let i = 1; i <= 5; i++) {
          titik += '<i class="' + (i <= k[1] ? 'on' : '') + '"></i>';
        }
        return '<div class="meter__row"><span>' + k[0] + '</span><div class="meter__dots">' + titik + '</div></div>';
      }).join('') +
      '</div>';
  }
  if (nama === 'simpan') {
    panel.innerHTML = '<p class="tabs__text">' + p.simpan + '</p>';
  }
}

document.querySelectorAll('.tabs__btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tabs__btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    isiTab(btn.dataset.tab);
  });
});
isiTab('bahan');