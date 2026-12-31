import { useState } from 'react'
import { useCloud } from './lib/cloud'
import { t, useLang, setLang, useQLang, setQLang } from './lib/i18n'
import { ACCENTS, APP_FONTS, QSIZES, STYLES, WARM, applyLook, useTheme, useWarm } from './theme'
import { Icon, PageHead } from './components/ui'

/** Settings: appearance (same choices as the typing website), language and account. */
export function SettingsPage() {
  const lang = useLang()
  const L = (hi: string, en: string) => lang === 'en' ? en : hi
  const me = useCloud().me
  const [theme, setTheme] = useTheme()
  const [warm, setWarm] = useWarm()
  const ql = useQLang()
  const [look, setLook] = useState(() => applyLook())
  const pick = (l: Parameters<typeof applyLook>[0]) => setLook(applyLook(l))
  return (
    <div className="page setup">
      <PageHead title={t('nav.settings')} icon="settings" tone="violet" sub={L('रूप-रंग, भाषा और खाता।', 'Appearance, language and account.')} />
      <div className="panel"><h2 className="h-sub"><Icon name="magic" size={16} />{L('रूप-रंग (थीम)', 'Appearance')}</h2>
        <div className="field"><span className="field-label"><Icon name="sun" size={14} />{L('मोड', 'Mode')}</span>
          <div className="choices">
            <button className={`choice ${theme === 'light' ? 'on' : ''}`} onClick={() => setTheme('light')}><span className="badge-ic tone-orange"><Icon name="sun" size={16} /></span><b>{t('day')}</b><span className="muted">{L('उजला — दिन और कक्षा के लिए', 'Bright, for daytime and classrooms')}</span></button>
            <button className={`choice ${theme === 'dark' ? 'on' : ''}`} onClick={() => setTheme('dark')}><span className="badge-ic tone-violet"><Icon name="moon" size={16} /></span><b>{t('night')}</b><span className="muted">{L('गहरा — रात में आँखों को आराम', 'Dark, easy on the eyes at night')}</span></button>
          </div></div>
        <div className="field"><span className="field-label"><Icon name="eye" size={14} />{t('eye')}</span>
          <div className="pill-row">{WARM.map(([k, hi, en]) => <button key={k} className={`pill ${warm === k ? 'on' : ''}`} onClick={() => setWarm(k)} aria-pressed={warm === k}><span className={`warm-dot w-${k}`} />{L(hi, en)}</button>)}</div>
          <p className="muted small" style={{ margin: '6px 0 0' }}>{(() => { const w = WARM.find(x => x[0] === warm)!; return L(w[3], w[4]) })()} · {L('स्क्रीन पर हल्का पीला रंग — मोबाइल के नाइट लाइट जैसा, लंबी पढ़ाई में आँखें कम थकती हैं।', 'A soft warm tint over the screen, like a phone\'s night light — less eye strain in long study sessions.')}</p></div>
        <div className="field"><span className="field-label"><Icon name="rules" size={14} />{L('स्टाइल', 'Style')}</span>
          <div className="choices">{STYLES.map(([k, hi, en, dhi, den]) => <button key={k} className={`choice ${look.style === k ? 'on' : ''}`} onClick={() => pick({ style: k })}>
            <span className={`style-preview sp-${k}`}><i /><i /></span><b>{L(hi, en)}</b><span className="muted">{L(dhi, den)}</span></button>)}</div></div>
        <div className="field"><span className="field-label"><Icon name="highlight" size={14} />{L('रंग', 'Colour')}</span>
          <div className="swatches">{ACCENTS.map(([k, n, a, b]) => <button key={k} className={`swatch ${look.accent === k ? 'on' : ''}`} onClick={() => pick({ accent: k })} title={n}>
            <span style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>{look.accent === k && <Icon name="check" size={14} />}</span>{n}</button>)}</div></div>
        <div className="field"><span className="field-label"><Icon name="font" size={14} />{L('ऐप फ़ॉन्ट', 'App font')}</span>
          <div className="pill-row">{APP_FONTS.map(([k, n, f]) => <button key={k} className={`pill ${look.font === k ? 'on' : ''}`} style={{ fontFamily: f }} onClick={() => pick({ font: k })}>{n} · अ</button>)}</div></div>
        <div className="field"><span className="field-label"><Icon name="font" size={14} />{L('प्रश्न का आकार', 'Question text size')}</span>
          <div className="pill-row">{QSIZES.map(([k, hi, en]) => <button key={k} className={`pill ${look.qsize === k ? 'on' : ''}`} onClick={() => pick({ qsize: k })}>{L(hi, en)}</button>)}</div>
          <div className={`font-sample qsize-sample qs-${look.qsize}`}>{L('छत्तीसगढ़ राज्य का गठन किस वर्ष हुआ?', 'In which year was Chhattisgarh state formed?')} (A) 1998 (B) 2000 (C) 2001 (D) 2003</div></div>
        <p className="muted small">{L('यह इसी डिवाइस पर सेव होता है — हर छात्र अपना रूप चुन सकता है। ऑनलाइन परीक्षा (CBT) स्क्रीन असली परीक्षा जैसी ही रहती है।', 'Saved on this device — each student can choose their own look. The online exam (CBT) screen stays like the real exam.')}</p>
      </div>
      <div className="panel"><h2 className="h-sub"><Icon name="lang" size={16} />{L('भाषा', 'Language')}</h2>
        <div className="field"><span className="field-label">{L('प्रश्नों की भाषा', 'Question language')}</span>
          <div className="choices">
            <button className={`choice ${ql === 'hi' ? 'on' : ''}`} onClick={() => setQLang('hi')}><span className="badge-ic tone-orange"><b>अ</b></span><b>हिंदी</b><span className="muted">{L('प्रश्न और विकल्प हिंदी में', 'Questions and options in Hindi')}</span></button>
            <button className={`choice ${ql === 'en' ? 'on' : ''}`} onClick={() => setQLang('en')}><span className="badge-ic tone-blue"><b>A</b></span><b>English</b><span className="muted">{L('प्रश्न और विकल्प अंग्रेज़ी में', 'Questions and options in English')}</span></button>
          </div></div>
        <div className="field"><span className="field-label">{L('मेनू और बटन की भाषा', 'Menu and button language')}</span>
          <div className="choices">
            <button className={`choice ${lang === 'hi' ? 'on' : ''}`} onClick={() => setLang('hi')}><span className="badge-ic tone-orange"><b>अ</b></span><b>हिंदी</b><span className="muted">बटन और मेनू हिंदी में</span></button>
            <button className={`choice ${lang === 'en' ? 'on' : ''}`} onClick={() => setLang('en')}><span className="badge-ic tone-blue"><b>A</b></span><b>English</b><span className="muted">Buttons and menus in English</span></button>
          </div></div>
        <p className="muted small">{L('दोनों अलग-अलग हैं — टेस्ट में भाषा बदलने से सिर्फ़ प्रश्न बदलते हैं, पूरी वेबसाइट नहीं। सामान्य हिंदी हिंदी में और सामान्य अंग्रेज़ी अंग्रेज़ी में ही रहते हैं, जैसे असली परीक्षा में। नोट्स अभी हिंदी में हैं।', 'These are separate — switching language inside a test changes only the questions, not the whole website. General Hindi stays in Hindi and General English in English, as in the real exam. Notes are in Hindi for now.')}</p>
      </div>
      {me && <div className="panel"><h2 className="h-sub"><Icon name="user" size={16} />{L('मेरा खाता', 'My account')}</h2>
        <div className="kv"><span>{L('नाम', 'Name')}</span><b>{me.full_name}</b></div>
        <div className="kv"><span>{L('यूज़रनेम', 'Username')}</span><b>{me.username || '—'}</b></div>
        {me.batch && <div className="kv"><span>{L('बैच', 'Batch')}</span><b>{me.batch}</b></div>}
        <p className="muted small">{L('पासवर्ड बदलना हो तो Karan से कहें। यही लॉगिन संस्थान की टाइपिंग वेबसाइट पर भी चलता है।', 'To change your password, ask Karan. The same login also works on the institute’s typing website.')}</p>
      </div>}
    </div>
  )
}
