import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, Check, Video, ClipboardCheck, PenLine, Mail, ShieldCheck, Globe, GraduationCap,
  Languages, BookOpenText, Briefcase, CodeXml, Smile, Sparkles, Play, Plus, MessageCircle,
} from "lucide-react";
import { useLanguage } from "../i18n/useLanguage";
import { useTheme } from "../theme/useTheme";
import LanguageToggle from "../i18n/LanguageToggle";
import ThemeToggle from "../theme/ThemeToggle";
import { paletteFor } from "../theme/palettes";
import { APP_CSS } from "../styles/appCss";
import { money, num, gb, plural, catalogName } from "../i18n/format";
import * as api from "../api/client";
import { trackTutorCta } from "../utils/analytics";
import { CONTACT } from "../config/contact";

/* =========================================================================
   LANDING — the public homepage at the platform root.

   Governed by ExperienceArchitecture ADR-EA-002, which is prescriptive about
   *structure* and silent on visual design:

     · exactly ONE call to action — Create your academy (the tutor signup).
       It appears in several places (header, hero, each plan, closing
       banner), but it is always the same action. Never a second,
       discovery-oriented one.
     · never a Workspace directory, search or "browse academies": providing
       discovery would put the platform in competition with its own paying
       customers for their students' attention (Business Model Note).
     · never a Platform Administrator entry point.

   So there is no "I'm learning" button. Learners arrive through a
   Workspace's own link (ADR-WE-001); the footer tells a lost learner so.
   The header's Log in is navigation for existing accounts, and the floating
   WhatsApp button is a way to ask a question — neither is a second CTA.

   Copy speaks to anyone who teaches: school tutors, language and Quran
   teachers, trainers, coaches. Plans and prices come from the live public
   catalog (same source as Billing), never from this file.
   ========================================================================= */

export default function LandingScreen({ onBecomeTutor, onSignIn }) {
  const { t, lang, dir } = useLanguage();
  const { mode } = useTheme();

  const cta = (where) => () => { trackTutorCta(where); onBecomeTutor(); };

  return (
    <div className="lw-root lw-root--owner lw-home" style={paletteFor("owner", mode)} lang={lang} dir={dir}>
      <style>{APP_CSS}</style>
      <Header onCta={cta("header")} onSignIn={onSignIn} />
      <main>
        <Hero onCta={cta("hero")} />
        <TeachAnything />
        <Features />
        <HowItWorks />
        <Parents />
        <Pricing onCta={cta("plans")} />
        <Faq />
        <section className="lw-home__wrap lw-home__closing">
          <div className="lw-home__closingcard">
            <h2 className="lw-home__h2">{t("landing.closing.title")}</h2>
            <p className="lw-home__lead">{t("landing.closing.lead")}</p>
            <button type="button" className="lw-btn lw-btn--accent lw-home__cta" onClick={cta("closing")}>
              {t("landing.ctaFree")} <ArrowRight size={18} className="lw-flip" aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>
      <Footer />
      {CONTACT.whatsappUrl && (
        <a className="lw-home__whatsapp" href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer"
           aria-label={t("landing.whatsappFloatLabel")}>
          <MessageCircle size={22} aria-hidden="true" />
          <span className="lw-home__whatsapptext">{t("landing.whatsappFloat")}</span>
        </a>
      )}
    </div>
  );
}

function Header({ onCta, onSignIn }) {
  const { t } = useLanguage();
  return (
    <header className="lw-home__header">
      <div className="lw-home__wrap lw-home__bar">
        <a className="lw-home__brand" href="/" aria-label={t("entry.homeLink")}>
          <img src="/icon-512.png" alt="" width="34" height="34" />
          <span>{t("entry.brandName")}</span>
        </a>
        <nav className="lw-home__nav" aria-label={t("landing.nav.label")}>
          <a href="#features">{t("landing.nav.features")}</a>
          <a href="#how">{t("landing.nav.how")}</a>
          <a href="#parents">{t("landing.nav.parents")}</a>
          <a href="#pricing">{t("landing.nav.pricing")}</a>
          <a href="#faq">{t("landing.nav.faq")}</a>
        </nav>
        <div className="lw-home__controls">
          <LanguageToggle />
          <ThemeToggle />
          <button type="button" className="lw-btn lw-btn--ghost lw-btn--sm" onClick={onSignIn}>{t("landing.logIn")}</button>
          <button type="button" className="lw-btn lw-btn--accent lw-btn--sm lw-home__pill" onClick={onCta}>{t("landing.cta")}</button>
        </div>
      </div>
    </header>
  );
}

