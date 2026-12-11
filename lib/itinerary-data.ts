export type EventStatus = 'scheduled' | 'now' | 'done' | 'changed';

export type ItineraryEvent = {
  id: string;
  dayNumber: number;
  time: string;
  title: string;
  details: string;
  location: string;
  status: EventStatus;
  statusNote: string;
  sortOrder: number;
  updatedAt: string;
};

export type ItineraryDay = {
  dayNumber: number;
  date: string;
  weekday: string;
  title: string;
  city: string;
  events: ItineraryEvent[];
};

export type TripSupport = {
  tourLeader: { name: string; phone: string };
  mutawwif: { name: string; phone: string };
  hotels: {
    makkah: { name: string; address: string };
    madinah: { name: string; address: string };
  };
};

export type ItineraryPayload = {
  tripSlug: string;
  tripName: string;
  dateRange: string;
  departureAt: string;
  tripEndAt: string;
  departureLabel: string;
  theme: 'emerald' | 'indigo' | 'saffron' | 'private';
  highlights?: string[];
  timezoneNote: string;
  notice: string;
  updatedAt: string;
  support: TripSupport;
  days: ItineraryDay[];
  flights: Array<{ date: string; flight: string; route: string; time: string }>;
};

const makeEvent = (
  dayNumber: number,
  sortOrder: number,
  time: string,
  title: string,
  details = '',
  location = '',
): ItineraryEvent => ({
  id: `d${dayNumber}-e${sortOrder}`,
  dayNumber,
  time,
  title,
  details,
  location,
  status: 'scheduled',
  statusNote: '',
  sortOrder,
  updatedAt: '2026-08-30T00:00:00.000Z',
});

export const itinerarySeed: ItineraryPayload = {
  tripSlug: '27-september-2026',
  tripName: 'Umrah 12 Hari Ash‑Shiddiq',
  dateRange: '27 September–9 Oktober 2026',
  departureAt: '2026-09-27T13:00:00+07:00',
  tripEndAt: '2026-10-09T23:59:59+03:00',
  departureLabel: 'Ahad, 27 September 2026',
  theme: 'emerald',
  timezoneNote: 'Seluruh waktu mengikuti waktu setempat.',
  notice: 'Program dapat berubah mengikuti kondisi di lapangan. Pantau halaman ini untuk pembaruan terbaru.',
  updatedAt: '2026-08-30T00:00:00.000Z',
  support: {
    tourLeader: { name: '', phone: '' },
    mutawwif: { name: '', phone: '' },
    hotels: {
      makkah: { name: '', address: '' },
      madinah: { name: '', address: '' },
    },
  },
  flights: [
    { date: '27 Sep 2026', flight: 'EK357G · EK801G', route: 'CGK → DXB → JED', time: '17.40 · 22.30 · 00.10 · 02.05' },
    { date: '8–9 Okt 2026', flight: 'EK810G · EK356G', route: 'MED → DXB → CGK', time: '17.35 · 21.15 · 04.05 · 15.40' },
  ],
  days: [
    {
      dayNumber: 1, date: '2026-09-27', weekday: 'Ahad', title: 'Jakarta → Dubai → Jeddah', city: 'Jakarta',
      events: [
        makeEvent(1, 1, '13.00', 'Berkumpul di Bandara Soekarno–Hatta', 'Technical meeting dan persiapan keberangkatan, lima jam sebelum penerbangan.', 'Terminal 2F'),
        makeEvent(1, 2, '17.40', 'Terbang menuju Dubai', 'Penerbangan Emirates menuju Dubai dan dilanjutkan ke Jeddah.', 'Soekarno–Hatta'),
        makeEvent(1, 3, '22.30', 'Tiba di Dubai', 'Transit dan persiapan penerbangan menuju Jeddah.', 'Dubai International Airport'),
        makeEvent(1, 4, '00.10', 'Terbang menuju Jeddah', 'Penerbangan lanjutan Emirates.', 'Dubai International Airport'),
        makeEvent(1, 5, '02.05', 'Tiba di Jeddah', 'Setelah proses kedatangan, rombongan menuju hotel di Makkah.', 'Bandara King Abdul Aziz'),
      ],
    },
    {
      dayNumber: 2, date: '2026-09-28', weekday: 'Senin', title: 'Makkah · Umrah Pertama', city: 'Makkah',
      events: [
        makeEvent(2, 1, '04.00', 'Shalat Subuh dan Umrah pertama', 'Berjalan ke Masjidil Haram lalu melaksanakan thawaf, sa’i, dan tahallul.', 'Masjidil Haram'),
        makeEvent(2, 2, '07.30', 'Sarapan dan istirahat', 'Kembali ke hotel setelah umrah.', 'Hotel Makkah'),
        makeEvent(2, 3, '12.00', 'Shalat Zuhur berjamaah', '', 'Masjidil Haram'),
        makeEvent(2, 4, '15.00', 'Shalat Asar dan Free Program', '', 'Masjidil Haram'),
        makeEvent(2, 5, '16.00', 'Ziarah sekitar Masjidil Haram', 'Maulid Nabi, Sumur Zamzam, Masjid Jin, Jannatul Mu’alla, dan sekitarnya.', 'Makkah'),
        makeEvent(2, 6, '18.00', 'Shalat Magrib dan Isya berjamaah', '', 'Masjidil Haram'),
        makeEvent(2, 7, '20.00', 'Makan malam dan istirahat', '', 'Hotel Makkah'),
      ],
    },
    {
      dayNumber: 3, date: '2026-09-29', weekday: 'Selasa', title: 'City Tour Jiranah · Umrah Kedua', city: 'Makkah',
      events: [
        makeEvent(3, 1, '04.00', 'Shalat Subuh berjamaah', '', 'Masjidil Haram'),
        makeEvent(3, 2, '06.00', 'Sarapan dan berkumpul di lobi', '', 'Hotel Makkah'),
        makeEvent(3, 3, '07.30', 'City tour Makkah dan miqat Jiranah', 'Jabal Tsur, Arafah, Jabal Rahmah, Muzdalifah, Masjid Namirah, Mina, Jamarat, dan Jabal Nur.', 'Makkah · Jiranah'),
        makeEvent(3, 4, '12.00', 'Makan siang, Zuhur, dan Umrah kedua', 'Dilanjutkan thawaf, sa’i, dan tahallul.', 'Masjidil Haram'),
        makeEvent(3, 5, '15.00', 'Shalat Asar dan Free Program', '', 'Masjidil Haram'),
        makeEvent(3, 6, '18.00', 'Shalat Magrib dan Isya', '', 'Masjidil Haram'),
        makeEvent(3, 7, '20.00', 'Makan malam dan istirahat', 'Free Program menyesuaikan program travel.', 'Hotel Makkah'),
      ],
    },
    {
      dayNumber: 4, date: '2026-09-30', weekday: 'Rabu', title: 'Makkah · Free Program', city: 'Makkah',
      events: [
        makeEvent(4, 1, '04.00', 'Shalat Subuh berjamaah', '', 'Masjidil Haram'),
        makeEvent(4, 2, '06.00', 'Sarapan dan istirahat', '', 'Hotel Makkah'),
        makeEvent(4, 3, '12.00', 'Shalat Zuhur berjamaah', '', 'Masjidil Haram'),
        makeEvent(4, 4, '15.00', 'Shalat Asar dan Free Program', '', 'Masjidil Haram'),
        makeEvent(4, 5, '18.00', 'Shalat Magrib dan Isya', '', 'Masjidil Haram'),
        makeEvent(4, 6, '20.00', 'Makan malam dan istirahat', '', 'Hotel Makkah'),
      ],
    },
    {
      dayNumber: 5, date: '2026-10-01', weekday: 'Kamis', title: 'City Tour Thaif · Umrah Ketiga', city: 'Thaif',
      events: [
        makeEvent(5, 1, '04.00', 'Tahajud dan Shalat Subuh', '', 'Masjidil Haram'),
        makeEvent(5, 2, '06.00', 'Sarapan', '', 'Hotel Makkah'),
        makeEvent(5, 3, '07.30', 'Berangkat menuju Thaif', 'Berkumpul di lobi hotel.', 'Hotel Makkah'),
        makeEvent(5, 4, '12.00', 'City tour Thaif dan miqat', 'Kereta gantung, pabrik parfum, Masjid Khu’, Masjid Addas, Masjid Abdullah bin Abbas, lalu miqat di Qarnul Manazil.', 'Thaif'),
        makeEvent(5, 5, '15.00', 'Kembali dan persiapan Umrah ketiga', '', 'Makkah'),
        makeEvent(5, 6, '18.00', 'Umrah ketiga', 'Thawaf, sa’i, dan tahallul.', 'Masjidil Haram'),
        makeEvent(5, 7, '20.00', 'Makan malam dan istirahat', '', 'Hotel Makkah'),
      ],
    },
    {
      dayNumber: 6, date: '2026-10-02', weekday: 'Jumat', title: 'Makkah · Free Program', city: 'Makkah',
      events: [
        makeEvent(6, 1, '04.00', 'Shalat Subuh berjamaah', '', 'Masjidil Haram'),
        makeEvent(6, 2, '06.00', 'Sarapan dan istirahat', '', 'Hotel Makkah'),
        makeEvent(6, 3, '11.00', 'Shalat Jumat berjamaah', '', 'Masjidil Haram'),
        makeEvent(6, 4, '15.00', 'Shalat Asar dan Free Program', '', 'Masjidil Haram'),
        makeEvent(6, 5, '18.00', 'Shalat Magrib dan Isya', '', 'Masjidil Haram'),
        makeEvent(6, 6, '20.00', 'Makan malam dan persiapan koper', 'Persiapan check-out menuju Madinah esok hari.', 'Hotel Makkah'),
      ],
    },
    {
      dayNumber: 7, date: '2026-10-03', weekday: 'Sabtu', title: 'Makkah → Madinah', city: 'Perjalanan',
      events: [
        makeEvent(7, 1, '04.00', 'Shalat Subuh dan Thawaf Wada', '', 'Masjidil Haram'),
        makeEvent(7, 2, '06.00', 'Sarapan', '', 'Hotel Makkah'),
        makeEvent(7, 3, '12.00', 'Shalat Zuhur dan makan siang', '', 'Makkah'),
        makeEvent(7, 4, '14.00', 'Check-out menuju Madinah', '', 'Hotel Makkah'),
        makeEvent(7, 5, '15.00', 'Kunjungan Museum Al‑Amoudy', '', 'Perjalanan'),
        makeEvent(7, 6, '16.00', 'Ziarah Badr', 'Masjid Arisy, Jabal Malaikat, Syuhada Badr, dan Bir Rauha.', 'Badr'),
        makeEvent(7, 7, '21.00', 'Tiba di Madinah', 'Makan malam, pembagian kunci kamar, dan ziarah pertama ke Masjid Nabawi.', 'Madinah'),
        makeEvent(7, 8, '22.00', 'Istirahat', '', 'Hotel Madinah'),
      ],
    },
    {
      dayNumber: 8, date: '2026-10-04', weekday: 'Ahad', title: 'Madinah · Ziarah Dalam', city: 'Madinah',
      events: [
        makeEvent(8, 1, '04.00', 'Tahajud dan Shalat Subuh', '', 'Masjid Nabawi'),
        makeEvent(8, 2, '06.00', 'Sarapan', '', 'Hotel Madinah'),
        makeEvent(8, 3, '07.30', 'Ziarah dalam', 'Baqi, makam Rasulullah ﷺ, Abu Bakar RA, Umar RA, dan Raudhah. Waktu tentatif.', 'Masjid Nabawi'),
        makeEvent(8, 4, '12.00', 'Shalat Zuhur dan makan siang', '', 'Madinah'),
        makeEvent(8, 5, '15.00', 'Jamaah memaksimalkan ibadah masing-masing di Masjid Nabawi', '', 'Masjid Nabawi'),
        makeEvent(8, 6, '19.00', 'Shalat Magrib, Isya, dan makan malam', '', 'Masjid Nabawi'),
      ],
    },
    {
      dayNumber: 9, date: '2026-10-05', weekday: 'Senin', title: 'City Tour Madinah', city: 'Madinah',
      events: [
        makeEvent(9, 1, '04.00', 'Tahajud dan Shalat Subuh', '', 'Masjid Nabawi'),
        makeEvent(9, 2, '06.00', 'Sarapan', '', 'Hotel Madinah'),
        makeEvent(9, 3, '07.30', 'City tour dan ziarah', 'Masjid Quba, Jabal Uhud, Masjid Khandak, Kebun Kurma, dan Masjid Qiblatain.', 'Madinah'),
        makeEvent(9, 4, '12.00', 'Shalat Zuhur dan makan siang', '', 'Madinah'),
        makeEvent(9, 5, '15.00', 'Jamaah memaksimalkan ibadah masing-masing di Masjid Nabawi', '', 'Masjid Nabawi'),
        makeEvent(9, 6, '18.00', 'Shalat Magrib, Isya, dan makan malam', '', 'Masjid Nabawi'),
      ],
    },
    {
      dayNumber: 10, date: '2026-10-06', weekday: 'Selasa', title: 'Madinah · Free Program', city: 'Madinah',
      events: [
        makeEvent(10, 1, '04.00', 'Tahajud dan Shalat Subuh', '', 'Masjid Nabawi'),
        makeEvent(10, 2, '06.00', 'Sarapan dan ibadah mandiri', '', 'Madinah'),
        makeEvent(10, 3, '12.00', 'Shalat Zuhur dan makan siang', '', 'Madinah'),
        makeEvent(10, 4, '15.00', 'Jamaah memaksimalkan ibadah masing-masing di Masjid Nabawi', '', 'Masjid Nabawi'),
        makeEvent(10, 5, '18.00', 'Shalat Magrib, Isya, dan makan malam', '', 'Masjid Nabawi'),
      ],
    },
    {
      dayNumber: 11, date: '2026-10-07', weekday: 'Rabu', title: 'Jabal Magnet', city: 'Madinah',
      events: [
        makeEvent(11, 1, '04.00', 'Tahajud dan Shalat Subuh', '', 'Masjid Nabawi'),
        makeEvent(11, 2, '06.00', 'Sarapan', '', 'Hotel Madinah'),
        makeEvent(11, 3, '07.00', 'Jabal Magnet dan museum Madinah', '', 'Madinah'),
        makeEvent(11, 4, '15.00', 'Shalat Asar berjamaah', '', 'Masjid Nabawi'),
        makeEvent(11, 5, '18.00', 'Shalat Magrib, Isya, dan makan malam', '', 'Masjid Nabawi'),
      ],
    },
    {
      dayNumber: 12, date: '2026-10-08', weekday: 'Kamis', title: 'Madinah → Bandara', city: 'Madinah',
      events: [
        makeEvent(12, 1, '04.00', 'Tahajud, Shalat Subuh, dan Ziarah Wada', '', 'Masjid Nabawi'),
        makeEvent(12, 2, '06.00', 'Sarapan', '', 'Hotel Madinah'),
        makeEvent(12, 3, '13.00', 'Check-out menuju bandara', '', 'Hotel Madinah'),
        makeEvent(12, 4, '14.30', 'Tiba di bandara Madinah', '', 'Bandara Prince Mohammad bin Abdulaziz'),
        makeEvent(12, 5, '17.35', 'Terbang menuju Dubai dan Jakarta', 'Penerbangan Emirates EK810G dan EK356G.', 'Bandara Madinah'),
      ],
    },
    {
      dayNumber: 13, date: '2026-10-09', weekday: 'Jumat', title: 'Tiba di Jakarta', city: 'Jakarta',
      events: [
        makeEvent(13, 1, '15.40', 'Tiba di Bandara Soekarno–Hatta', 'Program umrah bersama Ash‑Shiddiq Tour & Travel selesai. Semoga ibadah diterima Allah SWT.', 'Jakarta'),
      ],
    },
  ],
};

