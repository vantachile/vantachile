// Чтобы добавить свой проект: новая запись здесь и картинки в public/<id>/
const list = [
  {
    "id": "odoo",
    "title": "Odoo",
    "date": "ERP",
    "company": "Odoo S.A.",
    "liveLink": "https://www.odoo.com/",
    "github": "https://github.com/odoo/odoo",
    "color": "#714B67",
    "tint": "#e5dee3",
    "desc": [
      "Business suite covering CRM, sales, accounting, inventory and manufacturing.",
      "Open-source project by Odoo S.A.. Listed as part of my stack, not as my own product."
    ]
  },
  {
    "id": "saleor",
    "title": "Saleor",
    "date": "E-commerce",
    "company": "Saleor Commerce",
    "liveLink": "https://saleor.io/",
    "github": "https://github.com/saleor/saleor",
    "color": "#1f4e4a",
    "tint": "#d6dfde",
    "desc": [
      "Commerce platform with payments, orders, product catalog and API.",
      "Open-source project by Saleor Commerce. Listed as part of my stack, not as my own product."
    ]
  },
  {
    "id": "plane",
    "title": "Plane",
    "date": "Project management",
    "company": "Plane",
    "liveLink": "https://plane.so/",
    "github": "https://github.com/makeplane/plane",
    "color": "#20558a",
    "tint": "#d6e0e9",
    "desc": [
      "Project, task, team and sprint management.",
      "Open-source project by Plane. Listed as part of my stack, not as my own product."
    ]
  },
  {
    "id": "killbill",
    "title": "Kill Bill",
    "date": "FinTech",
    "company": "the Kill Bill project",
    "liveLink": "https://killbill.io/",
    "github": "https://github.com/killbill/killbill",
    "color": "#7a3b2e",
    "tint": "#e7dbd9",
    "desc": [
      "Payments, subscriptions, billing and financial transactions.",
      "Open-source project by the Kill Bill project. Listed as part of my stack, not as my own product."
    ]
  },
  {
    "id": "erpnext",
    "title": "ERPNext",
    "date": "ERP",
    "company": "Frappe",
    "liveLink": "https://erpnext.com/",
    "github": "https://github.com/frappe/erpnext",
    "color": "#2a3f8f",
    "tint": "#d8dcea",
    "desc": [
      "Finance, stock, manufacturing, HR, CRM and purchasing.",
      "Open-source project by Frappe. Listed as part of my stack, not as my own product."
    ]
  },
  {
    "id": "medusa",
    "title": "Medusa",
    "date": "Commerce backend",
    "company": "Medusa",
    "liveLink": "https://medusajs.com/",
    "github": "https://github.com/medusajs/medusa",
    "color": "#2b2b33",
    "tint": "#d8d8da",
    "desc": [
      "Commerce backend with cart, payments, orders and products.",
      "Open-source project by Medusa. Listed as part of my stack, not as my own product."
    ]
  },
  {
    "id": "chatwoot",
    "title": "Chatwoot",
    "date": "Customer support",
    "company": "Chatwoot",
    "liveLink": "https://www.chatwoot.com/",
    "github": "https://github.com/chatwoot/chatwoot",
    "color": "#1763a6",
    "tint": "#d5e2ee",
    "desc": [
      "Omnichannel support with chat, CRM and automation.",
      "Open-source project by Chatwoot. Listed as part of my stack, not as my own product."
    ]
  },
  {
    "id": "twenty",
    "title": "Twenty",
    "date": "CRM",
    "company": "Twenty",
    "liveLink": "https://twenty.com/",
    "github": "https://github.com/twentyhq/twenty",
    "color": "#3d3a5c",
    "tint": "#dcdbe1",
    "desc": [
      "Customers, deals, sales and CRM automation.",
      "Open-source project by Twenty. Listed as part of my stack, not as my own product."
    ]
  },
  {
    "id": "supabase",
    "title": "Supabase",
    "date": "Backend platform",
    "company": "Supabase",
    "liveLink": "https://supabase.com/",
    "github": "https://github.com/supabase/supabase",
    "color": "#14603f",
    "tint": "#d4e2dc",
    "desc": [
      "Databases, auth, APIs, realtime and storage.",
      "Open-source project by Supabase. Listed as part of my stack, not as my own product."
    ]
  },
  {
    "id": "dify",
    "title": "Dify",
    "date": "AI platform",
    "company": "LangGenius",
    "liveLink": "https://dify.ai/",
    "github": "https://github.com/langgenius/dify",
    "color": "#2438a8",
    "tint": "#d7dbef",
    "desc": [
      "AI agents, LLM workflows, RAG and AI applications.",
      "Open-source project by LangGenius. Listed as part of my stack, not as my own product."
    ]
  }
];

const projectScreenshots = {
  odoo: 'https://blog.llego.cl/hs-fs/hubfs/Sistemas%20ERP%20ejemplos%20%283%29.webp?height=900&name=Sistemas+ERP+ejemplos+%283%29.webp&width=1600',
  saleor: 'https://www.cloudimg.co.uk/images/guides/saleor-on-ubuntu-24-04-azure/ui-02-dashboard.png',
  plane: 'https://plane.so/_next/image?dpl=dpl_ADcDXs8dMw8XPGRF6L2RyoCYK9zF&q=75&url=%2Fapi%2Fmedia%2Ffile%2Fhero-projectmanagement-v2-1.webp&w=3840',
  killbill: 'https://gdm-catalog-fmapi-prod.imgix.net/ProductScreenshot/7cd56237-1f2f-4b03-b82d-87dae34b01f0.png',
  erpnext: 'https://www.n3xtechs.com/images/solutions/erpnext/dashboard.jpg',
  medusa: 'https://res.cloudinary.com/dza7lstvk/image/upload/v1673455647/Medusa%20Docs/User%20Guide/Screenshot_2023-01-11_at_6.46.06_PM_sirvel.png',
  chatwoot: 'https://www.chatwoot.com/images/dashboard/pt-br-light.webp',
  twenty: 'https://static-docs.nocobase.com/Twenty-tqe8g2.png',
  supabase: 'https://supabase.com/images/blog/launch-week-sql-day-4-reports-and-metrics/reports-and-metrics-homepage.jpg',
  dify: 'https://dify.ai/_astro/two-ways-chatflow.-LLnu7qq_ZXP7sO.png',
};

const projects = list.map(({ color, tint, ...p }) => {
  const screenshot = projectScreenshots[p.id];
  return {
    ...p,
    img: screenshot,
    link: `/projects/${p.id}`,
    primary: '#1f1f23',
    accentColor: '#f0f4f1',
    secondary: '#f6f7f8',
    fillColor: tint,
    menuColor: color,
    menuFontColor: '#f0f4f1',
    fluidColor: '#d7d7d4',
    images: [{ src: screenshot, tag: 'big', isRight: false }],
  };
});
export default projects;
