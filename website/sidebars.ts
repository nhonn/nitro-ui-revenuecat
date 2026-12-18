import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'

const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Get started',
      collapsible: false,
      items: [
        'getting-started/installation',
        'getting-started/configuration',
        'getting-started/quick-start',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      collapsible: false,
      items: [
        'guides/purchases',
        'guides/customer-info',
        'guides/identity',
        'guides/paywalls',
        'guides/customer-center',
        'guides/my-app-purchases',
        'guides/checkpoints',
        'guides/attribution',
        'guides/virtual-currencies-and-ads',
        'guides/errors',
        'guides/platform-differences',
      ],
    },
    {
      type: 'category',
      label: 'API reference',
      collapsible: false,
      items: ['api/purchases', 'api/revenuecat-ui', 'api/components', 'api/types'],
    },
    {
      type: 'category',
      label: 'Resources',
      collapsible: false,
      items: ['resources/example-app', 'resources/contributing', 'resources/changelog'],
    },
  ],
}

export default sidebars