const simpleDay = (
  dayNumber: number,
  date: string,
  weekday: string,
  title: string,
  city: string,
  events: Array<[string, string, string?, string?]>,
): ItineraryDay => ({
  dayNumber, date, weekday, title, city,
  events: events.map(([time, eventTitle, details = '', location = ''], index) =>
    makeEvent(dayNumber, index + 1, time, eventTitle, details, location)),
});

export const itinerary29Seed: ItineraryPayload = {
  tripSlug: '29-september-2026',
  tripName: 'Umrah Grup 29 September Ash‑Shiddiq',
  dateRange: '29 September–12 Oktober 2026',
  departureAt: '2026-09-29T09:10:00+07:00',
  tripEndAt: '2026-10-12T10:25:00+07:00',
  departureLabel: 'Selasa, 29 September 2026',
  theme: 'indigo',
  timezoneNote: 'Seluruh waktu mengikuti waktu setempat.',
  notice: 'Jadwal dapat menyesuaikan kondisi di lapangan. Pantau halaman ini untuk informasi terbaru dari tim Ash‑Shiddiq.',
  updatedAt: '2026-09-19T00:00:00.000Z',
  highlights: [
    'Akomodasi: 2 kamar double dan 1 kamar quad',
    'Hotel Makkah: check-in 29 September · check-out 4 Oktober 2026',
    'Hotel Madinah: check-in 4 Oktober · check-out 11 Oktober 2026',
  ],
  support: {
    tourLeader: { name: '', phone: '' },
    mutawwif: { name: '', phone: '' },
    hotels: {
      makkah: { name: '', address: '' },
      madinah: { name: '', address: '' },
    },
  },
  flights: [
    { date: '29 Sep 2026', flight: 'SV 817', route: 'Jakarta → Jeddah', time: '09.10—14.40' },
    { date: '11–12 Okt 2026', flight: 'SV 820', route: 'Madinah → Jakarta', time: '20.25—10.25 (+1)' },
  ],
  days: [
    simpleDay(1, '2026-09-29', 'Selasa', 'Tiba di Jeddah · Umrah Pertama', 'Makkah', [
      ['09.10', 'Penerbangan SV 817 menuju Jeddah', 'Persiapan perjalanan dan niat ihram mengikuti arahan pembimbing.', 'Jakarta'],
      ['14.40', 'Tiba di Jeddah', 'Proses kedatangan lalu perjalanan menuju hotel.', 'Bandara King Abdul Aziz'],
      ['17.00', 'Check-in hotel Makkah', 'Pembagian kamar: 2 double dan 1 quad.', 'Hotel Makkah'],
      ['20.00', 'Umrah pertama', 'Thawaf, sa’i, dan tahallul bersama pembimbing.', 'Masjidil Haram'],
    ]),
    simpleDay(2, '2026-09-30', 'Rabu', 'Makkah · Free Program', 'Makkah', [
      ['04.00', 'Shalat Subuh berjamaah', '', 'Masjidil Haram'],
      ['06.00', 'Sarapan dan istirahat', '', 'Hotel Makkah'],
      ['08.00', 'Free Program dan memperbanyak ibadah', 'Waktu dapat digunakan untuk ibadah mandiri dan istirahat.', 'Makkah'],
    ]),
    simpleDay(3, '2026-10-01', 'Kamis', 'City Tour Thaif · Umrah Kedua', 'Thaif', [
      ['07.30', 'Berangkat menuju Thaif', 'Berkumpul di lobi hotel.', 'Hotel Makkah'],
      ['12.00', 'City tour Thaif dan miqat', 'Kegiatan mengikuti arahan tim pendamping.', 'Thaif'],
      ['18.00', 'Umrah kedua', 'Thawaf, sa’i, dan tahallul.', 'Masjidil Haram'],
    ]),
    simpleDay(4, '2026-10-02', 'Jumat', 'Makkah · Free Program', 'Makkah', [
      ['04.00', 'Shalat Subuh berjamaah', '', 'Masjidil Haram'],
      ['11.00', 'Shalat Jumat berjamaah', '', 'Masjidil Haram'],
      ['13.00', 'Free Program dan ibadah mandiri', '', 'Makkah'],
    ]),
    simpleDay(5, '2026-10-03', 'Sabtu', 'City Tour Jiranah · Umrah Ketiga', 'Makkah', [
      ['07.30', 'City tour Makkah', 'Jabal Tsur, Arafah, Jabal Rahmah, Muzdalifah, Mina, Jamarat, dan Jabal Nur.', 'Makkah'],
      ['12.00', 'Miqat di Jiranah', 'Persiapan umrah bersama pembimbing.', 'Jiranah'],
      ['18.00', 'Umrah ketiga', 'Thawaf, sa’i, dan tahallul.', 'Masjidil Haram'],
    ]),
    simpleDay(6, '2026-10-04', 'Ahad', 'Thawaf Wada · Menuju Madinah', 'Perjalanan', [
      ['04.00', 'Shalat Subuh dan Thawaf Wada', '', 'Masjidil Haram'],
      ['06.00', 'Sarapan dan check-out hotel Makkah', '', 'Hotel Makkah'],
      ['14.00', 'Berangkat menuju Madinah', 'Perjalanan mengikuti arahan tim pendamping.', 'Makkah → Madinah'],
      ['21.00', 'Check-in hotel Madinah', 'Makan malam, pembagian kamar, dan istirahat.', 'Hotel Madinah'],
    ]),
    simpleDay(7, '2026-10-05', 'Senin', 'Ziarah Madinah', 'Madinah', [
      ['07.30', 'Ziarah dan city tour Madinah', 'Program bersama Grup 27: Masjid Quba, Jabal Uhud, Masjid Khandak, Kebun Kurma, dan Masjid Qiblatain.', 'Madinah'],
      ['12.00', 'Shalat Zuhur dan makan siang', '', 'Madinah'],
      ['15.00', 'Jamaah memaksimalkan ibadah masing-masing di Masjid Nabawi', '', 'Masjid Nabawi'],
    ]),
    ...[
      ['2026-10-06', 'Selasa'], ['2026-10-07', 'Rabu'], ['2026-10-08', 'Kamis'],
      ['2026-10-09', 'Jumat'], ['2026-10-10', 'Sabtu'],
    ].map(([date, weekday], index) => index === 1
      ? simpleDay(9, date, weekday, 'Jabal Magnet', 'Madinah', [
          ['04.00', 'Tahajud dan Shalat Subuh', '', 'Masjid Nabawi'],
          ['06.00', 'Sarapan', '', 'Hotel Madinah'],
          ['07.00', 'Jabal Magnet dan museum Madinah', '', 'Madinah'],
          ['15.00', 'Shalat Asar berjamaah', '', 'Masjid Nabawi'],
          ['18.00', 'Shalat Magrib, Isya, dan makan malam', '', 'Masjid Nabawi'],
        ])
      : simpleDay(index + 8, date, weekday, 'Madinah · Free Program', 'Madinah', [
          ['04.00', 'Shalat Subuh berjamaah', '', 'Masjid Nabawi'],
          ['06.00', 'Sarapan dan ibadah mandiri', '', 'Hotel Madinah'],
          ['08.00', 'Jamaah memaksimalkan ibadah masing-masing di Masjid Nabawi', '', 'Masjid Nabawi'],
          ['20.00', 'Makan malam dan istirahat', '', 'Hotel Madinah'],
        ])),
    simpleDay(13, '2026-10-11', 'Ahad', 'Madinah · Kepulangan', 'Madinah', [
      ['04.00', 'Shalat Subuh dan ziarah wada', '', 'Masjid Nabawi'],
      ['06.00', 'Sarapan dan persiapan check-out', '', 'Hotel Madinah'],
      ['12.00', 'Check-out hotel Madinah', 'Bagasi dan dokumen diperiksa sebelum menuju bandara.', 'Hotel Madinah'],
      ['20.25', 'Penerbangan SV 820 menuju Jakarta', '', 'Bandara Madinah'],
    ]),
    simpleDay(14, '2026-10-12', 'Senin', 'Tiba di Jakarta', 'Jakarta', [
      ['10.25', 'Tiba di Jakarta', 'Rangkaian perjalanan Grup 29 September selesai. Semoga ibadah diterima Allah SWT.', 'Jakarta'],
    ]),
  ],
};

