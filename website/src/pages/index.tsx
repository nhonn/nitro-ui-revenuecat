import { useState, type ReactNode } from 'react'
import { clsx } from 'clsx'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import CodeBlock from '@theme/CodeBlock'
import Layout from '@theme/Layout'

import styles from './index.module.css'

const installCommand = 'bun add nitro-ui-revenuecat'

function CopyIcon({ copied }: { copied: boolean }) {
  return copied ? (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <rect
        x="8"
        y="8"
        width="12"
        height="12"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function InstallPill() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(installCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div className={styles.install}>
      <span className={styles.installPrompt}>$</span>
      <code>{installCommand}</code>
      <button
        type="button"
        className={styles.iconButton}
        onClick={copy}
        aria-label="Copy install command"
      >
        <CopyIcon copied={copied} />
      </button>
    </div>
  )
}

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroMeta}>
        <span className={styles.badgeNew}>v0.1.0</span>
        <span>Nitro 1.0 · purchases-hybrid-common 21.12</span>
      </div>
      <h1 className={styles.heroTitle}>
        RevenueCat
        <br />
        for NitroUI.
      </h1>
      <p className={styles.heroSubtitle}>
        In-app purchases, subscriptions, paywalls and Customer Center, with the API of
        react-native-purchases and typed native models from Swift and Kotlin to TypeScript.
      </p>
      <div className={styles.heroActions}>
        <Link className={styles.buttonPrimary} to="/docs/getting-started/quick-start">
          Get started
        </Link>
        <Link className={styles.buttonSecondary} to="/docs/api/purchases">
          API reference
        </Link>
      </div>
      <InstallPill />
    </header>
  )
}

interface ProductCard {
  tone: 'coral' | 'blue' | 'magenta' | 'dark'
  eyebrow: string
  title: string
  tagline: string
  to: string
  mark: ReactNode
}

const products: ProductCard[] = [
  {
    tone: 'coral',
    eyebrow: 'Purchases',
    title: 'react-native-purchases API',
    tagline: 'Every method, with the same names, arguments and results. Bring your existing code.',
    to: '/docs/api/purchases',
    mark: <span className={styles.cardMarkText}>{'{ }'}</span>,
  },
  {
    tone: 'blue',
    eyebrow: 'RevenueCatUI',
    title: 'Paywalls',
    tagline: 'Present or embed the paywalls you design in the dashboard, rendered natively.',
    to: '/docs/guides/paywalls',
    mark: <span className={styles.cardMarkText}>UI</span>,
  },
  {
    tone: 'magenta',
    eyebrow: 'Self-service',
    title: 'Customer Center',
    tagline: 'Let users manage, restore, cancel and request refunds without contacting you.',
    to: '/docs/guides/customer-center',
    mark: <span className={styles.cardMarkText}>Help</span>,
  },
  {
    tone: 'dark',
    eyebrow: 'Nitro 1.0',
    title: 'Swift + Kotlin',
    tagline:
      'purchases-hybrid-common behind typed HybridObjects and Nitro views, bound by Nitrogen.',
    to: '/docs/resources/contributing',
    mark: <span className={styles.cardMarkText}>Native</span>,
  },
]

function ProductMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>RevenueCat's SDKs. NitroUI's runtime.</h2>
        <p className={styles.sectionSubtitle}>
          The package wraps the same native layer RevenueCat's React Native, Flutter and Capacitor
          SDKs use, so behaviour matches the platforms RevenueCat already supports.
        </p>
      </div>
      <div className={styles.productMatrix}>
        {products.map((product) => (
          <Link
            key={product.title}
            to={product.to}
            className={clsx(styles.productCard, styles[product.tone])}
          >
            <span className={styles.cardEyebrow}>{product.eyebrow}</span>
            <h3 className={styles.cardTitle}>{product.title}</h3>
            <p className={styles.cardTagline}>{product.tagline}</p>
            <div className={styles.cardMark}>{product.mark}</div>
          </Link>
        ))}
      </div>
    </section>
  )
}

interface Feature {
  title: string
  description: string
  to: string
  icon: ReactNode
}

