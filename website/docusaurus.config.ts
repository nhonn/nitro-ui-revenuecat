import type * as Preset from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import { themes as prismThemes } from 'prism-react-renderer'

const repo = 'https://github.com/nhonn/nitro-ui-revenuecat'
const npm = 'https://www.npmjs.com/package/nitro-ui-revenuecat'

const config: Config = {
  title: 'nitro-ui-revenuecat',
  tagline:
    'RevenueCat purchases, paywalls and Customer Center for NitroUI apps, built on purchases-hybrid-common with Nitro 1.0.',
  favicon: 'img/logo.svg',

  url: 'https://nitro-ui-revenuecat.otterspark.xyz',
  baseUrl: '/',
  organizationName: 'nhonn',
  projectName: 'nitro-ui-revenuecat',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },

  future: {
    v4: true,
    // Everything `faster: true` enables, minus swcHtmlMinimizer: @swc/html's
    // native binding fails to load in Cloudflare Pages builds.
    faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: false,
      lightningCssMinimizer: true,
      mdxCrossCompilerCache: true,
      rspackBundler: true,
      rspackPersistentCache: true,
      ssgWorkerThreads: true,
      gitEagerVcs: true,
    },
  },

  headTags: [
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: 'nitro-ui-revenuecat',
        description:
          'RevenueCat SDK for NitroUI: in-app purchases, subscriptions, paywalls and Customer Center on iOS and Android, with the react-native-purchases API.',
        url: 'https://nitro-ui-revenuecat.otterspark.xyz',
        codeRepository: repo,
        programmingLanguage: ['TypeScript', 'Swift', 'Kotlin'],
        runtimePlatform: ['iOS', 'Android', 'NitroUI'],
        license: 'https://opensource.org/licenses/MIT',
        author: { '@type': 'Person', name: 'Noah Nguyen' },
        sameAs: [npm],
      }),
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: `${repo}/tree/master/website/`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    metadata: [
      {
        name: 'keywords',
        content:
          'RevenueCat, NitroUI, Nitro Modules, in-app purchases, subscriptions, paywalls, Customer Center, react-native-purchases, StoreKit, Google Play Billing, iOS, Android',
      },
      { name: 'twitter:card', content: 'summary' },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    announcementBar: {
      id: 'release-0-2-0',
      content:
        'nitro-ui-revenuecat 0.2.0 is out: purchases-hybrid-common 22, NitroUI 0.7 and API keys from .env. <a href="/docs/resources/changelog">Read the changelog</a>',
      isCloseable: true,
    },
    navbar: {
      title: 'nitro-ui-revenuecat',
      logo: {
        alt: 'nitro-ui-revenuecat',
        src: 'img/logo.svg',
      },
      items: [
        { type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs' },
        { to: '/docs/guides/purchases', position: 'left', label: 'Guides' },
        { to: '/docs/api/purchases', position: 'left', label: 'API' },
        { to: '/docs/resources/changelog', position: 'left', label: 'Changelog' },
        { href: npm, position: 'right', label: 'npm' },
        {
          href: repo,
          position: 'right',
          label: 'GitHub',
          className: 'navbar-cta',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get started',
          items: [
            { label: 'Overview', to: '/docs' },
            { label: 'Installation', to: '/docs/getting-started/installation' },
            { label: 'Configuration', to: '/docs/getting-started/configuration' },
            { label: 'Quick start', to: '/docs/getting-started/quick-start' },
          ],
        },
        {
          title: 'Guides',
          items: [
            { label: 'Purchases', to: '/docs/guides/purchases' },
            { label: 'Paywalls', to: '/docs/guides/paywalls' },
            { label: 'Customer Center', to: '/docs/guides/customer-center' },
            { label: 'Errors', to: '/docs/guides/errors' },
          ],
        },
        {
          title: 'Reference',
          items: [
            { label: 'Purchases', to: '/docs/api/purchases' },
            { label: 'RevenueCatUI', to: '/docs/api/revenuecat-ui' },
            { label: 'Components', to: '/docs/api/components' },
            { label: 'Types', to: '/docs/api/types' },
          ],
        },
        {
          title: 'Project',
          items: [
            { label: 'GitHub', href: repo },
            { label: 'npm', href: npm },
            { label: 'NitroUI', href: 'https://nitro-ui.com' },
            { label: 'RevenueCat', href: 'https://www.revenuecat.com/docs' },
            { label: 'Report an issue', href: `${repo}/issues/new/choose` },
          ],
        },
      ],
      copyright: `MIT License · Copyright © ${new Date().getFullYear()} Noah Nguyen · Part of <a href="https://oss.otterspark.xyz/">OtterSpark OSS</a>`,
    },
    prism: {
      theme: prismThemes.github,
      additionalLanguages: ['bash', 'diff', 'json'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  } satisfies Preset.ThemeConfig,
}

export default config