export const itinerary1NovemberSeed: ItineraryPayload = {
  tripSlug: '1-november-2026',
  tripName: 'Umrah Privat 9D November Bpk. Andriansyah',
  dateRange: '1–9 November 2026',
  departureAt: '2026-11-01T08:45:00+07:00',
  tripEndAt: '2026-11-09T07:15:00+07:00',
  departureLabel: 'Ahad, 1 November 2026',
  theme: 'saffron',
  timezoneNote: 'Seluruh waktu mengikuti waktu setempat.',
  notice: 'Program dapat berubah mengikuti kondisi di lapangan. Pantau halaman ini untuk pembaruan terbaru dari tim Ash‑Shiddiq.',
  updatedAt: '2026-10-01T00:00:00.000Z',
  highlights: [
    'Umrah Privat 9D November Bpk. Andriansyah',
    'Perjalanan Makkah–Madinah dan Madinah–Jeddah menggunakan kereta cepat',
    'Penerbangan Qatar Airways melalui Doha',
  ],
  support: {
    tourLeader: { name: '', phone: '' },
    mutawwif: { name: '', phone: '' },
    hotels: {
      makkah: { name: '', address: '' },
      madinah: { name: '', address: '' },
    },
  },
  flights: [
    { date: '1 Nov 2026', flight: 'QR 959 · QR 1186', route: 'Jakarta → Doha → Jeddah', time: '08.45 · 13.05 · 15.20 · 18.00' },
    { date: '8–9 Nov 2026', flight: 'QR 1193 · QR 958', route: 'Jeddah → Doha → Jakarta', time: '12.30 · 14.50 · 18.35 · 07.15 (+1)' },
  ],
  days: [
    simpleDay(1, '2026-11-01', 'Ahad', 'Jakarta → Jeddah → Makkah · Umrah Pertama', 'Makkah', [
      ['04.30', 'Berkumpul di Bandara Soekarno–Hatta', 'Technical meeting dan persiapan keberangkatan, lima jam sebelum penerbangan.', 'Bandara Soekarno–Hatta'],
      ['08.45', 'Terbang menuju Doha dan Jeddah', 'Penerbangan Qatar Airways QR 959 dan QR 1186.', 'Jakarta'],
      ['18.00', 'Tiba di Bandara King Abdul Aziz', 'Persiapan perjalanan menuju hotel di Makkah.', 'Jeddah'],
      ['20.00', 'Check-in hotel Makkah dan makan malam', 'Pembagian kamar, makan malam, dan persiapan ibadah.', 'Hotel Makkah'],
      ['22.00', 'Umrah pertama', 'Shalat Magrib dan Isya di Masjidil Haram, dilanjutkan thawaf, sa’i, dan tahallul.', 'Masjidil Haram'],
    ]),
    simpleDay(2, '2026-11-02', 'Senin', 'Makkah · Ziarah Dalam', 'Makkah', [
      ['04.00', 'Tahajud dan Shalat Subuh berjamaah', '', 'Masjidil Haram'],
      ['07.30', 'Memperbanyak ibadah', '', 'Masjidil Haram'],
      ['12.00', 'Shalat Zuhur berjamaah', '', 'Masjidil Haram'],
      ['15.00', 'Shalat Asar dan Free Program', '', 'Masjidil Haram'],
      ['16.00', 'Ziarah sekitar Masjidil Haram', 'Maulid Nabi, Sumur Zamzam, Masjid Jin, Jannatul Mu’alla, dan sekitarnya.', 'Makkah'],
      ['18.00', 'Shalat Magrib dan Isya berjamaah', '', 'Masjidil Haram'],
      ['20.00', 'Makan malam dan istirahat', '', 'Hotel Makkah'],
    ]),
    simpleDay(3, '2026-11-03', 'Selasa', 'City Tour Jiranah · Umrah Kedua', 'Makkah', [
      ['04.00', 'Shalat Subuh berjamaah', '', 'Masjidil Haram'],
      ['06.00', 'Sarapan', '', 'Hotel Makkah'],
      ['07.30', 'City tour Makkah dan miqat Jiranah', 'Jabal Tsur, Arafah, Jabal Rahmah, Muzdalifah, Masjid Namirah, Mina, Jamarat, dan Jabal Nur. Mengambil miqat di Jiranah.', 'Makkah · Jiranah'],
      ['12.00', 'Makan siang, Zuhur, dan Umrah kedua', 'Dilanjutkan thawaf, sa’i, dan tahallul.', 'Masjidil Haram'],
      ['15.00', 'Shalat Asar dan Free Program', '', 'Masjidil Haram'],
      ['18.00', 'Shalat Magrib dan Isya berjamaah', '', 'Masjidil Haram'],
      ['20.00', 'Makan malam dan istirahat', '', 'Hotel Makkah'],
    ]),
    simpleDay(4, '2026-11-04', 'Rabu', 'City Tour Thaif · Umrah Ketiga', 'Thaif', [
      ['04.00', 'Tahajud dan Shalat Subuh berjamaah', '', 'Masjidil Haram'],
      ['06.00', 'Sarapan', '', 'Hotel Makkah'],
      ['07.30', 'City tour Thaif dan miqat Qarnul Manazil', 'Kereta gantung, pabrik parfum, Masjid Khu’, Masjid Addas, dan Masjid Abdullah bin Abbas. Mengambil miqat untuk umrah ketiga.', 'Thaif'],
      ['16.00', 'Umrah ketiga', 'Shalat Magrib berjamaah dilanjutkan thawaf, sa’i, dan tahallul.', 'Masjidil Haram'],
      ['20.00', 'Makan malam dan persiapan koper', 'Persiapan menuju Madinah pada hari berikutnya.', 'Hotel Makkah'],
    ]),
    simpleDay(5, '2026-11-05', 'Kamis', 'Makkah → Madinah', 'Perjalanan', [
      ['04.00', 'Shalat Subuh dan Thawaf Wada', '', 'Masjidil Haram'],
      ['06.00', 'Sarapan', '', 'Hotel Makkah'],
      ['14.00', 'Check-out dan berangkat menuju Madinah', '', 'Hotel Makkah'],
      ['15.00', 'Menuju stasiun kereta cepat', 'Perjalanan Makkah–Madinah menggunakan Fast Train.', 'Stasiun kereta cepat'],
      ['19.00', 'Tiba di Madinah dan check-in hotel', 'Makan malam, pembagian kunci kamar, lalu ziarah pertama ke Masjid Nabawi.', 'Madinah'],
      ['21.00', 'Istirahat', '', 'Hotel Madinah'],
    ]),
    simpleDay(6, '2026-11-06', 'Jumat', 'Madinah · Ziarah Dalam', 'Madinah', [
      ['04.00', 'Tahajud dan Shalat Subuh berjamaah', '', 'Masjid Nabawi'],
      ['06.00', 'Sarapan', '', 'Hotel Madinah'],
      ['07.30', 'Ziarah dalam', 'Ziarah Baqi, makam Rasulullah ﷺ, Abu Bakar RA, Umar RA, dan Raudhah. Waktu tentatif.', 'Masjid Nabawi'],
      ['12.00', 'Shalat Jumat dan makan siang', 'Dilanjutkan makan siang di hotel.', 'Masjid Nabawi'],
      ['13.00', 'Ziarah sekitar Masjid Nabawi', 'Masjid Abu Bakar, Masjid Ghumamah, dan sekitarnya.', 'Madinah'],
      ['15.00', 'Jamaah memaksimalkan ibadah masing-masing di Masjid Nabawi', '', 'Masjid Nabawi'],
      ['19.00', 'Shalat Magrib, Isya, dan makan malam', '', 'Masjid Nabawi'],
    ]),
    simpleDay(7, '2026-11-07', 'Sabtu', 'Madinah · City Tour', 'Madinah', [
      ['04.00', 'Tahajud dan Shalat Subuh berjamaah', '', 'Masjid Nabawi'],
      ['06.00', 'Sarapan', '', 'Hotel Madinah'],
      ['07.00', 'City tour dan ziarah Madinah', 'Masjid Quba, Jabal Uhud, Masjid Khandak, Kebun Kurma, dan Masjid Qiblatain.', 'Madinah'],
      ['12.00', 'Shalat Zuhur dan makan siang', '', 'Madinah'],
      ['15.00', 'Jamaah memaksimalkan ibadah masing-masing di Masjid Nabawi', '', 'Masjid Nabawi'],
      ['18.00', 'Shalat Magrib, Isya, dan makan malam', '', 'Masjid Nabawi'],
    ]),
    simpleDay(8, '2026-11-08', 'Ahad', 'Madinah → Jeddah', 'Perjalanan', [
      ['04.00', 'Tahajud, Shalat Subuh, dan Ziarah Wada', '', 'Masjid Nabawi'],
      ['06.00', 'Sarapan', '', 'Hotel Madinah'],
      ['07.30', 'Check-out dan menuju Bandara Jeddah', 'Perjalanan menggunakan kereta cepat (Fast Train).', 'Madinah → Jeddah'],
      ['11.00', 'Tiba di Bandara King Abdul Aziz', '', 'Jeddah'],
      ['12.30', 'Terbang menuju Doha dan Jakarta', 'Penerbangan Qatar Airways QR 1193 dan QR 958.', 'Bandara King Abdul Aziz'],
    ]),
    simpleDay(9, '2026-11-09', 'Senin', 'Tiba di Jakarta', 'Jakarta', [
      ['07.15', 'Tiba di Bandara Soekarno–Hatta', 'Rangkaian umrah 9 hari bersama Ash‑Shiddiq Tour & Travel selesai. Semoga ibadah diterima Allah SWT.', 'Jakarta'],
    ]),
  ],
};

