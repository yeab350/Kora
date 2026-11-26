'use client';

import { useLocale } from 'next-intl';
import ScrollReveal from '@/components/ScrollReveal';

interface CaseStudy {
  client: string;
  industry: string;
  location: string;
  quote: string;
  author: string;
  role: string;
  metric: string;
  metricLabel: string;
  rating: number;
  tags: string[];
}

export default function CaseStudiesSection() {
  const locale = useLocale();
  const isAm = locale === 'am';

  const studies: CaseStudy[] = isAm
    ? [
        {
          client: 'ቤል ቪዥን የጥፍር እና የውበት ሳሎን',
          industry: 'የውበት ሳሎን እና ክብካቤ',
          location: 'ቦሌ፣ አዲስ አበባ',
          quote:
            'ኮራ ዲጂታል ከመሥራቱ በፊት ደንበኞቻችን በስልክ ደውለው ቀጠሮ ለመያዝ እና የጥፍር ዲዛይን ፎቶዎችን ለማየት ይቸገሩ ነበር። አዲሱ ድረ-ገጻችን እና የቀጥታ የቀጠሮ ማስያዣ ሲስተም በሳምንቱ መጨረሻ የሚኖረንን የቀጠሮ መያዝ በ280% አሳድጎታል። ደንበኞች በራሳቸው ሰዓት እና ባለሙያ መርጠው በሰከንዶች ውስጥ ያስይዛሉ!',
          author: 'ሳራ ተክሌ',
          role: 'የሳሎኑ ባለቤት እና ዋና ስራ አስኪያጅ',
          metric: '+280%',
          metricLabel: 'የኦንላይን ቀጠሮዎች እድገት',
          rating: 5,
          tags: ['የቀጠሮ ሲስተም', 'Next.js 16', 'ሀካባዊ SEO'],
        },
        {
          client: 'ሀረር እና ሲዳማ ስፔሻሊቲ ቡና',
          industry: 'የቡና ኢ-ኮሜርስ እና ሞባይል አፕ',
          location: 'ካዛንቺስ፣ አዲስ አበባ',
          quote:
            'የተቆላ ቡናችንን ለሀገር ውስጥ እና ለውጭ ደንበኞች የምንሸጥበት ዘመናዊ ድረ-ገጽ እና የሞባይል አፕ አስፈልጎን ነበር። 8ቱ የኮራ ዲጂታል መሀንዲሶች የቴሌብር እና CBE ብር ፈጣን ክፍያን ያካተተ እጅግ ፈጣን ድረ-ገጽ እና የAndroid/iOS አፕሊኬሽን ገንብተውልናል። የሞባይል ሽያጫችን በ4 እጥፍ አድጓል!',
          author: 'ቴዎድሮስ በቀለ',
          role: 'የኦፕሬሽንስ እና የሽያጭ ዳይሬክተር',
          metric: '4.2x',
          metricLabel: 'የኦንላይን እና ሞባይል ሽያጭ እድገት',
          rating: 5,
          tags: ['ኢ-ኮሜርስ ድረ-ገጽ', 'የሞባይል አፕ', 'ቴሌብር ክፍያ'],
        },
        {
          client: 'ቤትኤል የጥርስ እና የጤና ክብካቤ ክሊኒክ',
          industry: 'የጤና ክብካቤ',
          location: 'ሳርቤት እና ቦሌ፣ አዲስ አበባ',
          quote:
            'ክሊኒካችን አቅጣጫ ለመጠየቅ በሚደውሉ ታካሚዎች ይጨናነቅ ነበር። ኮራ ዲጂታል በሁለቱም ቅርንጫፎቻችን የGoogle ቢዝነስ ገፃችንን በማስተካከል እና የኦንላይን ቀጠሮ መያዣ ድረ-ገጽ በመገንባት አዳዲስ ታካሚዎችን ከእጥፍ በላይ አሳድጎልናል።',
          author: 'ዶ/ር ዮናስ ተስፋዬ',
          role: 'ክሊኒካል ዳይሬክተር',
          metric: '2.4x',
          metricLabel: 'የታካሚዎች የስልክ ጥሪ እድገት',
          rating: 5,
          tags: ['ሀካባዊ SEO', 'PWA ፖርታል', 'የGoogle ካርታ'],
        },
      ]
    : [
        {
          client: 'Belle Vision Nail & Beauty Lounge',
          industry: 'Beauty & Salon Care',
          location: 'Bole, Addis Ababa',
          quote:
            'Before Kora Digital, our nail shop handled bookings via phone calls, causing missed appointments and double-bookings. Kora Digital engineered our custom salon website with an instant appointment scheduling system. Clients can browse nail art galleries, choose their favorite nail artist, and book time slots in seconds. Online bookings grew by 280%!',
          author: 'Sara Tekle',
          role: 'Founder & Head Stylist',
          metric: '+280%',
          metricLabel: 'Growth in Online Bookings',
          rating: 5,
          tags: ['Online Booking', 'Next.js 16', 'Local SEO'],
        },
        {
          client: 'Harar & Sidama Specialty Coffee',
          industry: 'Coffee E-Commerce & Mobile App',
          location: 'Kazanchis, Addis Ababa',
          quote:
            'We needed a high-performance online store and mobile shopping application to sell our specialty roasted beans locally and internationally. Kora Digital delivered a blazing-fast Next.js platform and iOS/Android app with seamless Telebirr and CBE Birr checkout. Our mobile order volume grew 4.2x in the first two months!',
          author: 'Tewodros Bekele',
          role: 'Director of Operations',
          metric: '4.2x',
          metricLabel: 'E-Commerce & Mobile Sales Growth',
          rating: 5,
          tags: ['E-Commerce Platform', 'Mobile App', 'Telebirr Gateway'],
        },
        {
          client: 'Bethel Specialist Dental & Care',
          industry: 'Healthcare & Clinical Care',
          location: 'Sarbet & Bole, Addis Ababa',
          quote:
            'Our clinics used to get dozens of lost patients calling for directions. Kora Digital restructured our Google Business Profiles across both branches and built an online appointment portal. New patient consultations more than doubled in our first quarter.',
          author: 'Dr. Yonas Tesfaye',
          role: 'Clinical Director',
          metric: '2.4x',
          metricLabel: 'Increase in Inbound Patient Calls',
          rating: 5,
          tags: ['Local SEO', 'PWA Portal', 'Multi-Location Maps'],
        },
      ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
        gap: '2rem',
        alignItems: 'stretch',
      }}
    >
      {studies.map((item) => (
        <ScrollReveal key={item.client}>
          <div className="testimonial-card">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: 'var(--brand-primary)',
                    background: 'rgba(37, 99, 235, 0.08)',
                    padding: '0.25rem 0.65rem',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid rgba(37, 99, 235, 0.2)',
                  }}
                >
                  📍 {item.location}
                </span>
                <div className="star-rating" style={{ margin: 0 }}>
                  {'★'.repeat(item.rating)}
                </div>
              </div>

              {/* Big Metric Callout */}
              <div
                style={{
                  padding: '1rem 1.25rem',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-color)',
                  marginBottom: '1.25rem',
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '0.75rem',
                }}
              >
                <span style={{ fontSize: '2rem', fontWeight: 900, color: '#10b981', lineHeight: 1 }}>
                  {item.metric}
                </span>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                  {item.metricLabel}
                </span>
              </div>

              <p
                style={{
                  fontSize: '0.94rem',
                  lineHeight: '1.75',
                  color: 'var(--text-primary)',
                  fontStyle: 'italic',
                  marginBottom: '1.5rem',
                }}
              >
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
                {item.author}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                {item.role} · <strong>{item.client}</strong>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      color: 'var(--text-muted)',
                      background: 'rgba(255,255,255,0.06)',
                      padding: '0.15rem 0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
