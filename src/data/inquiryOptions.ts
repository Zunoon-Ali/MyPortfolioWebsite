import type {
  InquiryServiceGroup,
  ProjectNatureOption,
  BudgetOption,
  TimelineOption,
} from '../types/inquiry';

export const INQUIRY_SERVICE_GROUPS: InquiryServiceGroup[] = [
  {
    groupId: 'web-ecommerce',
    groupLabel: 'Web & E-commerce',
    chips: [
      { id: 'wordpress', label: 'WordPress Website' },
      { id: 'custom-wordpress', label: 'Custom WordPress' },
      { id: 'woocommerce', label: 'WooCommerce Store' },
      { id: 'shopify-setup', label: 'Shopify Store Setup' },
      { id: 'shopify-theme', label: 'Custom Shopify Theme' },
      { id: 'shopify-custom', label: 'Shopify Customization' },
      { id: 'html-css', label: 'HTML / CSS Website' },
    ],
  },
  {
    groupId: 'custom-development',
    groupLabel: 'Custom Development',
    chips: [
      { id: 'react-app', label: 'React.js Application' },
      { id: 'nextjs-app', label: 'Next.js Application' },
      { id: 'laravel-app', label: 'Laravel Application' },
      { id: 'php-dev', label: 'PHP Development' },
      { id: 'rest-api', label: 'REST API Development' },
      { id: 'admin-panel', label: 'Admin Panel / Dashboard' },
    ],
  },
  {
    groupId: 'business-software',
    groupLabel: 'Business Systems',
    chips: [
      { id: 'erp', label: 'ERP System' },
      { id: 'pos', label: 'POS System' },
      { id: 'saas', label: 'SaaS Application' },
      { id: 'inventory', label: 'Inventory System' },
      { id: 'crm', label: 'CRM Application' },
      { id: 'order-mgmt', label: 'Order Management' },
    ],
  },
  {
    groupId: 'automation',
    groupLabel: 'Automation & Integrations',
    chips: [
      { id: 'n8n', label: 'n8n Automation' },
      { id: 'api-integration', label: 'API Integration' },
      { id: 'workflow-auto', label: 'Business Workflow Automation' },
      { id: 'python-auto', label: 'Python Automation' },
      { id: 'scraping', label: 'Web Scraping / Data Processing' },
      { id: 'ai-workflow', label: 'AI / Automation' },
    ],
  },
  {
    groupId: 'existing-systems',
    groupLabel: 'Existing System Work',
    chips: [
      { id: 'bug-fix', label: 'Bug Fixing / Debugging' },
      { id: 'performance', label: 'Performance Optimization' },
      { id: 'redesign', label: 'Website Redesign' },
      { id: 'maintenance', label: 'Website Maintenance' },
      { id: 'refactor', label: 'Code Refactoring' },
      { id: 'other', label: 'Other' },
    ],
  },
];

export const PROJECT_NATURE_OPTIONS: ProjectNatureOption[] = [
  { value: 'new', label: 'New Project', icon: '✦' },
  { value: 'existing', label: 'Existing System', icon: '⟳' },
  { value: 'redesign', label: 'Redesign / Improvement', icon: '◈' },
  { value: 'maintenance', label: 'Fix / Maintenance', icon: '⚙' },
];

export const BUDGET_OPTIONS: BudgetOption[] = [
  { value: 'under-300', label: 'Under $300' },
  { value: '300-750', label: '$300 – $750' },
  { value: '750-1500', label: '$750 – $1,500' },
  { value: '1500-3000', label: '$1,500 – $3,000' },
  { value: '3000-plus', label: '$3,000+' },
  { value: 'not-sure', label: 'Not sure yet' },
];

export const TIMELINE_OPTIONS: TimelineOption[] = [
  { value: 'asap', label: 'ASAP' },
  { value: '1-2-weeks', label: '1–2 Weeks' },
  { value: '2-4-weeks', label: '2–4 Weeks' },
  { value: '1-2-months', label: '1–2 Months' },
  { value: 'flexible', label: 'Flexible' },
  { value: 'exploring', label: 'Just Exploring' },
];