export const itinerary27NovemberSeed: ItineraryPayload = {
  tripSlug: '27-november-2026',
  tripName: 'Umrah Garuda 27 November · Jeddah–Madinah',
  dateRange: '27 November–9 Desember 2026',
  departureAt: '2026-11-27T16:20:00+07:00',
  tripEndAt: '2026-12-09T07:05:00+07:00',
  departureLabel: 'Jumat, 27 November 2026',
  theme: 'emerald',
  timezoneNote: 'Seluruh waktu mengikuti waktu setempat (WIB di Indonesia, AST di Arab Saudi). Waktu kegiatan selain penerbangan dan keberangkatan ke bandara 8 Desember pukul 11.00 merupakan perkiraan.',
  notice: 'Urutan program mengikuti rencana perjalanan. Jam kegiatan di luar penerbangan dan keberangkatan ke bandara 8 Desember pukul 11.00 dapat menyesuaikan kondisi lapangan; ikuti arahan Tour Leader.',
  updatedAt: '2026-11-06T14:07:00.000Z',
  highlights: [
    'Garuda Indonesia · berangkat ke Jeddah, pulang dari Madinah',
    'Makkah 27 November–3 Desember · Madinah 3–8 Desember',
    'Tiba kembali di Jakarta 9 Desember pukul 07.05 WIB',
  ],
  support: {
    tourLeader: { name: '', phone: '' },
    mutawwif: { name: '', phone: '' },
    hotels: {
      makkah: { name: '', address: '' },
      madinah: { name: '', address: '' },
    },
  },
  flights: [
    { date: '27 Nov 2026', flight: 'GA 982', route: 'Jakarta → Jeddah', time: '16.20 WIB → 22.30 AST' },
    { date: '8–9 Des 2026', flight: 'GA 969', route: 'Madinah → Jakarta', time: '17.20 AST → 07.05 WIB (+1)' },
  ],
  days: [
    simpleDay(1, '2026-11-27', 'Jumat', 'Jakarta → Jeddah → Makkah', 'Perjalanan', [
      ['12.00', 'Berkumpul di Bandara Soekarno–Hatta', 'Waktu berkumpul perkiraan; konfirmasi kembali kepada Tour Leader.', 'Jakarta'],
      ['13.00', 'Check-in dan persiapan penerbangan', 'Pemeriksaan dokumen, bagasi, dan arahan keberangkatan. Waktu perkiraan.', 'Bandara Soekarno–Hatta'],
      ['16.20', 'Penerbangan GA 982 menuju Jeddah', 'Garuda Indonesia, jadwal sesuai informasi penerbangan.', 'Jakarta'],
      ['22.30', 'Tiba di Jeddah', 'Proses imigrasi dan pengambilan bagasi.', 'Bandara Jeddah'],
      ['23.30', 'Menuju Makkah untuk umrah pertama', 'Setelah tiba dan bersiap, umrah pertama dilaksanakan pada dini hari 28 November.', 'Jeddah → Makkah'],
    ]),
    simpleDay(2, '2026-11-28', 'Sabtu', 'Umrah Pertama · Free Program', 'Makkah', [
      ['01.30', 'Umrah pertama', 'Waktu perkiraan setelah perjalanan dari Jeddah dan persiapan di Makkah.', 'Masjidil Haram'],
      ['04.30', 'Kembali ke hotel dan istirahat', 'Setelah rangkaian umrah selesai; waktu menyesuaikan kondisi jemaah.', 'Hotel Makkah'],
      ['07.30', 'Sarapan dan pemulihan', 'Istirahat setelah perjalanan dan umrah malam.', 'Hotel Makkah'],
      ['12.30', 'Ibadah siang dan makan siang', 'Waktu salat mengikuti jadwal setempat.', 'Makkah'],
      ['15.30', 'Free Program', 'Jemaah memaksimalkan ibadah masing-masing di Masjidil Haram.', 'Masjidil Haram'],
      ['18.00', 'Ibadah malam', 'Salat Magrib dan Isya mengikuti jadwal setempat.', 'Masjidil Haram'],
      ['20.00', 'Makan malam dan istirahat', 'Penutup kegiatan hari ini.', 'Hotel Makkah'],
    ]),
    simpleDay(3, '2026-11-29', 'Ahad', 'City Tour Makkah · Umrah Kedua', 'Makkah', [
      ['04.30', 'Ibadah pagi', 'Tahajud dan salat Subuh mengikuti jadwal setempat.', 'Masjidil Haram'],
      ['06.30', 'Sarapan', 'Persiapan city tour.', 'Hotel Makkah'],
      ['07.30', 'Berkumpul untuk city tour Makkah', 'Waktu dan titik kumpul dikonfirmasi oleh Tour Leader.', 'Hotel Makkah'],
      ['08.00', 'City tour Makkah', 'Jabal Tsur, Arafah, Jabal Rahmah, Muzdalifah, Masjid Namirah, Mina (Jamarat), dan Jabal Nur. Urutan kunjungan menyesuaikan kondisi lapangan.', 'Makkah'],
      ['12.00', 'Miqat di Ji’ronah', 'Mengambil miqat untuk umrah kedua setelah city tour. Waktu perkiraan.', 'Ji’ronah'],
      ['13.30', 'Umrah kedua', 'Dilanjutkan tawaf, sa’i, dan tahallul. Waktu perkiraan.', 'Masjidil Haram'],
      ['18.00', 'Free Program', 'Jemaah dapat melanjutkan ibadah masing-masing.', 'Makkah'],
      ['20.00', 'Makan malam dan istirahat', 'Penutup kegiatan setelah umrah kedua.', 'Hotel Makkah'],
    ]),
    simpleDay(4, '2026-11-30', 'Senin', 'Free Program Makkah', 'Makkah', [
      ['04.30', 'Ibadah pagi', 'Tahajud dan salat Subuh mengikuti jadwal setempat.', 'Masjidil Haram'],
      ['07.00', 'Sarapan', 'Waktu perkiraan.', 'Hotel Makkah'],
      ['09.00', 'Free Program', 'Jemaah memaksimalkan ibadah masing-masing di Masjidil Haram. Waktu fleksibel.', 'Makkah'],
      ['12.30', 'Ibadah siang dan makan siang', 'Salat Zuhur mengikuti jadwal setempat.', 'Makkah'],
      ['15.30', 'Free Program', 'Jemaah melanjutkan ibadah masing-masing.', 'Masjidil Haram'],
      ['18.00', 'Ibadah malam', 'Salat Magrib dan Isya mengikuti jadwal setempat.', 'Masjidil Haram'],
      ['20.00', 'Makan malam dan istirahat', 'Penutup kegiatan hari ini.', 'Hotel Makkah'],
    ]),
    simpleDay(5, '2026-12-01', 'Selasa', 'City Tour Thaif · Umrah Ketiga', 'Thaif', [
      ['04.30', 'Ibadah pagi', 'Tahajud dan salat Subuh mengikuti jadwal setempat.', 'Masjidil Haram'],
      ['06.30', 'Sarapan', 'Persiapan perjalanan ke Thaif.', 'Hotel Makkah'],
      ['07.30', 'Berkumpul untuk city tour Thaif', 'Waktu dan titik kumpul dikonfirmasi oleh Tour Leader.', 'Hotel Makkah'],
      ['08.00', 'City tour Thaif', 'Kereta gantung, pabrik parfum, Masjid Khu’, Masjid Addas, dan Masjid Abdullah bin Abbas. Urutan kunjungan menyesuaikan kondisi lapangan.', 'Thaif'],
      ['12.30', 'Istirahat, ibadah, dan makan siang', 'Waktu menyesuaikan perjalanan di Thaif.', 'Thaif'],
      ['15.00', 'Miqat di Qarnul Manazil', 'Mengambil miqat untuk umrah ketiga dalam perjalanan kembali ke Makkah. Waktu perkiraan.', 'Qarnul Manazil'],
      ['18.00', 'Kembali ke Makkah', 'Waktu tiba perkiraan.', 'Thaif → Makkah'],
      ['20.00', 'Umrah ketiga', 'Dilanjutkan tawaf, sa’i, dan tahallul. Waktu perkiraan.', 'Masjidil Haram'],
      ['22.00', 'Kembali ke hotel dan istirahat', 'Setelah rangkaian umrah selesai; waktu dapat berubah.', 'Hotel Makkah'],
    ]),
    simpleDay(6, '2026-12-02', 'Rabu', 'Free Program Makkah', 'Makkah', [
      ['04.30', 'Ibadah pagi', 'Tahajud dan salat Subuh mengikuti jadwal setempat.', 'Masjidil Haram'],
      ['07.00', 'Sarapan', 'Waktu perkiraan.', 'Hotel Makkah'],
      ['09.00', 'Free Program', 'Jemaah memaksimalkan ibadah masing-masing di Masjidil Haram. Waktu fleksibel.', 'Makkah'],
      ['12.30', 'Ibadah siang dan makan siang', 'Salat Zuhur mengikuti jadwal setempat.', 'Makkah'],
      ['15.30', 'Free Program', 'Jemaah melanjutkan ibadah masing-masing.', 'Masjidil Haram'],
      ['18.00', 'Ibadah malam', 'Salat Magrib dan Isya mengikuti jadwal setempat.', 'Masjidil Haram'],
      ['20.00', 'Persiapan pindah ke Madinah', 'Siapkan koper untuk check-out keesokan hari. Waktu perkiraan.', 'Hotel Makkah'],
    ]),
    simpleDay(7, '2026-12-03', 'Kamis', 'Makkah → Badar → Madinah', 'Perjalanan', [
      ['04.30', 'Ibadah pagi dan persiapan perjalanan', 'Salat Subuh mengikuti jadwal setempat.', 'Makkah'],
      ['06.30', 'Sarapan dan pemeriksaan koper', 'Pastikan barang bawaan siap sebelum check-out.', 'Hotel Makkah'],
      ['08.00', 'Check-out hotel Makkah', 'Waktu perkiraan; ikuti pengumuman Tour Leader.', 'Hotel Makkah'],
      ['09.00', 'Berangkat menuju Madinah', 'Perjalanan melalui Badar.', 'Makkah → Badar'],
      ['13.00', 'Ziarah Badar', 'Waktu kunjungan perkiraan, menyesuaikan perjalanan.', 'Badar'],
      ['15.00', 'Melanjutkan perjalanan ke Madinah', 'Waktu berangkat kembali menyesuaikan kunjungan Badar.', 'Badar → Madinah'],
      ['19.00', 'Tiba di Madinah dan check-in hotel', 'Waktu tiba perkiraan.', 'Hotel Madinah'],
      ['20.30', 'Ziarah Rasulullah ﷺ', 'Dilaksanakan setelah tiba di Madinah pada malam hari.', 'Masjid Nabawi'],
      ['22.00', 'Istirahat', 'Setelah ziarah malam; waktu dapat berubah.', 'Hotel Madinah'],
    ]),
    simpleDay(8, '2026-12-04', 'Jumat', 'Ziarah Dakhili', 'Madinah', [
      ['04.30', 'Ibadah pagi', 'Tahajud dan salat Subuh mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['06.30', 'Sarapan', 'Persiapan ziarah dakhili.', 'Hotel Madinah'],
      ['08.00', 'Ziarah dakhili di sekitar Masjid Nabawi', 'Waktu dan urutan kunjungan dikonfirmasi pendamping.', 'Sekitar Masjid Nabawi'],
      ['12.30', 'Salat Jumat dan makan siang', 'Waktu salat mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['14.00', 'Free Program', 'Jemaah memaksimalkan ibadah masing-masing di Masjid Nabawi.', 'Madinah'],
      ['18.00', 'Ibadah malam', 'Salat Magrib dan Isya mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['20.00', 'Makan malam dan istirahat', 'Penutup kegiatan hari ini.', 'Hotel Madinah'],
    ]),
    simpleDay(9, '2026-12-05', 'Sabtu', 'Museum Madinah & Ziarah Raudhah · Tentatif', 'Madinah', [
      ['04.30', 'Ibadah pagi', 'Tahajud dan salat Subuh mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['06.30', 'Sarapan', 'Waktu perkiraan.', 'Hotel Madinah'],
      ['09.00', 'Kunjungan Museum Madinah', 'Tentatif; menunggu konfirmasi ketersediaan dan arahan Tour Leader.', 'Madinah'],
      ['12.30', 'Ibadah siang dan makan siang', 'Salat Zuhur mengikuti jadwal setempat.', 'Madinah'],
      ['13.00', 'Free Program', 'Jika kunjungan museum tidak terlaksana, jemaah dapat memaksimalkan ibadah di Masjid Nabawi.', 'Madinah'],
      ['—', 'Ziarah Raudhah (tentatif)', 'Menunggu konfirmasi izin dan jadwal. Waktu kunjungan mengikuti slot yang diperoleh serta arahan Tour Leader.', 'Masjid Nabawi'],
      ['18.00', 'Ibadah malam', 'Salat Magrib dan Isya mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['20.00', 'Makan malam dan istirahat', 'Penutup kegiatan hari ini.', 'Hotel Madinah'],
    ]),
    simpleDay(10, '2026-12-06', 'Ahad', 'City Tour Madinah', 'Madinah', [
      ['04.30', 'Ibadah pagi', 'Tahajud dan salat Subuh mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['06.30', 'Sarapan', 'Persiapan city tour.', 'Hotel Madinah'],
      ['07.30', 'Berkumpul untuk city tour Madinah', 'Waktu dan titik kumpul dikonfirmasi oleh Tour Leader.', 'Hotel Madinah'],
      ['08.00', 'Ziarah Masjid Quba dan Jabal Uhud', 'Urutan kunjungan menyesuaikan kondisi di lapangan.', 'Madinah'],
      ['11.00', 'Kunjungan kebun kurma', 'Waktu kunjungan perkiraan.', 'Madinah'],
      ['12.30', 'Ibadah siang dan makan siang', 'Salat Zuhur mengikuti jadwal setempat.', 'Madinah'],
      ['13.00', 'Kembali dan Free Program', 'Jemaah memaksimalkan ibadah masing-masing di Masjid Nabawi.', 'Madinah'],
      ['18.00', 'Ibadah malam', 'Salat Magrib dan Isya mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['20.00', 'Makan malam dan istirahat', 'Penutup kegiatan hari ini.', 'Hotel Madinah'],
    ]),
    simpleDay(11, '2026-12-07', 'Senin', 'Free Program · Persiapan Check-out', 'Madinah', [
      ['04.30', 'Ibadah pagi', 'Tahajud dan salat Subuh mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['07.00', 'Sarapan', 'Waktu perkiraan.', 'Hotel Madinah'],
      ['09.00', 'Free Program', 'Jemaah memaksimalkan ibadah masing-masing di Masjid Nabawi. Waktu fleksibel.', 'Madinah'],
      ['12.30', 'Ibadah siang dan makan siang', 'Salat Zuhur mengikuti jadwal setempat.', 'Madinah'],
      ['15.30', 'Free Program', 'Jemaah melanjutkan ibadah masing-masing di Masjid Nabawi.', 'Madinah'],
      ['18.00', 'Ibadah malam', 'Salat Magrib dan Isya mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['20.00', 'Persiapan check-out', 'Siapkan koper dan dokumen untuk kepulangan. Waktu perkiraan.', 'Hotel Madinah'],
      ['21.00', 'Istirahat', 'Penutup kegiatan hari ini.', 'Hotel Madinah'],
    ]),
    simpleDay(12, '2026-12-08', 'Selasa', 'Madinah → Jakarta', 'Perjalanan', [
      ['04.30', 'Ibadah pagi', 'Salat Subuh mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['06.30', 'Sarapan dan pemeriksaan barang', 'Pastikan koper dan dokumen perjalanan siap.', 'Hotel Madinah'],
      ['09.00', 'Check-out hotel Madinah', 'Waktu perkiraan; ikuti arahan Tour Leader.', 'Hotel Madinah'],
      ['11.00', 'Menuju Bandara Madinah', 'Sesuai rencana keberangkatan rombongan.', 'Madinah'],
      ['13.30', 'Check-in dan proses keberangkatan', 'Bagasi, imigrasi, dan persiapan penerbangan. Waktu perkiraan.', 'Bandara Madinah'],
      ['17.20', 'Penerbangan GA 969 menuju Jakarta', 'Garuda Indonesia, jadwal sesuai informasi penerbangan.', 'Bandara Madinah'],
    ]),
    simpleDay(13, '2026-12-09', 'Rabu', 'Tiba di Jakarta', 'Jakarta', [
      ['07.05', 'Tiba di Bandara Soekarno–Hatta', 'Waktu kedatangan WIB (+1 dari keberangkatan Madinah).', 'Jakarta'],
      ['08.00', 'Proses kedatangan dan pengambilan bagasi', 'Waktu perkiraan, menyesuaikan proses bandara.', 'Bandara Soekarno–Hatta'],
      ['09.00', 'Menuju area penjemputan', 'Jemaah melanjutkan perjalanan masing-masing. Waktu perkiraan.', 'Jakarta'],
      ['09.30', 'Rangkaian perjalanan selesai', 'Semoga ibadah umrah diterima Allah SWT.', 'Jakarta'],
    ]),
  ],
};

export const itinerary6DecemberSeed: ItineraryPayload = {
  tripSlug: '6-desember-2026',
  tripName: 'Umrah 9D Grup 6 Desember',
  dateRange: '6–14 Desember 2026',
  departureAt: '2026-12-06T17:30:00+07:00',
  tripEndAt: '2026-12-14T10:25:00+07:00',
  departureLabel: 'Ahad, 6 Desember 2026',
  theme: 'indigo',
  timezoneNote: 'Seluruh waktu mengikuti waktu setempat (WIB di Indonesia, AST di Arab Saudi). Selain waktu penerbangan, jam kegiatan merupakan perkiraan dan dapat berubah mengikuti arahan Tour Leader.',
  notice: 'Urutan kegiatan mengikuti program perjalanan. Mohon perhatikan pengumuman Tour Leader untuk titik kumpul dan penyesuaian waktu di lapangan.',
  updatedAt: '2026-11-24T00:00:00.000Z',
  highlights: [
    'Saudia Airlines · berangkat ke Jeddah, pulang dari Madinah',
    'Makkah 7–10 Desember · Madinah 10–13 Desember',
    'Tiba kembali di Jakarta 14 Desember pukul 10.25 WIB',
  ],
  support: {
    tourLeader: { name: '', phone: '' },
    mutawwif: { name: '', phone: '' },
    hotels: {
      makkah: { name: '', address: '' },
      madinah: { name: '', address: '' },
    },
  },
  flights: [
    { date: '6 Des 2026', flight: 'SV 819', route: 'Jakarta → Jeddah', time: '17.30 WIB → 23.25 AST' },
    { date: '13–14 Des 2026', flight: 'SV 820', route: 'Madinah → Jakarta', time: '20.50 AST → 10.25 WIB (+1)' },
  ],
  days: [
    simpleDay(1, '2026-12-06', 'Ahad', 'Jakarta → Jeddah · Villa Jeddah', 'Perjalanan', [
      ['12.30', 'Berkumpul di Bandara Soekarno–Hatta', 'Waktu berkumpul perkiraan; konfirmasi kembali kepada Tour Leader.', 'Jakarta'],
      ['13.30', 'Check-in dan persiapan penerbangan', 'Pemeriksaan dokumen, bagasi, dan arahan keberangkatan.', 'Bandara Soekarno–Hatta'],
      ['17.30', 'Penerbangan SV 819 menuju Jeddah', 'Saudia Airlines, jadwal sesuai informasi penerbangan.', 'Jakarta'],
      ['23.25', 'Tiba di Bandara Jeddah', 'Proses imigrasi dan pengambilan bagasi.', 'Bandara King Abdulaziz'],
      ['00.30', 'Menuju villa Jeddah', 'Waktu perkiraan setelah seluruh jemaah selesai proses kedatangan.', 'Jeddah'],
      ['01.30', 'Istirahat di villa', 'Penutup kegiatan hari pertama.', 'Villa Jeddah'],
    ]),
    simpleDay(2, '2026-12-07', 'Senin', 'Jeddah → Makkah · Umrah Pertama', 'Makkah', [
      ['06.00', 'Persiapan dan sarapan', 'Persiapan menuju Makkah.', 'Villa Jeddah'],
      ['08.00', 'Berangkat menuju Makkah', 'Perjalanan dari Jeddah menuju hotel Makkah.', 'Jeddah → Makkah'],
      ['10.30', 'Check-in hotel Makkah', 'Pembagian kamar dan penempatan bagasi; waktu menyesuaikan ketersediaan kamar.', 'Hotel Makkah'],
      ['12.30', 'Ibadah siang dan makan siang', 'Salat Zuhur mengikuti jadwal setempat.', 'Makkah'],
      ['15.30', 'Istirahat dan persiapan umrah', 'Persiapan pakaian ihram serta arahan ibadah.', 'Hotel Makkah'],
      ['18.00', 'Menuju Masjidil Haram', 'Persiapan pelaksanaan umrah pertama.', 'Makkah'],
      ['20.00', 'Umrah pertama', 'Tawaf, sa’i, dan tahallul; waktu dapat menyesuaikan kepadatan Masjidil Haram.', 'Masjidil Haram'],
      ['23.00', 'Kembali ke hotel dan istirahat', 'Penutup kegiatan hari ini.', 'Hotel Makkah'],
    ]),
    simpleDay(3, '2026-12-08', 'Selasa', 'City Tour Makkah · Umrah Kedua', 'Makkah', [
      ['04.30', 'Ibadah pagi', 'Tahajud dan salat Subuh mengikuti jadwal setempat.', 'Masjidil Haram'],
      ['06.30', 'Sarapan', 'Persiapan city tour.', 'Hotel Makkah'],
      ['07.30', 'Berkumpul untuk city tour Makkah', 'Waktu dan titik kumpul dikonfirmasi oleh Tour Leader.', 'Hotel Makkah'],
      ['08.00', 'City tour Makkah', 'Jabal Tsur, Arafah, Jabal Rahmah, Muzdalifah, Masjid Namirah, Mina (Jamarat), dan Jabal Nur. Urutan kunjungan menyesuaikan kondisi lapangan.', 'Makkah'],
      ['12.00', 'Miqat di Ji’ronah', 'Mengambil miqat untuk umrah kedua setelah city tour. Waktu perkiraan.', 'Ji’ronah'],
      ['13.30', 'Umrah kedua', 'Dilanjutkan tawaf, sa’i, dan tahallul. Waktu perkiraan.', 'Masjidil Haram'],
      ['18.00', 'Ibadah malam', 'Salat Magrib dan Isya mengikuti jadwal setempat.', 'Masjidil Haram'],
      ['20.00', 'Makan malam dan istirahat', 'Penutup kegiatan setelah umrah kedua.', 'Hotel Makkah'],
    ]),
    simpleDay(4, '2026-12-09', 'Rabu', 'City Tour Thaif · Umrah Ketiga', 'Thaif', [
      ['04.30', 'Ibadah pagi', 'Tahajud dan salat Subuh mengikuti jadwal setempat.', 'Masjidil Haram'],
      ['06.30', 'Sarapan', 'Persiapan perjalanan ke Thaif.', 'Hotel Makkah'],
      ['07.30', 'Berkumpul untuk city tour Thaif', 'Waktu dan titik kumpul dikonfirmasi oleh Tour Leader.', 'Hotel Makkah'],
      ['08.00', 'City tour Thaif', 'Kereta gantung, pabrik parfum, Masjid Khu’, Masjid Addas, dan Masjid Abdullah bin Abbas. Urutan kunjungan menyesuaikan kondisi lapangan.', 'Thaif'],
      ['12.30', 'Istirahat, ibadah, dan makan siang', 'Waktu menyesuaikan perjalanan di Thaif.', 'Thaif'],
      ['15.00', 'Miqat di Qarnul Manazil', 'Mengambil miqat untuk umrah ketiga dalam perjalanan kembali ke Makkah. Waktu perkiraan.', 'Qarnul Manazil'],
      ['18.00', 'Kembali ke Makkah', 'Waktu tiba perkiraan.', 'Thaif → Makkah'],
      ['20.00', 'Umrah ketiga', 'Dilanjutkan tawaf, sa’i, dan tahallul. Waktu perkiraan.', 'Masjidil Haram'],
      ['22.00', 'Kembali ke hotel dan istirahat', 'Penutup kegiatan hari ini.', 'Hotel Makkah'],
    ]),
    simpleDay(5, '2026-12-10', 'Kamis', 'Makkah → Madinah', 'Perjalanan', [
      ['04.30', 'Ibadah pagi dan persiapan perjalanan', 'Salat Subuh mengikuti jadwal setempat.', 'Masjidil Haram'],
      ['06.30', 'Sarapan dan pemeriksaan koper', 'Pastikan barang bawaan siap sebelum check-out.', 'Hotel Makkah'],
      ['08.00', 'Free Program dan persiapan check-out', 'Jemaah dapat melanjutkan ibadah atau mempersiapkan barang bawaan.', 'Makkah'],
      ['12.00', 'Salat Zuhur dan makan siang', 'Waktu mengikuti jadwal setempat.', 'Makkah'],
      ['12.30', 'Check-out hotel Makkah', 'Dilaksanakan setelah Zuhur; ikuti arahan Tour Leader.', 'Hotel Makkah'],
      ['13.30', 'Berangkat menuju Madinah', 'Moda transportasi mengikuti pengaturan perjalanan.', 'Makkah → Madinah'],
      ['18.00', 'Tiba di Madinah dan check-in hotel', 'Pembagian kunci kamar dan penempatan bagasi.', 'Hotel Madinah'],
      ['20.00', 'Ziarah pertama ke Masjid Nabawi', 'Salam kepada Rasulullah ﷺ dan orientasi area Masjid Nabawi.', 'Masjid Nabawi'],
      ['21.30', 'Makan malam dan istirahat', 'Penutup kegiatan hari ini.', 'Hotel Madinah'],
    ]),
    simpleDay(6, '2026-12-11', 'Jumat', 'Ziarah Sekitar Nabawi & Raudhah', 'Madinah', [
      ['04.30', 'Ibadah pagi', 'Tahajud dan salat Subuh mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['06.30', 'Sarapan', 'Persiapan ziarah.', 'Hotel Madinah'],
      ['08.00', 'Ziarah sekitar Masjid Nabawi', 'Ziarah Baqi, makam Rasulullah ﷺ, Abu Bakar RA, Umar RA, Masjid Abu Bakar, dan Masjid Ghumamah. Urutan menyesuaikan kondisi lapangan.', 'Sekitar Masjid Nabawi'],
      ['12.30', 'Salat Jumat dan makan siang', 'Waktu salat mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['14.00', 'Free Program', 'Jemaah memaksimalkan ibadah masing-masing di Masjid Nabawi.', 'Madinah'],
      ['—', 'Ziarah Raudhah (tentatif)', 'Menunggu konfirmasi izin dan jadwal. Waktu kunjungan mengikuti slot yang diperoleh serta arahan Tour Leader.', 'Masjid Nabawi'],
      ['18.00', 'Ibadah malam', 'Salat Magrib dan Isya mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['20.00', 'Makan malam dan istirahat', 'Penutup kegiatan hari ini.', 'Hotel Madinah'],
    ]),
    simpleDay(7, '2026-12-12', 'Sabtu', 'City Tour Madinah', 'Madinah', [
      ['04.30', 'Ibadah pagi', 'Tahajud dan salat Subuh mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['06.30', 'Sarapan', 'Persiapan city tour.', 'Hotel Madinah'],
      ['07.30', 'Berkumpul untuk city tour Madinah', 'Waktu dan titik kumpul dikonfirmasi oleh Tour Leader.', 'Hotel Madinah'],
      ['08.00', 'City tour dan ziarah Madinah', 'Masjid Quba, Jabal Uhud, Masjid Khandak, Kebun Kurma, dan Masjid Qiblatain. Urutan kunjungan menyesuaikan kondisi lapangan.', 'Madinah'],
      ['12.30', 'Ibadah siang dan makan siang', 'Salat Zuhur mengikuti jadwal setempat.', 'Madinah'],
      ['14.00', 'Free Program', 'Jemaah memaksimalkan ibadah masing-masing di Masjid Nabawi.', 'Madinah'],
      ['18.00', 'Ibadah malam', 'Salat Magrib dan Isya mengikuti jadwal setempat.', 'Masjid Nabawi'],
      ['20.00', 'Makan malam dan persiapan pulang', 'Mulai menyiapkan koper dan dokumen perjalanan.', 'Hotel Madinah'],
    ]),
    simpleDay(8, '2026-12-13', 'Ahad', 'Madinah → Jakarta', 'Perjalanan', [
      ['04.30', 'Ibadah pagi dan ziarah wada', 'Salat Subuh mengikuti jadwal setempat, dilanjutkan pamitan ke Masjid Nabawi.', 'Masjid Nabawi'],
      ['06.30', 'Sarapan dan pemeriksaan barang', 'Pastikan koper dan dokumen perjalanan siap.', 'Hotel Madinah'],
      ['09.00', 'Free Program dan persiapan keberangkatan', 'Jemaah dapat beribadah di sekitar Masjid Nabawi sebelum waktu kumpul.', 'Madinah'],
      ['12.00', 'Salat Zuhur dan makan siang', 'Waktu mengikuti jadwal setempat.', 'Madinah'],
      ['12.30', 'Check-out hotel Madinah', 'Dilaksanakan setelah Zuhur; ikuti arahan Tour Leader.', 'Hotel Madinah'],
      ['15.00', 'Menuju Bandara Madinah', 'Waktu perkiraan untuk proses keberangkatan internasional.', 'Madinah'],
      ['16.30', 'Check-in dan proses keberangkatan', 'Bagasi, imigrasi, dan persiapan penerbangan.', 'Bandara Madinah'],
      ['20.50', 'Penerbangan SV 820 menuju Jakarta', 'Saudia Airlines, jadwal sesuai informasi penerbangan.', 'Bandara Madinah'],
    ]),
    simpleDay(9, '2026-12-14', 'Senin', 'Tiba di Jakarta', 'Jakarta', [
      ['10.25', 'Tiba di Bandara Soekarno–Hatta', 'Waktu kedatangan WIB (+1 dari keberangkatan Madinah).', 'Jakarta'],
      ['11.15', 'Proses kedatangan dan pengambilan bagasi', 'Waktu perkiraan, menyesuaikan proses bandara.', 'Bandara Soekarno–Hatta'],
      ['12.00', 'Menuju area penjemputan', 'Jemaah melanjutkan perjalanan masing-masing.', 'Jakarta'],
      ['12.30', 'Rangkaian perjalanan selesai', 'Semoga ibadah umrah diterima Allah SWT.', 'Jakarta'],
    ]),
  ],
};

export const itinerary19DecemberSeed: ItineraryPayload = {
  tripSlug: '19-desember-2026',
  tripName: 'Keluarga Bpk. H. Lukman Malik',
  dateRange: '19–28 Desember 2026',
  departureAt: '2026-12-19T10:00:00+07:00',
  tripEndAt: '2026-12-28T10:25:00+07:00',
  departureLabel: 'Sabtu, 19 Desember 2026',
  theme: 'private',
  timezoneNote: 'Seluruh waktu mengikuti waktu setempat (WIB di Indonesia, AST di Arab Saudi). Program dapat berubah mengikuti kondisi di lapangan.',
  notice: 'Perjalanan privat 10 hari. Perhatikan arahan Tour Leader untuk titik kumpul dan perubahan waktu kegiatan di lapangan.',
  updatedAt: '2026-12-10T00:00:00.000Z',
  highlights: [
    'Saudia Airlines SV 817 · Jakarta → Jeddah',
    'Makkah 19–23 Desember · Madinah 23–27 Desember',
    'Hotel Makkah: Marwah Rotana · Hotel Madinah: The Venue Alharithia',
  ],
  support: {
    tourLeader: { name: '', phone: '' },
    mutawwif: { name: 'Ust. Abdullah', phone: '' },
    hotels: {
      makkah: { name: 'Marwah Rotana', address: '' },
      madinah: { name: 'The Venue Alharithia', address: '' },
    },
  },
  flights: [
    { date: '19 Des 2026', flight: 'SV 817', route: 'Jakarta → Jeddah', time: '10.00 WIB → 15.55 AST' },
    { date: '27–28 Des 2026', flight: 'SV 820', route: 'Madinah → Jakarta', time: '20.50 AST → 10.25 WIB (+1)' },
  ],
  days: [
    simpleDay(1, '2026-12-19', 'Sabtu', 'Jakarta → Jeddah → Makkah · Umrah Pertama', 'Perjalanan', [
      ['05.00', 'Berkumpul di Bandara Soekarno–Hatta', 'Technical meeting dan persiapan keberangkatan lima jam sebelum penerbangan.', 'Jakarta'],
      ['07.00', 'Check-in dan persiapan penerbangan', 'Pemeriksaan dokumen, bagasi, dan arahan keberangkatan.', 'Bandara Soekarno–Hatta'],
      ['10.00', 'Penerbangan SV 817 menuju Jeddah', 'Saudia Airlines, penerbangan langsung menuju Jeddah.', 'Jakarta'],
      ['15.55', 'Tiba di Bandara Jeddah', 'Proses imigrasi dan pengambilan bagasi.', 'Bandara King Abdulaziz'],
      ['18.00', 'Perjalanan menuju Hotel Marwah Rotana', 'Perjalanan dari Jeddah menuju Makkah.', 'Jeddah → Makkah'],
      ['20.00', 'Check-in hotel Makkah dan makan malam', 'Pembagian kamar serta penempatan bagasi.', 'Hotel Marwah Rotana'],
      ['22.00', 'Umrah pertama', 'Tawaf, sa’i, dan tahallul sampai selesai.', 'Masjidil Haram'],
    ]),
    simpleDay(2, '2026-12-20', 'Ahad', 'Makkah · Free Program', 'Makkah', [
      ['04.00', 'Tahajud dan salat Subuh berjamaah', '', 'Masjidil Haram'],
      ['06.00', 'Sarapan', '', 'Hotel Marwah Rotana'],
      ['07.30', 'Free Program', 'Memperbanyak ibadah di Masjidil Haram.', 'Masjidil Haram'],
      ['12.00', 'Salat Zuhur berjamaah', '', 'Masjidil Haram'],
      ['15.00', 'Salat Asar dan Free Program', '', 'Masjidil Haram'],
      ['18.00', 'Salat Magrib dan Isya berjamaah', '', 'Masjidil Haram'],
      ['20.00', 'Makan malam dan istirahat', '', 'Hotel Marwah Rotana'],
    ]),
    simpleDay(3, '2026-12-21', 'Senin', 'City Tour Makkah & Thaif · Umrah Kedua', 'Makkah · Thaif', [
      ['04.00', 'Salat Subuh berjamaah', '', 'Masjidil Haram'],
      ['06.00', 'Sarapan', 'Persiapan city tour.', 'Hotel Marwah Rotana'],
      ['07.30', 'City tour Makkah', 'Jabal Tsur, Arafah, Jabal Rahmah, Muzdalifah, Mina (Jamarat), dan Jabal Nur.', 'Makkah'],
      ['12.00', 'Makan siang, Zuhur, dan city tour Thaif', 'Kereta gantung, pabrik parfum, Masjid Addas, dan Masjid Abdullah bin Abbas. Urutan kunjungan menyesuaikan kondisi lapangan.', 'Thaif'],
      ['16.30', 'Miqat di Qarnul Manazil', 'Mengambil miqat untuk umrah kedua.', 'Qarnul Manazil'],
      ['18.00', 'Salat Magrib dan Isya berjamaah', '', 'Masjidil Haram'],
      ['20.00', 'Umrah kedua', 'Dilanjutkan tawaf, sa’i, dan tahallul.', 'Masjidil Haram'],
      ['22.00', 'Makan malam dan istirahat', '', 'Hotel Marwah Rotana'],
    ]),
    simpleDay(4, '2026-12-22', 'Selasa', 'Makkah · Free Program', 'Makkah', [
      ['04.00', 'Tahajud dan salat Subuh berjamaah', '', 'Masjidil Haram'],
      ['06.00', 'Sarapan', '', 'Hotel Marwah Rotana'],
      ['07.30', 'Free Program', 'Berbelanja atau memperbanyak ibadah di Masjidil Haram.', 'Makkah'],
      ['12.00', 'Salat Zuhur berjamaah', '', 'Masjidil Haram'],
      ['15.00', 'Salat Asar dan Free Program', '', 'Masjidil Haram'],
      ['18.00', 'Salat Magrib dan Isya berjamaah', '', 'Masjidil Haram'],
      ['20.00', 'Makan malam dan persiapan pindah ke Madinah', 'Packing koper untuk perjalanan esok hari.', 'Hotel Marwah Rotana'],
    ]),
    simpleDay(5, '2026-12-23', 'Rabu', 'Makkah → Madinah', 'Perjalanan', [
      ['04.00', 'Salat Subuh dan tawaf wada', '', 'Masjidil Haram'],
      ['06.00', 'Sarapan', '', 'Hotel Marwah Rotana'],
      ['12.30', 'Check-out hotel dan berangkat menuju Madinah', 'Dilaksanakan setelah Zuhur; ikuti arahan Tour Leader.', 'Hotel Marwah Rotana'],
      ['13.00', 'Istirahat, ibadah, dan makan siang', 'Waktu menyesuaikan perjalanan.', 'Perjalanan'],
      ['17.00', 'Tiba di Madinah dan check-in hotel', 'Pembagian kunci kamar dan makan malam.', 'Hotel The Venue Alharithia'],
      ['19.00', 'Ziarah pertama ke Masjid Nabawi', 'Salat Isya berjamaah dan orientasi area Masjid Nabawi.', 'Masjid Nabawi'],
      ['21.00', 'Istirahat', '', 'Hotel The Venue Alharithia'],
    ]),
    simpleDay(6, '2026-12-24', 'Kamis', 'Madinah · Free Program', 'Madinah', [
      ['04.00', 'Tahajud dan salat Subuh berjamaah', '', 'Masjid Nabawi'],
      ['06.00', 'Sarapan', '', 'Hotel The Venue Alharithia'],
      ['07.30', 'Free Program', 'Memperbanyak ibadah di Masjid Nabawi.', 'Masjid Nabawi'],
      ['12.00', 'Salat Zuhur dan makan siang', '', 'Masjid Nabawi'],
      ['15.00', 'Salat Asar dan Free Program', '', 'Masjid Nabawi'],
      ['18.00', 'Salat Magrib, Isya, makan malam, dan istirahat', '', 'Masjid Nabawi'],
    ]),
    simpleDay(7, '2026-12-25', 'Jumat', 'Madinah · City Tour', 'Madinah', [
      ['04.00', 'Tahajud dan salat Subuh berjamaah', '', 'Masjid Nabawi'],
      ['06.00', 'Sarapan', '', 'Hotel The Venue Alharithia'],
      ['07.30', 'City tour dan ziarah Madinah', 'Masjid Quba, Jabal Uhud, Masjid Khandak, Kebun Kurma, dan Masjid Qiblatain.', 'Madinah'],
      ['11.00', 'Kembali ke hotel dan persiapan menuju Masjid Nabawi', '', 'Hotel The Venue Alharithia'],
      ['12.00', 'Salat Jumat dan makan siang', '', 'Masjid Nabawi'],
      ['15.00', 'Salat Asar dan Free Program', '', 'Masjid Nabawi'],
      ['18.00', 'Salat Magrib, Isya, makan malam, dan istirahat', '', 'Masjid Nabawi'],
    ]),
    simpleDay(8, '2026-12-26', 'Sabtu', 'Madinah · Ziarah Dalam & Raudhah', 'Madinah', [
      ['04.00', 'Tahajud dan salat Subuh berjamaah', '', 'Masjid Nabawi'],
      ['06.00', 'Sarapan', '', 'Hotel The Venue Alharithia'],
      ['07.30', 'Ziarah dalam dan Raudhah', 'Ziarah Baqi, makam Rasulullah ﷺ, Abu Bakar RA, Umar RA, dan Raudhah. Tentatif mengikuti izin dan jadwal.', 'Masjid Nabawi'],
      ['12.00', 'Salat Zuhur dan makan siang', '', 'Masjid Nabawi'],
      ['13.00', 'Ziarah sekitar Masjid Nabawi', 'Masjid Abu Bakar, Masjid Ghumamah, dan sekitarnya.', 'Madinah'],
      ['15.00', 'Salat Asar dan Free Program', '', 'Masjid Nabawi'],
      ['18.00', 'Salat Magrib, Isya, makan malam, dan istirahat', '', 'Masjid Nabawi'],
    ]),
    simpleDay(9, '2026-12-27', 'Ahad', 'Madinah → Jakarta', 'Perjalanan', [
      ['04.00', 'Tahajud, salat Subuh, dan ziarah wada', '', 'Masjid Nabawi'],
      ['06.00', 'Sarapan', '', 'Hotel The Venue Alharithia'],
      ['12.00', 'Salat Zuhur dan makan siang', '', 'Masjid Nabawi'],
      ['12.30', 'Check-out hotel dan menuju bandara', 'Dilaksanakan setelah Zuhur; perjalanan menuju Bandara Madinah.', 'Hotel The Venue Alharithia → Bandara Madinah'],
      ['15.00', 'Salat Asar dan persiapan penerbangan', 'Waktu menyesuaikan kondisi perjalanan dan arahan Tour Leader.', 'Bandara Madinah'],
      ['18.00', 'Tiba di Bandara Prince Mohammad bin Abdulaziz', 'Sudah harus tiba di bandara.', 'Bandara Madinah'],
      ['20.50', 'Penerbangan SV 820 menuju Jakarta', 'Saudia Airlines, penerbangan langsung menuju Jakarta.', 'Bandara Madinah'],
    ]),
    simpleDay(10, '2026-12-28', 'Senin', 'Tiba di Jakarta', 'Jakarta', [
      ['10.25', 'Tiba di Bandara Soekarno–Hatta', 'Rangkaian umrah private 10 hari selesai. Semoga ibadah diterima Allah SWT.', 'Jakarta'],
      ['11.15', 'Proses kedatangan dan pengambilan bagasi', 'Waktu perkiraan, menyesuaikan proses bandara.', 'Bandara Soekarno–Hatta'],
      ['12.00', 'Menuju area penjemputan', 'Jemaah melanjutkan perjalanan masing-masing.', 'Jakarta'],
      ['12.30', 'Rangkaian perjalanan selesai', 'Semoga perjalanan membawa keberkahan.', 'Jakarta'],
    ]),
  ],
};

export const itinerarySeeds = {
  '27-september-2026': itinerarySeed,
  '29-september-2026': itinerary29Seed,
  '1-november-2026': itinerary1NovemberSeed,
  '27-november-2026': itinerary27NovemberSeed,
  '6-desember-2026': itinerary6DecemberSeed,
  '19-desember-2026': itinerary19DecemberSeed,
} as const;

export type TripSlug = keyof typeof itinerarySeeds;
export const defaultTripSlug: TripSlug = '27-september-2026';

export function resolveTripSlug(value: string | null | undefined): TripSlug {
  return value && value in itinerarySeeds ? value as TripSlug : defaultTripSlug;
}
