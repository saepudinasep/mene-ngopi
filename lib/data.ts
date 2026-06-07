export const BUSINESS = {
  name: "Mene Ngopi",
  tagline: "Coffee Shop & Cafe",
  address: "Jl. Pangeran Walangsungsang No.25, Jatiseeng Kidul, Kec. Ciledug, Kab. Cirebon, Jawa Barat 45188",
  wa: "6289536448004",
  waDisplay: "0895-3644-8004",
  hours: "10.30 – 23.00 WIB",
  instagram: "@menengopi",
  facebook: "Mene Ngopi",
  mapsUrl: "https://maps.google.com/?q=Jl.+Pangeran+Walangsungsang+No.25+Jatiseeng+Kidul+Ciledug+Cirebon",
  mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.4!2d108.7!3d-6.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTEnMDAuMCJTIDEwOMKwNDInMDAuMCJF!5e0!3m2!1sid!2sid!4v1700000000000&q=Jl.+Pangeran+Walangsungsang+No.25+Ciledug+Cirebon",
  routeUrl: "https://maps.google.com/dir/?api=1&destination=Jl.+Pangeran+Walangsungsang+No.25+Ciledug+Cirebon",
};

export const wa = (msg: string) =>
  `https://wa.me/${BUSINESS.wa}?text=${encodeURIComponent(msg)}`;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Tentang", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "Lokasi", href: "#lokasi" },
  { label: "Kontak", href: "#kontak" },
];

export const MENU_ITEMS = [
  { id:1, name:"Espresso", cat:"espresso", price:"Rp 18.000", desc:"Shot espresso murni dengan crema sempurna, bold dan intense.", emoji:"☕", bg:"linear-gradient(135deg,#4a1c00,#8b4513)", rating:"4.9", tag:"Best Seller" },
  { id:2, name:"Americano", cat:"espresso", price:"Rp 20.000", desc:"Espresso dengan air panas, rasa kopi yang kuat namun ringan.", emoji:"☕", bg:"linear-gradient(135deg,#2c1810,#5c3317)", rating:"4.8" },
  { id:3, name:"Cappuccino", cat:"coffee", price:"Rp 25.000", desc:"Perpaduan sempurna espresso, steamed milk, dan milk foam.", emoji:"☕", bg:"linear-gradient(135deg,#3d1c00,#7a3b00)", rating:"4.9", tag:"Favorit" },
  { id:4, name:"Cafe Latte", cat:"coffee", price:"Rp 25.000", desc:"Espresso lembut dengan susu segar yang creamy dan harmonis.", emoji:"🥛", bg:"linear-gradient(135deg,#2d1b00,#5c3800)", rating:"4.8" },
  { id:5, name:"V60", cat:"coffee", price:"Rp 30.000", desc:"Pour over V60 dengan biji single origin, clean dan aromatic.", emoji:"☕", bg:"linear-gradient(135deg,#1a1200,#3d2b00)", rating:"5.0", tag:"Premium" },
  { id:6, name:"Manual Brew", cat:"coffee", price:"Rp 32.000", desc:"Diseduh manual dengan teknik barista terbaik, rasa autentik.", emoji:"☕", bg:"linear-gradient(135deg,#0d0800,#2a1800)", rating:"5.0", tag:"Premium" },
  { id:7, name:"Matcha Latte", cat:"noncoffee", price:"Rp 28.000", desc:"Matcha Jepang premium dipadukan susu segar yang creamy.", emoji:"🍵", bg:"linear-gradient(135deg,#1a3d1c,#2d6b2f)", rating:"4.9", tag:"Populer" },
  { id:8, name:"Chocolate", cat:"noncoffee", price:"Rp 25.000", desc:"Dark chocolate premium dengan susu, kaya rasa dan mewah.", emoji:"🍫", bg:"linear-gradient(135deg,#3d1a00,#6b3300)", rating:"4.7" },
  { id:9, name:"Red Velvet", cat:"noncoffee", price:"Rp 27.000", desc:"Minuman red velvet creamy yang memanjakan lidah dan mata.", emoji:"❤️", bg:"linear-gradient(135deg,#4a0000,#8b0000)", rating:"4.8", tag:"Unik" },
  { id:10, name:"French Fries", cat:"food", price:"Rp 18.000", desc:"Kentang goreng renyah dengan bumbu spesial, crispy sempurna.", emoji:"🍟", bg:"linear-gradient(135deg,#3d3000,#6b5200)", rating:"4.7" },
  { id:11, name:"Chicken Wings", cat:"food", price:"Rp 28.000", desc:"Sayap ayam goreng gurih dengan saus pilihan, juicy dan crispy.", emoji:"🍗", bg:"linear-gradient(135deg,#3d2000,#6b3800)", rating:"4.8", tag:"Best Seller" },
  { id:12, name:"Nasi Goreng", cat:"food", price:"Rp 25.000", desc:"Nasi goreng spesial dengan telur dan pelengkap lengkap.", emoji:"🍳", bg:"linear-gradient(135deg,#2d2d00,#4a4a00)", rating:"4.9", tag:"Favorit" },
  { id:13, name:"Mie Goreng", cat:"food", price:"Rp 23.000", desc:"Mie goreng gurih dengan bumbu rahasia yang menggugah selera.", emoji:"🍜", bg:"linear-gradient(135deg,#3d1a00,#6b3300)", rating:"4.7" },
  { id:14, name:"Croffle", cat:"dessert", price:"Rp 22.000", desc:"Croissant waffle renyah di luar, lembut di dalam, sempurna.", emoji:"🧇", bg:"linear-gradient(135deg,#3d2800,#6b4a00)", rating:"5.0", tag:"New!" },
  { id:15, name:"Toast", cat:"dessert", price:"Rp 18.000", desc:"Roti panggang dengan topping pilihan, sederhana namun nikmat.", emoji:"🍞", bg:"linear-gradient(135deg,#3d2400,#6b4200)", rating:"4.6" },
  { id:16, name:"Brownies", cat:"dessert", price:"Rp 20.000", desc:"Brownies coklat fudgy yang lembut dan kaya rasa chocolate.", emoji:"🍫", bg:"linear-gradient(135deg,#2d1500,#4a2600)", rating:"4.8", tag:"Populer" },
];