function Hero({ onCta }) {
  const { t } = useLanguage();
  return (
    <section className="lw-home__wrap lw-home__hero">
      <div className="lw-home__herotext">
        <div className="lw-home__badge">{t("landing.eyebrow")}</div>
        <h1 className="lw-home__title">
          {t("landing.titleLine1")} <span className="lw-home__accent">{t("landing.titleAccent")}</span>
        </h1>
        <p className="lw-home__lead lw-home__lead--hero">{t("landing.heroLead")}</p>
        <button type="button" className="lw-btn lw-btn--accent lw-home__cta" onClick={onCta}>
          {t("landing.ctaFree")} <ArrowRight size={18} className="lw-flip" aria-hidden="true" />
        </button>
        <ul className="lw-home__ticks">
          <li><Check size={16} aria-hidden="true" /> {t("landing.pointFree")}</li>
          <li><Check size={16} aria-hidden="true" /> {t("landing.pointCredits")}</li>
          <li><Check size={16} aria-hidden="true" /> {t("landing.pointCommission")}</li>
        </ul>
      </div>
      <ProductPreview />
    </section>
  );
}

/* A suggestion of the product, not a screenshot of it. Decorative and
   aria-hidden: it illustrates the pitch without claiming to be real data. */
function ProductPreview() {
  const { t } = useLanguage();
  return (
    <div className="lw-home__preview" aria-hidden="true">
      <div className="lw-home__app">
        <div className="lw-home__appbar">
          <span className="lw-home__appmark">{t("landing.preview.initials")}</span>
          <strong>{t("landing.preview.academy")}</strong>
          <span className="lw-home__appmeta">{t("landing.preview.course")}</span>
        </div>
        <div className="lw-home__appbody">
          <div className="lw-home__appunit">{t("landing.preview.unit")}</div>
          <div className="lw-home__applesson">{t("landing.preview.lesson")}</div>
          <div className="lw-home__apptabs">
            <span className="is-active">{t("landing.preview.tabVideo")}</span>
            <span>{t("landing.preview.tabTerms")}</span>
            <span>{t("landing.preview.tabQuiz")}</span>
            <span>{t("landing.preview.tabHomework")}</span>
          </div>
          <div className="lw-home__appvideo"><span><Play size={20} /></span></div>
          <div className="lw-home__appprogress">
            <div><span>{t("landing.preview.progress")}</span><span>{t("landing.preview.progressValue")}</span></div>
            <i><b /></i>
          </div>
        </div>
      </div>
      <div className="lw-home__float lw-home__float--top">
        <span className="lw-home__floaticon is-gold"><Sparkles size={16} /></span>
        <span><strong>{t("landing.preview.quizTitle")}</strong><br />{t("landing.preview.quizSub")}</span>
      </div>
      <div className="lw-home__float lw-home__float--bottom">
        <span className="lw-home__floaticon"><Mail size={16} /></span>
        <span><strong>{t("landing.preview.reportTitle")}</strong><br />{t("landing.preview.reportSub")}</span>
      </div>
    </div>
  );
}

const SUBJECTS = [
  { key: "school", Icon: GraduationCap },
  { key: "languages", Icon: Languages },
  { key: "quran", Icon: BookOpenText },
  { key: "university", Icon: Briefcase },
  { key: "skills", Icon: CodeXml },
  { key: "kids", Icon: Smile },
];