const iconProps = {
  viewBox: '0 0 24 24',
  width: 28,
  height: 28,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

const features: Feature[] = [
  {
    title: 'Offerings',
    description: 'Fetch what to sell from the dashboard, with placements and targeting.',
    to: '/docs/guides/purchases#offerings',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="7" rx="2" />
        <rect x="3" y="13" width="18" height="7" rx="2" />
      </svg>
    ),
  },
  {
    title: 'Entitlements',
    description: 'CustomerInfo and an update listener keep your app’s access in one place.',
    to: '/docs/guides/customer-info',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Store offers',
    description: 'Promotional and win-back offers on iOS, upgrades and base plans on Google Play.',
    to: '/docs/guides/purchases#promotional-offers-ios',
    icon: (
      <svg {...iconProps}>
        <path d="M20 12l-8 8-9-9V3h8z" />
        <path d="M7.5 7.5h.01" />
      </svg>
    ),
  },
  {
    title: 'Your purchase code',
    description: 'MY_APP mode and purchaseLogic keep your StoreKit or Billing code in charge.',
    to: '/docs/guides/my-app-purchases',
    icon: (
      <svg {...iconProps}>
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
      </svg>
    ),
  },
  {
    title: 'Identity',
    description: 'Anonymous users first, then logIn aliases their purchases to your user ID.',
    to: '/docs/guides/identity',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
      </svg>
    ),
  },
  {
    title: 'Typed errors',
    description: 'PurchasesError with a typed PURCHASES_ERROR_CODE from both native SDKs.',
    to: '/docs/guides/errors',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l9.5 17h-19z" />
        <path d="M12 10v4M12 17.5h.01" />
      </svg>
    ),
  },
  {
    title: 'Virtual currencies',
    description: 'Read, spend and cache balances, with idempotent spends.',
    to: '/docs/guides/virtual-currencies-and-ads',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4" />
      </svg>
    ),
  },
  {
    title: 'Tree-shakeable',
    description: 'Never use RevenueCatUI and the paywall code stays out of your bundle.',
    to: '/docs/resources/changelog',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l7 11H5z" />
        <path d="M12 14v7" />
      </svg>
    ),
  },
]

function FeatureMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Everything between the paywall and the receipt</h2>
        <p className={styles.sectionSubtitle}>
          From the first offering to renewals, refunds and attribution, with the same TypeScript API
          on iOS and Android.
        </p>
      </div>
      <div className={styles.featureGrid}>
        {features.map((feature) => (
          <Link key={feature.title} to={feature.to} className={styles.featureTile}>
            <div className={styles.featureIcon}>{feature.icon}</div>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureDescription}>{feature.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

const samples = [
  {
    id: 'purchase',
    label: 'Purchase',
    code: `import { Purchases, type PurchasesError } from 'nitro-ui-revenuecat'

Purchases.configure({ apiKey })

const offerings = await Purchases.getOfferings()
const aPackage = offerings.current?.availablePackages[0]
try {
  const { customerInfo } = await Purchases.purchasePackage(aPackage)
  const isPro = 'pro' in customerInfo.entitlements.active
} catch (error) {
  if (!(error as PurchasesError).userCancelled) throw error
}`,
  },
  {
    id: 'paywall',
    label: 'Paywall',
    code: `import { PAYWALL_RESULT, RevenueCatUI } from 'nitro-ui-revenuecat'

const result = await RevenueCatUI.presentPaywallIfNeeded({
  requiredEntitlementIdentifier: 'pro',
})

// Or embedded in your own screen:
<RevenueCatUI.Paywall
  onPurchaseCompleted={({ customerInfo }) => close()}
  onDismiss={close}
/>`,
  },
  {
    id: 'listener',
    label: 'Entitlements',
    code: `import { Purchases, type CustomerInfo } from 'nitro-ui-revenuecat'

const listener = (info: CustomerInfo) =>
  setPro('pro' in info.entitlements.active)

// Purchases, restores, renewals and expiries all land here.
Purchases.addCustomerInfoUpdateListener(listener)

const customerInfo = await Purchases.getCustomerInfo()
listener(customerInfo)`,
  },
]

function CodeShowcase() {
  const [active, setActive] = useState(samples[0].id)
  const sample = samples.find((s) => s.id === active) ?? samples[0]
  return (
    <section className={styles.section}>
      <div className={styles.showcase}>
        <div className={styles.showcaseText}>
          <h2 className={styles.sectionTitle}>The API you already know</h2>
          <p className={styles.sectionSubtitle}>
            Code written for react-native-purchases and react-native-purchases-ui runs as is.
            Components take NitroUI's layout and style props.
          </p>
          <Link className={styles.buttonSecondary} to="/docs/guides/purchases">
            Read the guides
          </Link>
        </div>
        <div className={styles.showcaseCode}>
          <div className={styles.tabs} role="tablist">
            {samples.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === active}
                className={clsx(styles.tab, s.id === active && styles.tabActive)}
                onClick={() => setActive(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <CodeBlock language="tsx">{sample.code}</CodeBlock>
        </div>
      </div>
    </section>
  )
}

const stats = [
  { value: '21.12', label: 'purchases-hybrid-common' },
  { value: '5.112', label: 'purchases-ios' },
  { value: '11.10', label: 'purchases-android' },
  { value: 'iOS 16+', label: 'NitroUI 0.7.0+' },
]

function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Promo() {
  return (
    <section className={styles.section}>
      <div className={styles.promo}>
        <div>
          <h2 className={styles.promoTitle}>Start selling today.</h2>
          <p className={styles.promoText}>
            Add the package, configure your API key, and present your first paywall.
          </p>
        </div>
        <Link className={styles.buttonTertiary} to="/docs/getting-started/installation">
          Start the setup
        </Link>
      </div>
    </section>
  )
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext()
  return (
    <Layout title="RevenueCat for NitroUI" description={siteConfig.tagline}>
      <main className={styles.main}>
        <Hero />
        <ProductMatrix />
        <FeatureMatrix />
        <CodeShowcase />
        <Stats />
        <Promo />
      </main>
    </Layout>
  )
}
