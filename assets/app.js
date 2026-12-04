/* ตัวช่วยที่ใช้ร่วมกันทุกหน้า */
const db = supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY);

const esc    = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const baht   = n => Number(n).toLocaleString('th-TH', { minimumFractionDigits: 2 }) + ' บาท';
const when   = d => new Date(d).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' });
const imgUrl = f => db.storage.from(CONFIG.BUCKET).getPublicUrl(f).data.publicUrl;
const byOrder = (a, b) => a.sort_order - b.sort_order || a.id - b.id;
const ok = async q => { const { data, error } = await q; if (error) throw error; return data; };

const STATUS     = { available: 'ว่าง', reserved: 'จองแล้ว', sold: 'ขายแล้ว' };
const RES_STATUS = { active: 'รอรับของ / ชำระเงิน', completed: 'เสร็จสิ้น', expired: 'หมดอายุ (หลุดจอง)', cancelled: 'ยกเลิก' };

/* ตะกร้า เก็บในเบราว์เซอร์ของผู้ใช้ */
const Cart = {
  ids()    { try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch { return []; } },
  save(a)  { localStorage.setItem('cart', JSON.stringify(a)); const el = document.getElementById('cartCount'); if (el) el.textContent = a.length; },
  has(id)  { return this.ids().includes(id); },
  add(id)  { if (!this.has(id)) this.save([...this.ids(), id]); },
  remove(id) { this.save(this.ids().filter(x => x !== id)); },
  clear()  { this.save([]); },
};

/* ส่วนหัว/ท้ายหน้า */
function layout(admin = false) {
  document.body.insertAdjacentHTML('afterbegin',
    `<header><a class="logo" href="index.html">USED<span>PC</span> STORE</a><nav>` +
    (admin ? '<a href="index.html">หน้าร้าน</a>'
           : `<a href="index.html">สินค้า</a><a href="cart.html">ตะกร้า (<span id="cartCount">0</span>)</a>`) +
    `</nav></header>`);
  document.body.insertAdjacentHTML('beforeend',
    `<footer>จำหน่ายคอมพิวเตอร์มือสองภายในองค์กร · รับของและชำระเงินที่ ${esc(CONFIG.PICKUP_PLACE)}</footer>`);
  Cart.save(Cart.ids());
}