function TeachAnything() {
  const { t } = useLanguage();
  return (
    <section className="lw-home__band" aria-labelledby="lw-home-teach">
      <div className="lw-home__wrap lw-home__section">
        <SectionHead id="lw-home-teach" eyebrow={t("landing.teach.eyebrow")} title={t("landing.teach.title")} lead={t("landing.teach.lead")} center />
        <div className="lw-home__grid lw-home__grid--subjects">
          {SUBJECTS.map(({ key, Icon }) => (
            <div className="lw-home__subject" key={key}>
              <span className="lw-home__icon"><Icon size={20} aria-hidden="true" /></span>
              <div>
                <h3>{t(`landing.teach.${key}Title`)}</h3>
                <p>{t(`landing.teach.${key}Body`)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  { key: "recordings", Icon: Video },
  { key: "quizzes", Icon: ClipboardCheck },
  { key: "marking", Icon: PenLine },
  { key: "reports", Icon: Mail },
  { key: "branded", Icon: ShieldCheck },
  { key: "bilingual", Icon: Globe },
];

function Features() {
  const { t } = useLanguage();
  return (
    <section id="features" className="lw-home__wrap lw-home__section">
      <SectionHead eyebrow={t("landing.features.eyebrow")} title={t("landing.features.title")} lead={t("landing.features.lead")} />
      <div className="lw-home__grid">
        {FEATURES.map(({ key, Icon }) => (
          <div className="lw-home__feature" key={key}>
            <span className="lw-home__icon lw-home__icon--lg"><Icon size={22} aria-hidden="true" /></span>
            <h3>{t(`landing.features.${key}Title`)}</h3>
            <p>{t(`landing.features.${key}Body`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const { t } = useLanguage();
  return (
    <section id="how" className="lw-home__wrap lw-home__section">
      <h2 className="lw-home__h2 lw-home__center">{t("landing.how.title")}</h2>
      <ol className="lw-home__grid lw-home__steps">
        {[1, 2, 3].map((n) => (
          <li className="lw-home__step" key={n}>
            <span className="lw-home__stepnum">{num(n)}</span>
            <h3>{t(`landing.how.step${n}Title`)}</h3>
            <p>{t(`landing.how.step${n}Body`)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Parents() {
  const { t } = useLanguage();
  return (
    <section id="parents" className="lw-home__parents">
      <div className="lw-home__wrap lw-home__split">
        <div>
          <div className="lw-home__eyebrow lw-home__eyebrow--gold">{t("landing.parents.eyebrow")}</div>
          <h2 className="lw-home__h2">{t("landing.parents.title")}</h2>
          <p className="lw-home__lead">{t("landing.parents.lead")}</p>
          <ul className="lw-home__checks">
            {["scores", "lessons", "note", "whatsapp"].map((k) => (
              <li key={k}><Check size={18} aria-hidden="true" /> {t(`landing.parents.${k}`)}</li>
            ))}
          </ul>
        </div>
        <div className="lw-home__report" aria-hidden="true">
          <div className="lw-home__reportfrom">{t("landing.parents.sampleFrom")}</div>
          <div className="lw-home__reporttitle">{t("landing.parents.sampleTitle")}</div>
          <div className="lw-home__reportstats">
            <div><strong>{t("landing.parents.sampleQuizValue")}</strong><span>{t("landing.parents.sampleQuiz")}</span></div>
            <div><strong>{t("landing.parents.sampleLessonsValue")}</strong><span>{t("landing.parents.sampleLessons")}</span></div>
            <div><strong>{t("landing.parents.sampleHomeworkValue")}</strong><span>{t("landing.parents.sampleHomework")}</span></div>
          </div>
          <p className="lw-home__reportnote">{t("landing.parents.sampleNote")}</p>
        </div>
      </div>
    </section>
  );
}

// Per-plan copy, keyed by the catalog's stable plan codes. A plan the catalog
// adds later still renders (name, price and its limits come from the data);
// it just has no blurb until copy is written for it here.
const PLAN_COPY = {
  "solo-free": "free",
  "solo-essential": "essential",
  "solo-professional": "professional",
  "solo-ai-plus": "aiPlus",
};
const RECOMMENDED_PLAN = "solo-professional";

function Pricing({ onCta }) {
  const { t } = useLanguage();
  const [plans, setPlans] = useState(null);
  const [annual, setAnnual] = useState(false);

  // The public Solo catalog — no auth required, same source Billing reads.
  // Add-ons are an in-app upsell once someone is a tutor, not shown here.
  useEffect(() => {
    let cancelled = false;
    api.getCommercialPlans().then((p) => { if (!cancelled) setPlans(p); }).catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const sorted = useMemo(() => [...(plans ?? [])].sort((a, b) => a.monthlyPrice - b.monthlyPrice), [plans]);
  // "N months free" when paying yearly, read off the data rather than promised in copy.
  const monthsFree = useMemo(() => {
    const paid = sorted.find((p) => p.monthlyPrice > 0 && p.annualPrice > 0);
    return paid ? Math.round(12 - paid.annualPrice / paid.monthlyPrice) : 0;
  }, [sorted]);

  if (sorted.length === 0) return null;

  return (
    <section id="pricing" className="lw-home__wrap lw-home__section">
      <SectionHead title={t("landing.pricing.title")} lead={t("landing.pricing.lead")} center />
      <div className="lw-home__cycle" role="group" aria-label={t("landing.pricing.cycleLabel")}>
        <button type="button" aria-pressed={!annual} className={!annual ? "is-active" : ""} onClick={() => setAnnual(false)}>
          {t("landing.pricing.monthly")}
        </button>
        <button type="button" aria-pressed={annual} className={annual ? "is-active" : ""} onClick={() => setAnnual(true)}>
          {t("landing.pricing.yearly")}{monthsFree > 0 && <> · {plural(t, "landing.pricing.monthsFree", monthsFree)}</>}
        </button>
      </div>
      <div className="lw-home__grid lw-home__grid--plans">
        {sorted.map((plan) => {
          const copy = PLAN_COPY[plan.code];
          const recommended = plan.code === RECOMMENDED_PLAN;
          const price = annual ? plan.annualPrice : plan.monthlyPrice;
          return (
            <div className={`lw-home__plan${recommended ? " is-recommended" : ""}`} key={plan.code}>
              {recommended && <span className="lw-home__planbadge">{t("landing.pricing.recommended")}</span>}
              <h3>{catalogName(t, plan)}</h3>
              <div className="lw-home__price">
                <strong>{money(price, plan.currency)}</strong>
                {price > 0 && <span>{t(annual ? "landing.pricing.perYear" : "landing.pricing.perMonth")}</span>}
              </div>
              {copy && <p className="lw-home__planblurb">{t(`landing.pricing.${copy}Blurb`)}</p>}
              <ul className="lw-home__planlist">
                <li>{t("landing.pricing.students", { count: num(plan.learnerCapacityBase) })}</li>
                <li>{t("landing.pricing.video", { size: gb(plan.videoStorageGbBase) })}</li>
                <li>{plan.aiCreditsIncluded > 0
                  ? t("landing.pricing.aiMonthly", { count: num(plan.aiCreditsIncluded) })
                  : t("landing.pricing.aiTrial")}</li>
                {copy && <li>{t(`landing.pricing.${copy}Extra`)}</li>}
              </ul>
              <button type="button" className={`lw-btn ${recommended ? "lw-btn--accent" : "lw-home__outline"}`} onClick={onCta}>
                {t("landing.cta")}
              </button>
            </div>
          );
        })}
      </div>
      <p className="lw-home__note">{t("landing.pricing.note")}</p>
    </section>
  );
}

const FAQS = ["commission", "pay", "privacy", "groups", "credits", "cancel", "limit", "ownership", "arabic"];

function Faq() {
  const { t } = useLanguage();
  return (
    <section id="faq" className="lw-home__wrap lw-home__section lw-home__faq">
      <h2 className="lw-home__h2 lw-home__center">{t("landing.faq.title")}</h2>
      <div className="lw-home__faqlist">
        {FAQS.map((k) => (
          <details key={k}>
            <summary>{t(`landing.faq.${k}Q`)} <Plus size={20} aria-hidden="true" /></summary>
            <p>{t(`landing.faq.${k}A`)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useLanguage();
  const year = String(new Date().getFullYear());
  return (
    <footer className="lw-home__footer">
      <div className="lw-home__wrap lw-home__footcols">
        <div>
          <div className="lw-home__footbrand">
            <img src="/icon-512.png" alt="" width="30" height="30" />
            <span>{t("entry.brandName")}</span>
          </div>
          <p>{t("landing.footer.tagline")}</p>
        </div>
        <div>
          <h2>{t("landing.footer.contactTitle")}</h2>
          <ul>
            {CONTACT.whatsappUrl && (
              <li><a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" /> {t("landing.footer.whatsapp")}</a></li>
            )}
            {CONTACT.emailUrl && (
              <li><a href={CONTACT.emailUrl}><Mail size={16} aria-hidden="true" /> {t("landing.footer.email")}</a></li>
            )}
            <li>
              <a href={CONTACT.facebookUrl} target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z" />
                </svg>
                {t("landing.footer.facebook")}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2>{t("landing.footer.learnerTitle")}</h2>
          <p>{t("landing.footer.learnerBody")}</p>
        </div>
      </div>
      <div className="lw-home__wrap lw-home__copyright">{t("landing.footer.copyright", { year })}</div>
    </footer>
  );
}

function SectionHead({ id, eyebrow, title, lead, center = false }) {
  return (
    <div className={`lw-home__head${center ? " lw-home__center" : ""}`}>
      {eyebrow && <div className="lw-home__eyebrow">{eyebrow}</div>}
      <h2 id={id} className="lw-home__h2">{title}</h2>
      {lead && <p className="lw-home__lead">{lead}</p>}
    </div>
  );
}
