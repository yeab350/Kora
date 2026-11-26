'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';

interface FaqItem {
  q: string;
  a: string;
}

export default function FaqSection() {
  const locale = useLocale();
  const isAm = locale === 'am';
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = isAm
    ? [
        {
          q: 'ቴሌብር፣ CBE ብር እና ሌሎች የኢትዮጵያ የክፍያ አማራጮችን ማካተት ትችላላችሁ?',
          a: 'አዎ፣ በእርግጥ። የቴሌብር Merchant API፣ የCBE ብር፣ የአዋሽ ባንክ ክፍያዎችን እንዲሁም የዓለም አቀፍ እንደ Stripe ያሉትን የማዋሃድ ልምድ አለን። ክፍያ ሲፈጸም ድርጅትዎ ፈጣን ማሳወቂያ የሚደርሰው አውቶማቲክ አሰራር እንዘረጋለን።',
        },
        {
          q: 'ድረ-ገጻችን በኢትዮ ቴሌኮም እና በሳፋሪኮም ሞባይል ኢንተርኔት ምን ያህል ፈጣን ይሆናል?',
          a: 'የምንገነባው እያንዳንዱ ሲስተም ለኢትዮጵያ ኢንተርኔት ሁኔታ የተመቻቸ ነው። የNext.js 16 Edge ካሽ፣ Brotli ፋይል ቅነሳ እና ፈጣን የፊደላት አቀራረብ (Noto Sans Ethiopic) እንጠቀማለን። በአዲስ አበባ 3G/4G ኔትወርክ አማካይ የመከፈቻ ፍጥነቱ ከ0.5 ሰከንድ በታች ነው።',
        },
        {
          q: 'ቢዝነሳችንን በGoogle ካርታ (Google Maps) አዲስ አበባ ላይ ቀዳሚ ደረጃ እንዲይዝ እንዴት ታደርጋላችሁ?',
          a: 'የGoogle Business Profile ማረጋገጫ፣ ጥራት ያላቸው ጂኦታግ ፎቶዎች፣ ሀካባዊ የአዲስ አበባ መረጃዎች (ቦሌ፣ ካዛንቺስ፣ ፒያሳ፣ ሳርቤት ወዘተ) እና አስተማማኝ የደንበኞች ሪቪው ማሰባሰቢያ ስልቶችን በመጠቀም ድርጅትዎ በካርታ ፍለጋ ላይ ቀዳሚ እንዲሆን እናደርጋለን።',
        },
        {
          q: 'ድረ-ገጻችን እና መተግበሪያዎቻችን ሙሉ በሙሉ በእንግሊዝኛ እና በአማርኛ መሆን ይችላሉ?',
          a: 'አዎ። ባለሁለት ቋንቋ ሙሉ አገልግሎት የኮራ ዲጂታል ዋነኛ መለያ ነው። Next-Intl ቴክኖሎጂን በመጠቀም የአማርኛ ፊደላት ተስማሚ የቁመት እና የቦታ ስፋት ይዘው ከእንግሊዝኛው እኩል ጥራት ባለው መልኩ እንዲታዩ ይደረጋሉ።',
        },
        {
          q: 'የፕሮጀክቶች የክፍያ አከፋፈል ሁኔታ እንዴት ነው?',
          a: 'ግልጽ እና አስተማማኝ አጋርነት እናምናለን። አብዛኛውን ጊዜ ክፍያው በ3 ደረጃዎች ይከፈላል፦ 30% ፕሮጀክቱ ሲጀመር እና የቴክኒክ እቅዱ ሲጸድቅ፣ 40% የዲዛይን ፕሮቶታይፕ እና የመጀመሪያው የምህንድስና ስራ ሲጠናቀቅ፣ ቀሪው 30% ደግሞ የመጨረሻው ፍተሻ አልቆ ድረ-ገጹ ሰርቨር ላይ ተጭኖ ሲመረቅ።',
        },
        {
          q: 'በፕሮጀክቴ ላይ የሚሰሩት እነማን ናቸው? ስራውን ለሌላ ሶስተኛ ወገን ታስተላልፋላችሁ?',
          a: 'ፈጽሞ አናስተላልፍም። ኮራ ዲጂታል በአዲስ አበባ በሚገኙ 8 ባለሙያ የሶፍትዌር እና የኮምፒውተር ሳይንስ መሀንዲሶች የተመሰረተ ነው። ከእኛ ጋር ሲሰሩ ስራዎ በቀጥታ በራሳችን መሀንዲሶች የሚሰራ ሲሆን በቴሌግራም፣ በስልክ ወይም በአካል በመገናኘት ቀጥታ ግንኙነት ይኖረናል።',
        },
      ]
    : [
        {
          q: 'Can you integrate Telebirr, CBE Birr, and local Ethiopian payment systems?',
          a: 'Yes, absolutely. We have native experience integrating Telebirr Merchant API, CBE Birr, Awash Bank payment gateways, and international processors like Stripe. We set up automated webhooks so your business receives instant payment notifications and ledger reconciliation.',
        },
        {
          q: 'How fast will our website load on Ethio Telecom and Safaricom mobile data?',
          a: 'Every platform we engineer is tailored specifically for the realities of Ethiopian connectivity. We utilize Next.js 16 Edge caching, Brotli compression level 11, adaptive image downsampling, and subset font preloading (Noto Sans Ethiopic). Average first contentful paint across Addis Ababa 3G/4G networks is under 0.5 seconds.',
        },
        {
          q: 'How do you get our business verified and ranked #1 on Google Maps in Addis Ababa?',
          a: 'We perform end-to-end Google Business Profile optimization: postcard or video verification, high-resolution geotagged photography, local Ethiopian schema metadata (Bole, Kazanchis, Piassa, Sarbet, etc.), category tuning, and structured review generation campaigns that build lasting local search authority.',
        },
        {
          q: 'Can our website and web apps have complete English and Amharic (አማርኛ) parity?',
          a: 'Yes. Bilingual parity is a foundational core feature of Kora Digital. We implement Next-Intl with automatic cookie and route detection, ensuring your Amharic typography renders with proper line-height and Ethiopic glyph spacing alongside crisp English copy.',
        },
        {
          q: 'What is the payment milestone structure for your projects?',
          a: 'We believe in transparent, risk-free partnerships. Typically, our agreements are divided into three clear milestones: 30% project kickoff and architecture spec, 40% upon interactive prototype and core engineering demo, and the remaining 30% upon final acceptance, Google Maps integration, and live domain deployment.',
        },
        {
          q: 'Who works on my project? Are you outsourcing to freelancers?',
          a: 'Never. Kora Digital is founded and operated by 8 dedicated software engineers and computer scientists based in Addis Ababa. When you partner with us, your platform is architected, designed, and coded directly by our in-house engineering pod with direct communication via Telegram, phone, or in-person meetings.',
        },
      ];

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="faq-grid">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="faq-button"
              aria-expanded={isOpen}
            >
              <span>{faq.q}</span>
              <span
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  color: isOpen ? 'var(--brand-primary)' : 'var(--text-muted)',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                  transition: 'transform 0.25s ease',
                  flexShrink: 0,
                }}
              >
                +
              </span>
            </button>
            {isOpen && (
              <div className="faq-answer">
                <p style={{ margin: 0 }}>{faq.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