export const GALLERY_ITEMS = [
  { id:1, emoji:"☕", label:"Specialty Coffee", h:"280px", bg:"linear-gradient(135deg,#1B5E20,#2E7D32)" },
  { id:2, emoji:"🛋️", label:"Area Nongkrong", h:"200px", bg:"linear-gradient(135deg,#111827,#1a2e3b)" },
  { id:3, emoji:"🍵", label:"Matcha Premium", h:"240px", bg:"linear-gradient(135deg,#1a3d1c,#2d6b2f)" },
  { id:4, emoji:"🌙", label:"Suasana Malam", h:"220px", bg:"linear-gradient(135deg,#0a0f1a,#1a2332)" },
  { id:5, emoji:"🍗", label:"Menu Favorit", h:"260px", bg:"linear-gradient(135deg,#3d2000,#6b3800)" },
  { id:6, emoji:"🌿", label:"Outdoor Area", h:"200px", bg:"linear-gradient(135deg,#1a3d1c,#0d2e10)" },
  { id:7, emoji:"☕", label:"Barista in Action", h:"300px", bg:"linear-gradient(135deg,#3d1500,#6b2a00)" },
  { id:8, emoji:"✨", label:"Interior Cafe", h:"220px", bg:"linear-gradient(135deg,#2d2000,#4a3800)" },
  { id:9, emoji:"🫘", label:"Premium Beans", h:"240px", bg:"linear-gradient(135deg,#2c1810,#5c3317)" },
];

export const TESTIMONIALS = [
  { id:1, text:"Tempat nyaman banget buat kerja dan nongkrong! WiFi cepat, kopi enak, dan suasananya bikin betah. Udah jadi tempat favorit saya setiap minggu.", name:"Rina Safitri", role:"Content Creator • Cirebon", avatar:"👩" },
  { id:2, text:"Kopinya enak banget dan harganya terjangkau! V60-nya outstanding, worth every rupiah. Barista-nya juga ramah dan profesional.", name:"Budi Santoso", role:"Software Developer • WFH", avatar:"👨" },
  { id:3, text:"Pelayanannya super ramah dan cepat! Nasi gorengnya juara, Chicken Wings-nya crispy banget. Definitely balik lagi!", name:"Dewi Lestari", role:"Mahasiswa • UNIKU Cirebon", avatar:"👩" },
  { id:4, text:"Suasana malam hari di Mene Ngopi sangat nyaman dan romantis! Lighting-nya aesthetic, cocok untuk date atau nongkrong sama teman.", name:"Ahmad Fauzi", role:"Desainer Grafis • Freelance", avatar:"👨" },
  { id:5, text:"Matcha Latte-nya terbaik di Cirebon! Tempatnya bersih, ac dingin, dan ada outdoor juga. Menu dessert-nya wajib dicoba!", name:"Sari Indah", role:"Guru • Ciledug", avatar:"👩" },
  { id:6, text:"Croffle-nya nagih banget! Sambil ngopi sambil kerja, internet lancar, suasana tenang. Cocok buat yang butuh fokus.", name:"Rizki Pratama", role:"Entrepreneur • Cirebon", avatar:"👨" },
];

export const FEATURES = [
  { icon:"☕", title:"Specialty Coffee", desc:"Kopi specialty dipilih dengan cermat dari perkebunan terbaik Nusantara untuk cita rasa premium." },
  { icon:"🫘", title:"Biji Kopi Berkualitas", desc:"Kami hanya menggunakan biji kopi single origin pilihan yang diproses dengan metode terbaik." },
  { icon:"📶", title:"Free WiFi", desc:"Internet cepat dan stabil untuk mendukung aktivitas kerja, belajar, dan streaming tanpa batas." },
  { icon:"🛋️", title:"Tempat Nyaman", desc:"Desain interior yang cozy dan estetik, tersedia area indoor dan outdoor untuk berbagai suasana." },
];

export const STATS = [
  { value:1000, suffix:"+", label:"Pelanggan Puas" },
  { value:100, suffix:"+", label:"Review Bintang 5" },
  { value:4.8, suffix:"/5", label:"Rating Google", float:true },
  { value:7, suffix:" Hari", label:"Selalu Buka" },
];

export const MENU_TABS = [
  { id:"all", label:"Semua" },
  { id:"coffee", label:"☕ Coffee" },
  { id:"espresso", label:"Espresso" },
  { id:"noncoffee", label:"🍵 Non Coffee" },
  { id:"food", label:"🍟 Food" },
  { id:"dessert", label:"🍰 Dessert" },
];
