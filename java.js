let activeCurrency = 'INR';
let bookingBaseINR = 11500;
let bookingBaseUSD = 165;
const INR_TO_USD = 84;

const DESTINATION_PHOTOS = {
  'Varanasi': [
    { file: 'images/VNS.jpeg', label: 'VNS.jpeg', fallback: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/VNS2.jpeg', label: 'VNS2.jpeg', fallback: 'https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/VNS3.jpeg', label: 'VNS3.jpeg', fallback: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/VNS4.jpeg', label: 'VNS4.jpeg', fallback: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/VNS5.jpeg', label: 'VNS5.jpeg', fallback: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80' }
  ],
  'Prayagraj': [
    { file: 'images/pra1.jpeg', label: 'pra1.jpeg', fallback: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/pra2.jpeg', label: 'pra2.jpeg', fallback: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/pra3.jpeg', label: 'pra3.jpeg', fallback: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80' }
  ],
  'Ayodhya': [
    { file: 'images/ayo1.jpeg', label: 'ayo1.jpeg', fallback: 'https://images.unsplash.com/photo-1706186839147-0d708602587b?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/ayo2.jpeg', label: 'ayo2.jpeg', fallback: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/ayo3.jpeg', label: 'ayo3.jpeg', fallback: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80' }
  ],
  'Sasaram': [
    { file: 'images/ssm1.jpeg', label: 'ssm1.jpeg', fallback: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/ssm2.jpeg', label: 'ssm2.jpeg', fallback: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/ssm3.jpeg', label: 'ssm3.jpeg', fallback: 'https://images.unsplash.com/photo-1623057000049-e220f79c7051?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/ssm4.jpeg', label: 'ssm4.jpeg', fallback: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/ssm5.jpeg', label: 'ssm5.jpeg', fallback: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80' }
  ],
  'Mundeshwari': [
    { file: 'images/mund1.jpeg', label: 'mund1.jpeg', fallback: 'https://images.unsplash.com/photo-1623057000049-e220f79c7051?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/mund2.jpeg', label: 'mund2.jpeg', fallback: 'https://images.unsplash.com/photo-1623057000049-e220f79c7051?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/mund3.jpeg', label: 'mund3.jpeg', fallback: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80' }
  ],
  'Gaya & Bodh Gaya': [
    { file: 'images/bodh1.jpeg', label: 'bodh1.jpeg', fallback: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/bodh2.jpeg', label: 'bodh2.jpeg', fallback: 'https://images.unsplash.com/photo-1623057000049-e220f79c7051?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/bodh4.jpeg', label: 'bodh4.jpeg', fallback: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80' },
    { file: 'images/bodh5.jpeg', label: 'bodh5.jpeg', fallback: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80' }
  ]
};

function attachImageFallbacks() {
  document.querySelectorAll('img[data-fallback]').forEach(img => {
    img.onerror = function () {
      if (this.dataset.fallback && this.src !== this.dataset.fallback) {
        this.src = this.dataset.fallback;
      }
    };
  });
}

function toggleNavDrawer(force) {
  const drawer = document.getElementById('navDrawer');
  const show = typeof force === 'boolean' ? force : drawer.classList.contains('hidden');
  drawer.classList.toggle('hidden', !show);
}

function swapCardImg(mainId, btn, localSrc, fallbackSrc) {
  const img = document.getElementById(mainId);
  if (!img) return;
  img.dataset.fallback = fallbackSrc;
  img.src = localSrc;
  btn.parentElement.querySelectorAll('.thumb-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function formatMoney(inr, usdOverride) {
  if (activeCurrency === 'USD') {
    const val = typeof usdOverride === 'number' ? usdOverride : Math.round(inr / INR_TO_USD);
    return '$' + val.toLocaleString('en-US') + ' USD';
  }
  return '₹' + Math.round(inr).toLocaleString('en-IN');
}

function setCurrency(curr) {
  activeCurrency = curr;
  const isUSD = curr === 'USD';
  document.getElementById('currBtnINR')?.classList.toggle('active', !isUSD);
  document.getElementById('currBtnUSD')?.classList.toggle('active', isUSD);
  if (document.getElementById('plannerCurrINR')) {
    document.getElementById('plannerCurrINR').className = isUSD ? 'btn-sec' : 'btn-pri';
  }
  if (document.getElementById('plannerCurrUSD')) {
    document.getElementById('plannerCurrUSD').className = isUSD ? 'btn-pri' : 'btn-sec';
  }

  document.querySelectorAll('.price-tag').forEach(el => {
    el.textContent = formatMoney(Number(el.dataset.inr), Number(el.dataset.usd));
  });
  recalculatePlan();
}

function handleSearchFilter(q) {
  const term = q.trim().toLowerCase();
  let count = 0;
  document.querySelectorAll('.filterable-card').forEach(card => {
    const match = !term || (card.dataset.keywords + ' ' + card.textContent).toLowerCase().includes(term);
    card.classList.toggle('hidden', !match);
    if (match) count++;
  });
  const st = document.getElementById('searchStatusText');
  if (!st) return;
  if (term) {
    st.classList.remove('hidden');
    st.textContent = `Showing ${count} result(s) for "${q}"`;
  } else {
    st.classList.add('hidden');
  }
}

function recalculatePlan() {
  if (!document.getElementById('travellersInput')) return { stops: [], travellers: 1, days: 1, totalINR: 0 };
  const checked = Array.from(document.querySelectorAll('.dest-checkbox:checked')).map(c => c.value);
  const travellers = Math.max(1, parseInt(document.getElementById('travellersInput').value || '1', 10));
  const days = Math.max(1, parseInt(document.getElementById('daysInput').value || '1', 10));
  const transport = document.getElementById('transportSelect').value;
  const hotel = document.getElementById('hotelSelect').value;
  const meals = document.getElementById('mealsSelect').value;

  const order = ['Varanasi', 'Ayodhya', 'Prayagraj', 'Gaya & Bodh Gaya', 'Mundeshwari', 'Sasaram'];
  const stops = order.filter(s => checked.includes(s));
  document.getElementById('summaryRouteText').textContent =
    `${stops.length ? stops.join(' -> ') : 'Select at least 1 destination'} (${days}d · ${travellers}p)`;

  const stopCount = Math.max(1, stops.length);
  let transportINR = 0;
  if (transport === 'cab') transportINR = days * 2200 + stopCount * 1000;
  else if (transport === 'bike') transportINR = days * 900 * Math.ceil(travellers / 2) + stopCount * 400;
  else if (transport === 'tempo') transportINR = days * 4200 + stopCount * 1500;
  else if (transport === 'bus') transportINR = days * 6800 + stopCount * 2200;

  const hotelRate = hotel === '2star' ? 750 : hotel === '3star' ? 1250 : 1900;
  const hotelINR = travellers * days * hotelRate;

  const mealRate = meals === 'excluded' ? 0 : meals === 'breakfast' ? 250 : 600;
  const mealsINR = travellers * days * mealRate;

  const totalINR = transportINR + hotelINR + mealsINR;

  document.getElementById('summaryTransportCost').textContent = formatMoney(transportINR);
  document.getElementById('summaryHotelCost').textContent = formatMoney(hotelINR);
  document.getElementById('summaryMealsCost').textContent = formatMoney(mealsINR);
  document.getElementById('summaryTotalCost').textContent = formatMoney(totalINR);

  document.getElementById('vehicleTipBox').textContent =
    travellers >= 7 && (transport === 'cab' || transport === 'bike')
      ? 'Tip: Bus or Tempo Traveller fits groups of 7 or more travellers.'
      : `${stops.length} stop(s) selected for ${travellers} traveller(s) across ${days} day(s).`;

  return { stops, travellers, days, totalINR };
}

function applyPreset(stops, days) {
  document.querySelectorAll('.dest-checkbox').forEach(cb => {
    cb.checked = stops.includes(cb.value);
  });
  document.getElementById('daysInput').value = days;
  recalculatePlan();
}

function loadTrailIntoPlanner(stops, days) {
  applyPreset(stops, days);
  document.getElementById('planner-section').scrollIntoView();
}

function toggleAcc(btn) {
  btn.parentElement.classList.toggle('open');
}

function openBookingModal(title = 'Custom Kashi-Magadh Trail', inr = 11500, usd = 165, days = 3, stops = ['Varanasi', 'Ayodhya']) {
  bookingBaseINR = Number(inr) || 0; bookingBaseUSD = Number(usd) || Math.round(bookingBaseINR / INR_TO_USD);
  document.getElementById('bookingSuccessBox').classList.add('hidden');
  document.getElementById('bookingForm').classList.remove('hidden');
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalStops').textContent = stops.join(' -> ');
  document.getElementById('modalDuration').textContent = `${days} Days`;
  document.getElementById('modalTravellers').value = Math.max(1, parseInt(document.getElementById('travellersInput')?.value || '2', 10));
  document.getElementById('bkDate').min = new Date().toISOString().split('T')[0];

  const activeUser = JSON.parse(localStorage.getItem('kb_current_user') || 'null');
  if (activeUser) {
    if (!document.getElementById('bkName').value) document.getElementById('bkName').value = activeUser.name || '';
    if (!document.getElementById('bkEmail').value) document.getElementById('bkEmail').value = activeUser.email || '';
    if (!document.getElementById('bkPhone').value) document.getElementById('bkPhone').value = activeUser.phone || '';
  }

  updateBookingCurrency(); updateBookingTotal();
  document.getElementById('bookingModal').classList.add('show');
}
function updateBookingTotal() {
  const count = Math.min(60, Math.max(1, parseInt(document.getElementById('modalTravellers').value || '1', 10)));
  document.getElementById('modalTravellers').value = count;
  const isUSD = document.getElementById('bkCountry')?.value !== 'IN';
  const total = isUSD ? bookingBaseUSD * count : bookingBaseINR * count;
  document.getElementById('modalPrice').textContent = isUSD ? '$' + total.toLocaleString('en-US') + ' USD' : '₹' + total.toLocaleString('en-IN');
}
function updateBookingCurrency() { updateBookingTotal(); }
function openBookingFromPlanner() {
  const p = recalculatePlan();
  const count = Math.max(1, p.travellers);
  openBookingModal('Custom Route Planner Itinerary', p.totalINR / count, Math.round(p.totalINR / count / INR_TO_USD), p.days, p.stops.length ? p.stops : ['Varanasi']);
  document.getElementById('modalTravellers').value = count; updateBookingTotal();
}
function closeBookingModal() { document.getElementById('bookingModal').classList.remove('show'); }

function saveUserBookingHistory(entry) {
  const list = JSON.parse(localStorage.getItem('kb_bookings') || '[]');
  list.unshift(entry);
  localStorage.setItem('kb_bookings', JSON.stringify(list));
}

function startPaymentCheckout(e) {
  e.preventDefault();
  const name = document.getElementById('bkName').value.trim();
  const email = document.getElementById('bkEmail').value.trim().toLowerCase();
  const phone = document.getElementById('bkPhone').value.trim();
  const travelDate = document.getElementById('bkDate').value;
  const travellers = document.getElementById('modalTravellers').value;
  const ref = 'KB-' + Math.floor(100000 + Math.random() * 900000);

  saveUserBookingHistory({
    ref,
    name,
    email,
    phone,
    travelDate,
    travellers,
    title: document.getElementById('modalTitle').textContent,
    stops: document.getElementById('modalStops').textContent,
    duration: document.getElementById('modalDuration').textContent,
    price: document.getElementById('modalPrice').textContent,
    bookedOn: new Date().toLocaleDateString('en-IN'),
    status: 'Saved in History (Pending Gateway)'
  });

  // Safe fallback notice since live gateway checkout is not connected yet.
  const notice = document.getElementById('paymentSetupNotice');
  notice.textContent = `Booking ${ref} saved to your history (${name}). Live payment is not connected yet — configure Razorpay credentials and backend verification before charging live payments.`;
  notice.classList.add('payment-setup-notice-visible');
}
function submitGeneralEnquiry(e) {
  e.preventDefault();
  const name = document.getElementById('enqName').value.trim();
  const email = document.getElementById('enqEmail').value.trim();
  const phone = document.getElementById('enqPhone').value.trim();
  const message = document.getElementById('enqMessage').value.trim();
  const body = `Kashi & Beyond Enquiry%0AName: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0APhone: ${encodeURIComponent(phone)}%0AEnquiry: ${encodeURIComponent(message)}`;
  window.open(`https://wa.me/919905418003?text=${body}`, '_blank', 'noopener');
  document.getElementById('enquiryFeedback').textContent = 'WhatsApp enquiry opened. Please press Send in WhatsApp to deliver it.';
  document.getElementById('enquiryFeedback').classList.remove('hidden');
}

function handleNewsletterSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('newsName').value.trim();
  const fb = document.getElementById('newsletterFeedback');
  fb.textContent = `Thank you, ${name}! Subscribed to Kashi-Magadh trail updates.`;
  fb.classList.remove('hidden');
  e.target.reset();
}

function openGalleryModal(key) {
  const grid = document.getElementById('galleryGrid');
  const title = document.getElementById('galleryModalTitle');
  grid.innerHTML = '';
  let items = [];
  if (key === 'all') {
    title.textContent = 'All 23 Local Destination Photos';
    Object.values(DESTINATION_PHOTOS).forEach(arr => items.push(...arr));
  } else {
    title.textContent = `${key} Photos`;
    items = DESTINATION_PHOTOS[key] || [];
  }
  items.forEach(item => {
    const div = document.createElement('div');
    div.className = 'gallery-item';
    div.innerHTML = `<img src="${item.file}" data-fallback="${item.fallback}" alt="${item.label}" /><div>${item.label}</div>`;
    grid.appendChild(div);
  });
  attachImageFallbacks();
  document.getElementById('galleryModal').classList.add('show');
}

/* =========================================================
   REGISTER, LOGIN & BOOKING HISTORY (account.html)
   ========================================================= */
function showAuthAlert(msg, isError = true) {
  const box = document.getElementById('authAlertBox');
  if (!box) return;
  box.textContent = msg;
  box.className = 'auth-alert ' + (isError ? 'auth-alert-err' : 'auth-alert-ok');
}

function hideAuthAlert() {
  document.getElementById('authAlertBox')?.classList.add('hidden');
}

function switchAuthView(view) {
  hideAuthAlert();
  document.getElementById('registerView')?.classList.toggle('hidden', view !== 'register');
  document.getElementById('loginView')?.classList.toggle('hidden', view !== 'login');
  document.getElementById('dashboardView')?.classList.toggle('hidden', view !== 'dashboard');
}

function handleAuthRegister(e) {
  e.preventDefault();
  const users = JSON.parse(localStorage.getItem('kb_users') || '[]');
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const phone = document.getElementById('regPhone').value.trim();

  if (users.some(u => u.email === email || u.phone === phone)) {
    showAuthAlert('Yeh Email ID ya Mobile Number pehle se registered hai. Kripya Login karein.');
    return;
  }

  const user = {
    name: document.getElementById('regName').value.trim(),
    email,
    phone,
    code: document.getElementById('regCode').value,
    city: document.getElementById('regCity').value.trim(),
    circuit: document.getElementById('regCircuit').value,
    dob: document.getElementById('regDob').value,
    password: document.getElementById('regPassword').value
  };

  users.push(user);
  localStorage.setItem('kb_users', JSON.stringify(users));
  localStorage.setItem('kb_current_user', JSON.stringify(user));
  updateHeaderAccountBadge();
  showAuthAlert('Registration successful! Aapka account login ho gaya hai.', false);
  renderBookingHistoryDashboard(user);
}

function handleAuthLogin(e) {
  e.preventDefault();
  const identifier = document.getElementById('loginIdentifier').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;
  const users = JSON.parse(localStorage.getItem('kb_users') || '[]');

  const match = users.find(u => (u.email === identifier || u.phone === identifier) && u.password === password);
  if (!match) {
    showAuthAlert('Galat Email/Mobile ya Password! Kripya dobara check karein ya Register karein.');
    return;
  }

  localStorage.setItem('kb_current_user', JSON.stringify(match));
  updateHeaderAccountBadge();
  hideAuthAlert();
  renderBookingHistoryDashboard(match);
}

function handleAuthLogout() {
  localStorage.removeItem('kb_current_user');
  updateHeaderAccountBadge();
  switchAuthView('login');
  showAuthAlert('Aap successfully logout ho gaye hain.', false);
}

function renderBookingHistoryDashboard(user) {
  switchAuthView('dashboard');
  document.getElementById('dashUserTitle').textContent = `Welcome, ${user.name}`;
  document.getElementById('dashUserSubtitle').textContent = `${user.email} · ${user.code} ${user.phone} · ${user.city}`;

  const allBookings = JSON.parse(localStorage.getItem('kb_bookings') || '[]');
  const myBookings = allBookings.filter(
    b => (b.email && b.email.toLowerCase() === user.email) || (b.phone && b.phone === user.phone)
  );

  const container = document.getElementById('bookingHistoryContainer');
  if (!myBookings.length) {
    container.innerHTML = `
      <div style="text-align:center;padding:28px 16px;border:1px dashed #CBD5E1;border-radius:8px;color:#64748B;">
        <p style="font-size:14px;font-weight:700;color:#1E293B;">Abhi tak koi booking history nahi mili.</p>
        <p style="font-size:12.5px;margin:6px 0 14px;">Home page se koi bhi trail ya route book karein — wo aapke email/phone ke saath yahan dikhegi.</p>
        <a href="index.html#trails-section" class="btn-emerald-sm">Explore Trails</a>
      </div>`;
    return;
  }

  container.innerHTML = myBookings.map(b => `
    <div class="booking-hist-card">
      <div>
        <div class="booking-hist-id">REF: ${b.ref} · BOOKED ON: ${b.bookedOn || ''}</div>
        <div class="booking-hist-title">${b.title}</div>
        <div class="booking-hist-meta">Stops: ${b.stops} · ${b.duration} · Travellers: ${b.travellers || '-'} · Date: ${b.travelDate || '-'}</div>
      </div>
      <div class="booking-hist-price">
        <div>${b.price}</div>
        <span class="booking-hist-badge">${b.status || 'Saved'}</span>
      </div>
    </div>
  `).join('');
}

function updateHeaderAccountBadge() {
  const link = document.getElementById('navAccountLink');
  if (!link) return;
  const user = JSON.parse(localStorage.getItem('kb_current_user') || 'null');
  link.textContent = user ? `👤 ${user.name.split(' ')[0]} · Bookings` : '👤 Login / Register';
}

document.addEventListener('DOMContentLoaded', () => {
  attachImageFallbacks();
  recalculatePlan();
  updateHeaderAccountBadge();

  if (document.getElementById('registerView')) {
    const activeUser = JSON.parse(localStorage.getItem('kb_current_user') || 'null');
    if (activeUser) {
      renderBookingHistoryDashboard(activeUser);
    } else {
      switchAuthView('register');
    }
  }
});