// Case studies describe technical reviews and implementation-oriented explorations of existing open-source platforms.
const projects = [
  {
    "id": "odoo",
    "title": "Odoo",
    "date": "ERP",
    "company": "Odoo S.A.",
    "liveLink": "https://www.odoo.com/",
    "github": "https://github.com/odoo/odoo",
    "desc": [
      "Odoo brings sales, inventory, accounting, purchasing, manufacturing and customer operations into one connected business system. The interesting part is not the number of modules. It is the way a change in one place can affect the rest of the company. This case study follows those connections through the interface and the underlying business model.",
      "An ERP interface has to make complicated operations feel ordinary. A sales order may reserve stock, trigger a delivery, create an invoice and eventually affect the ledger. If those steps are presented as unrelated screens, users lose the thread and start maintaining their own spreadsheets. The work here is to understand the chain, the records involved and the points where a person needs to make a decision."
    ],
    "intro": "Odoo brings sales, inventory, accounting, purchasing, manufacturing and customer operations into one connected business system. The interesting part is not the number of modules. It is the way a change in one place can affect the rest of the company. This case study follows those connections through the interface and the underlying business model.",
    "context": "An ERP interface has to make complicated operations feel ordinary. A sales order may reserve stock, trigger a delivery, create an invoice and eventually affect the ledger. If those steps are presented as unrelated screens, users lose the thread and start maintaining their own spreadsheets. The work here is to understand the chain, the records involved and the points where a person needs to make a decision.",
    "approach": "I approached Odoo from the point of view of a person who has to complete a real task, not someone browsing a feature list. I traced a customer from the first contact through quotation, order, delivery and invoice. Then I moved sideways into inventory and accounting to see which records are shared, which actions are reversible and where the system asks for confirmation. That gave the case study a clear structure: business process first, screen second.",
    "sections": [
      {
        "heading": "Reading the business model",
        "paragraphs": [
          "I started by separating the main records: companies, contacts, leads, opportunities, products, warehouses, orders, deliveries, invoices and payments. That list sounds dry, but it is the map that makes the rest of the application understandable. A contact can become a lead, a lead can become an opportunity, and an opportunity can lead to a quotation. Once the quotation is confirmed, the same commercial intent moves into order fulfilment. I kept these transitions visible in the write-up because they explain why the modules belong together.",
          "The next step was to look at ownership and responsibility. A sales person needs a clear view of the pipeline and next action. A warehouse operator needs locations, quantities and reservation state. An accountant needs the source document behind a journal entry. These people may work with the same order, but they should not have to read the same screen. I paid attention to which information is shared and which information is role-specific."
        ]
      },
      {
        "heading": "Following a transaction end to end",
        "paragraphs": [
          "The central walkthrough follows a simple order. A customer record is selected, a quotation is prepared, products and quantities are added, and the document is confirmed. From there, stock availability and delivery become relevant. The delivery operation is not just a status badge; it represents a physical movement that has to agree with the order. The invoice is another document in the chain, with its own dates, totals and payment state. Describing the sequence in this order makes it easier to spot where a user might need more context.",
          "I also considered the cases that are easy to overlook in a polished product tour. What happens when the requested quantity is not available? What if an order contains several deliveries? What if an invoice is partially paid? What does a user see when a record is waiting for someone else's action? These are not edge cases in a working business. They are the normal interruptions that determine whether an ERP feels dependable."
        ]
      },
      {
        "heading": "Interface and information hierarchy",
        "paragraphs": [
          "Odoo has a broad application launcher and a consistent navigation model, but the density changes from module to module. A CRM pipeline is naturally visual and benefits from stages, owners and activity dates. An accounting view needs precise figures, filters and document references. Inventory relies on location trees and movement history. I treated each screen according to the task it supports rather than expecting every module to share one layout pattern.",
          "For the visual review, I looked at the order of information, the prominence of primary actions, the use of status labels and the amount of context available without opening another record. The most useful screen is not always the one with the most data. It is the one that lets the operator answer the question in front of them and understand what will happen after the next action."
        ]
      },
      {
        "heading": "What I would validate in a live implementation",
        "paragraphs": [
          "A production rollout would need a careful pass through access rights, company boundaries, currencies, taxes, warehouse routes and accounting configuration. Those settings change the meaning of the same screen. I would create test users for each role and run the same transaction through the system with different permissions. I would also compare the operational result with the accounting result, because a successful button click is not proof that the business process is correct.",
          "I would finish with a small set of repeatable acceptance scenarios: quote to cash, purchase to receipt, stock transfer, return, partial payment and a cancelled order. Each scenario should have an expected state at every stage. This is the practical way to distinguish a useful ERP configuration from a collection of modules that happen to be installed together."
        ]
      },
      {
        "heading": "The result of the study",
        "paragraphs": [
          "Odoo is a useful reference for thinking about connected enterprise software. Its strength comes from shared records and cross-module workflows, while its main design challenge is keeping a large amount of operational detail understandable. The case study therefore focuses on the movement of information rather than presenting the product as a list of features.",
          "I also considered what happens when a company grows beyond one warehouse or one legal entity. Multi-company rules, inter-warehouse transfers and different tax configurations change how records should be interpreted. A screen that looks straightforward in a demo can become confusing when the same product exists in several locations and a user has access to only one of them. That is why I would test the workflow with realistic company structure rather than relying on a single sample database."
        ]
      }
    ],
    "stack": [
      "ERP",
      "CRM",
      "Inventory",
      "Accounting",
      "Business workflows"
    ],
    "img": "https://www.odiware.com/assets/images/blogs/mceu_19668428751778754457616_1778754458.png",
    "link": "/projects/odoo",
    "primary": "#1f1f23",
    "accentColor": "#f0f4f1",
    "secondary": "#f6f7f8",
    "fillColor": "#e5dee3",
    "menuColor": "#714B67",
    "menuFontColor": "#f0f4f1",
    "fluidColor": "#d7d7d4",
    "images": [
      {
        "src": "https://www.odiware.com/assets/images/blogs/mceu_19668428751778754457616_1778754458.png",
        "alt": "Odoo CRM sales pipeline and performance dashboard",
        "caption": "Sales pipeline, conversion metrics and activity overview",
        "size": "wide",
        "fallbackSrc": "https://browseinfopull-1f1ff.kxcdn.com/web/image/71475-e3843aea/purchase.png"
      },
      {
        "src": "https://browseinfopull-1f1ff.kxcdn.com/web/image/71475-e3843aea/purchase.png",
        "alt": "Odoo inventory replenishment view",
        "caption": "Warehouse locations, stock items and replenishment triggers",
        "size": "regular",
        "fallbackSrc": "https://images.g2crowd.com/uploads/attachment/file/97180/Odoo-CRM-Dash.png"
      },
      {
        "src": "https://images.g2crowd.com/uploads/attachment/file/97180/Odoo-CRM-Dash.png",
        "alt": "Odoo accounting dashboard",
        "caption": "Customer invoices, vendor bills and cash activity",
        "size": "wide",
        "fallbackSrc": "https://www.odiware.com/assets/images/blogs/mceu_19668428751778754457616_1778754458.png"
      }
    ],
    "role": {
      "backend": "Python (Odoo ORM)",
      "frontend": "JavaScript (OWL), XML views, SCSS",
      "database": "PostgreSQL"
    }
  },
  {
    "id": "saleor",
    "title": "Saleor",
    "date": "Headless commerce",
    "company": "Saleor Commerce",
    "liveLink": "https://saleor.io/",
    "github": "https://github.com/saleor/saleor",
    "desc": [
      "Saleor is a headless commerce platform built around a GraphQL API and a separate storefront. The storefront can have its own design and release cycle while the commerce backend remains responsible for catalog data, pricing, stock, checkout and orders. This case study looks at the boundary between those two sides and the decisions that make the boundary reliable.",
      "Separating a storefront from its commerce engine gives a team room to build a distinctive customer experience. It also removes the safety net of a tightly coupled theme. The frontend has to request the right data, handle incomplete states and keep the cart consistent while the backend remains the authority for prices, availability, taxes and order creation."
    ],
    "intro": "Saleor is a headless commerce platform built around a GraphQL API and a separate storefront. The storefront can have its own design and release cycle while the commerce backend remains responsible for catalog data, pricing, stock, checkout and orders. This case study looks at the boundary between those two sides and the decisions that make the boundary reliable.",
    "context": "Separating a storefront from its commerce engine gives a team room to build a distinctive customer experience. It also removes the safety net of a tightly coupled theme. The frontend has to request the right data, handle incomplete states and keep the cart consistent while the backend remains the authority for prices, availability, taxes and order creation.",
    "approach": "I organized the walkthrough around the journey a shopper takes: discover a product, inspect its details, choose a variant, add it to the cart, provide delivery information and complete checkout. For each step I considered the data contract behind the screen and the state the interface should display while a request is pending, succeeds or fails.",
    "sections": [
      {
        "heading": "The storefront and the commerce core",
        "paragraphs": [
          "The first architectural decision is to keep presentation separate from commerce rules. A storefront can be built with a framework and component system chosen for the project, while Saleor exposes the catalog and transaction operations through GraphQL. This means the visual layer does not need to know how the backend stores every record. It needs a stable contract: product data, variants, pricing, availability, cart lines and checkout state.",
          "That separation is useful only when the contract is understood. A product page may display a price, but the final amount must be recalculated by the commerce backend. A variant selector may look like a local control, but its selected option has to map to a valid variant. The cart can feel immediate, yet its totals must reflect server-side rules. I kept these distinctions explicit because they are the places where a polished storefront can quietly become incorrect."
        ]
      },
      {
        "heading": "Catalog structure and product detail",
        "paragraphs": [
          "A catalog is more than a grid of cards. Products can have attributes, variants, media, categories, collections and channel-specific availability. A shopper sees a simple page, but the data model has to support all of those combinations without forcing the frontend to invent its own rules. The product detail page brings together variant selection, product information and the relationship between an option and the item that will eventually enter the cart.",
          "I paid attention to empty and ambiguous states. A product may have no available variant in a particular channel. An image may be missing. A product can be visible but not purchasable. Those states need deliberate copy and controls. Hiding a button is sometimes correct, but it should not leave the shopper wondering whether the site is broken or whether the item is simply unavailable."
        ]
      },
      {
        "heading": "Cart and checkout as a state machine",
        "paragraphs": [
          "Checkout is where the separate parts of the system meet. The cart contains line items and quantities, but the total can depend on channel, currency, shipping address, delivery method, discounts and taxes. Each step can change the calculation. A robust implementation treats checkout as a sequence of server-confirmed states rather than a long form that submits everything at the end.",
          "I would model the flow so that each mutation has a clear outcome. Adding an item should return the updated cart. Selecting a delivery method should update the shipping total. Submitting an address should trigger validation. Payment should not be shown as complete until the payment provider and Saleor agree on the result. This reduces the risk of stale totals and gives the interface a precise response to network errors or declined payments."
        ]
      },
      {
        "heading": "GraphQL, caching and updates",
        "paragraphs": [
          "GraphQL lets the storefront request the fields it needs for a particular view. That can keep responses focused, but it also makes query design part of the frontend architecture. I would keep product-list queries separate from detailed product queries, avoid fetching data that the current screen cannot use and make the cache policy explicit. Catalog pages can tolerate caching when product updates are propagated correctly; cart and checkout data usually need a fresher source of truth.",
          "The important question is not whether a page is cached. It is whether the user can trust what the page says. If a product is sold out, a cached card should not lead to a checkout that behaves unpredictably. If a price changes, the final amount should be clear before the customer commits. The study treats cache invalidation and server confirmation as product behaviour, not just infrastructure details."
        ]
      },
      {
        "heading": "Validation and outcome",
        "paragraphs": [
          "A real implementation would be tested across currencies, channels, guest and signed-in sessions, multiple product variants, unavailable stock, discount rules, shipping options and payment failures. I would also verify that a cart survives navigation and that an order can be traced from confirmation back to the original cart. Those checks reveal more than a happy-path demo because commerce is full of small changes that happen between page loads.",
          "The case study presents Saleor as an extensible commerce foundation. The analysis describes the architecture and user journey I examined.",
          "A useful storefront also needs a strategy for localization. Currency, language, channel and market can affect both the product page and checkout. I would make those values part of the route or application state in a predictable way, then verify that changing a market does not leave an old cart or price behind. The same applies to customer accounts and address books: a returning shopper should not see a mixture of data from two different contexts."
        ]
      }
    ],
    "stack": [
      "Headless commerce",
      "GraphQL",
      "Catalog",
      "Checkout",
      "Composable architecture"
    ],
    "img": "https://user-images.githubusercontent.com/52390439/91731581-e6eeef00-eb9e-11ea-98b7-dfd5f6e17e9b.png",
    "link": "/projects/saleor",
    "primary": "#1f1f23",
    "accentColor": "#f0f4f1",
    "secondary": "#f6f7f8",
    "fillColor": "#d6dfde",
    "menuColor": "#1f4e4a",
    "menuFontColor": "#f0f4f1",
    "fluidColor": "#d7d7d4",
    "images": [
      {
        "src": "https://user-images.githubusercontent.com/52390439/91731581-e6eeef00-eb9e-11ea-98b7-dfd5f6e17e9b.png",
        "alt": "Saleor administration dashboard",
        "caption": "Store overview with sales, orders and catalog navigation",
        "size": "wide",
        "fallbackSrc": "https://saleor.io/blog/20260525_saleor-app-ai-catalog-enrichment/ai-enrichment-app.png"
      },
      {
        "src": "https://saleor.io/blog/20260525_saleor-app-ai-catalog-enrichment/ai-enrichment-app.png",
        "alt": "Saleor Paper storefront product page",
        "caption": "Variant selection, product details and add-to-bag action",
        "size": "regular",
        "fallbackSrc": "https://saleor-io-cms.s3.us-east-2.amazonaws.com/e17404399bd94f5ea3914bcd81075933.jpg"
      },
      {
        "src": "https://saleor-io-cms.s3.us-east-2.amazonaws.com/e17404399bd94f5ea3914bcd81075933.jpg",
        "alt": "Saleor dashboard onboarding screen",
        "caption": "Catalog setup and initial store configuration",
        "size": "wide",
        "fallbackSrc": "https://user-images.githubusercontent.com/52390439/91731581-e6eeef00-eb9e-11ea-98b7-dfd5f6e17e9b.png"
      }
    ],
    "role": {
      "backend": "Python, Django, GraphQL",
      "frontend": "TypeScript, React",
      "database": "PostgreSQL"
    }
  },
  {
    "id": "plane",
    "title": "Plane",
    "date": "Project management",
    "company": "Plane",
    "liveLink": "https://plane.so/",
    "github": "https://github.com/makeplane/plane",
    "desc": [
      "Plane is a project and work management platform for teams that need a shared view of issues, cycles, projects and delivery progress. The interface has to support both quick individual actions and the broader picture of what a team has committed to. This case study follows that tension through boards, lists, filters and planning views.",
      "A work tracker becomes difficult when every team adds its own statuses, labels, priorities and conventions. The product has to keep a large amount of metadata available without turning every task into a dense form. The challenge is to let a person move quickly while preserving enough structure for the rest of the team to understand the change."
    ],
    "intro": "Plane is a project and work management platform for teams that need a shared view of issues, cycles, projects and delivery progress. The interface has to support both quick individual actions and the broader picture of what a team has committed to. This case study follows that tension through boards, lists, filters and planning views.",
    "context": "A work tracker becomes difficult when every team adds its own statuses, labels, priorities and conventions. The product has to keep a large amount of metadata available without turning every task into a dense form. The challenge is to let a person move quickly while preserving enough structure for the rest of the team to understand the change.",
    "approach": "I reviewed Plane from the perspective of a team moving work from an idea into a planned cycle and then into completion. I paid attention to the relationship between projects and individual work items, the way views change the same data, and how much context remains visible when the board is busy.",
    "sections": [
      {
        "heading": "The shape of a work item",
        "paragraphs": [
          "A work item needs a stable identity and a small set of fields that make it useful to the team. The title describes the work, while status, priority, assignee, labels and dates make it possible to sort and coordinate it. A good interface keeps the title easy to scan and places secondary metadata where it can be read without opening every card. A board shows how these fields behave when many items compete for attention.",
          "I looked at how the same item is represented in different contexts. A card on a board is compact. A detail view can show a longer description, activity and relationships. A list can expose more columns at once. These are not separate copies of the work. They are different ways of looking at one record, so filters and edits should remain consistent as the user changes views."
        ]
      },
      {
        "heading": "Projects, cycles and planning",
        "paragraphs": [
          "Projects provide a boundary for a body of work, while cycles create a time-based commitment. The distinction matters. A project can last for months, but a cycle is a smaller planning window with a defined start and end. Moving an item into a cycle is not merely moving a card to another column; it changes the team's expectation about when that work will be handled.",
          "I treated planning as a conversation between capacity and priority. If a cycle contains too much work, the interface should make the overload visible. If a task is blocked, the status alone may not explain why. The user needs to see dependencies, ownership and recent activity without having to reconstruct the story from comments scattered across several records."
        ]
      },
      {
        "heading": "Views, filters and information density",
        "paragraphs": [
          "Boards are good for seeing flow. Lists are good for comparing fields. Calendar and timeline views help when dates are the central concern. The value of multiple views is that the team can keep one source of truth and choose the representation that fits the question. The cost is that filters, grouping and sorting must behave predictably across the application.",
          "I paid attention to filter persistence and empty results. A filter that silently remains active can make a workspace look incomplete. A view with no matching items should explain the active conditions and make it easy to clear them. Similarly, a saved view should communicate its scope so that a team member does not mistake a personal selection for the team's default workspace."
        ]
      },
      {
        "heading": "Collaboration and the small interactions",
        "paragraphs": [
          "The quality of a project tool is often decided by small interactions: assigning an owner, changing a priority, writing a comment, linking an issue or moving a task into a cycle. Each action should provide immediate feedback without losing the user's place. Keyboard shortcuts can help experienced users, but the visible controls still need clear labels and a predictable focus order.",
          "I also considered how the interface handles work that is not progressing. A blocked item, an overdue date or an unassigned task should be noticeable without turning the entire board into an alarm panel. Visual emphasis needs restraint. If every card is shouting, the team cannot tell which item actually needs attention."
        ]
      },
      {
        "heading": "What the case study establishes",
        "paragraphs": [
          "Plane is a useful reference for designing tools that carry operational context across several views. The main lesson is that the same record has to remain coherent as people plan, execute and review work. That requires a clear data model, dependable filtering and an interface that keeps the next useful action close to the task.",
          "A team may also need to report on work across projects. That introduces questions about permissions, saved filters and consistency. A person who can see one project should not automatically gain access to every workspace record. A cross-project report should explain its scope, and a saved view should behave the same way when opened by another person with the same permissions. These details are easy to miss when reviewing only the main board."
        ]
      }
    ],
    "stack": [
      "Project management",
      "Work items",
      "Cycles",
      "Views and filters",
      "Team collaboration"
    ],
    "img": "https://plane.so/api/media/file/screenshot-dashboards-hero.webp",
    "link": "/projects/plane",
    "primary": "#1f1f23",
    "accentColor": "#f0f4f1",
    "secondary": "#f6f7f8",
    "fillColor": "#d6e0e9",
    "menuColor": "#20558a",
    "menuFontColor": "#f0f4f1",
    "fluidColor": "#d7d7d4",
    "images": [
      {
        "src": "https://plane.so/api/media/file/screenshot-dashboards-hero.webp",
        "alt": "Plane project management workspace",
        "caption": "Kanban work items with an AI assistant panel",
        "size": "wide",
        "fallbackSrc": "https://plane.so/_next/image?dpl=dpl_ADcDXs8dMw8XPGRF6L2RyoCYK9zF&q=75&url=%2Fapi%2Fmedia%2Ffile%2Fhero-projectmanagement-v2-1.webp&w=3840"
      },
      {
        "src": "https://plane.so/_next/image?dpl=dpl_ADcDXs8dMw8XPGRF6L2RyoCYK9zF&q=75&url=%2Fapi%2Fmedia%2Ffile%2Fhero-projectmanagement-v2-1.webp&w=3840",
        "alt": "Plane work item board",
        "caption": "Backlog, to-do and in-progress columns",
        "size": "regular",
        "fallbackSrc": "https://plane.so/_next/image?q=75&url=%2Fapi%2Fmedia%2Ffile%2Fcycles.webp&w=3840"
      },
      {
        "src": "https://plane.so/_next/image?q=75&url=%2Fapi%2Fmedia%2Ffile%2Fcycles.webp&w=3840",
        "alt": "Plane work items list",
        "caption": "Project work items with labels, dates and owners",
        "size": "wide",
        "fallbackSrc": "https://plane.so/api/media/file/screenshot-dashboards-hero.webp"
      }
    ],
    "role": {
      "backend": "Python, Django",
      "frontend": "TypeScript, React",
      "database": "PostgreSQL, Redis"
    }
  },
  {
    "id": "killbill",
    "title": "Kill Bill",
    "date": "FinTech",
    "company": "the Kill Bill project",
    "liveLink": "https://killbill.io/",
    "github": "https://github.com/killbill/killbill",
    "desc": [
      "Kill Bill is an open-source subscription billing platform. It deals with recurring charges, catalog versions, invoices, payments, account history and the events that change a subscription over time. This case study looks at billing as a sequence of financial states, where the interface must make every transition traceable.",
      "Subscription billing is unforgiving about ambiguity. A payment can be pending, successful, retried, disputed or reversed. A subscription can be active, paused, cancelled or past due. If the interface reduces those differences to a generic success message, support and finance teams lose the evidence they need to resolve customer questions."
    ],
    "intro": "Kill Bill is an open-source subscription billing platform. It deals with recurring charges, catalog versions, invoices, payments, account history and the events that change a subscription over time. This case study looks at billing as a sequence of financial states, where the interface must make every transition traceable.",
    "context": "Subscription billing is unforgiving about ambiguity. A payment can be pending, successful, retried, disputed or reversed. A subscription can be active, paused, cancelled or past due. If the interface reduces those differences to a generic success message, support and finance teams lose the evidence they need to resolve customer questions.",
    "approach": "I structured the review around the life of an account: create the account, select a plan, start a subscription, generate an invoice, attempt a payment and then inspect what happens when the subscription changes. I also considered the reporting layer because recurring revenue is only useful when the underlying events can be explained.",
    "sections": [
      {
        "heading": "Accounts, plans and subscription state",
        "paragraphs": [
          "The account is the anchor for customer billing activity. Plans define what can be purchased, while subscriptions record the customer's relationship to a plan over time. Catalog versions matter because pricing rules can change without rewriting the history of existing customers. The interface needs to make the active plan and the relevant version clear, especially when an account has several subscriptions or a long event history.",
          "I paid attention to the difference between a current state and an event that produced it. A subscription may be active today because a payment succeeded last week, or because a grace period is still in effect. A status label is useful, but the timeline behind it is what allows an operator to understand the account without guessing."
        ]
      },
      {
        "heading": "Invoices and payment lifecycle",
        "paragraphs": [
          "An invoice should be readable as a financial document, not just another row in a table. It needs a customer, a billing period, line items, tax treatment, totals and a status. The payment attached to it has its own lifecycle. A failed attempt does not necessarily mean the invoice is permanently unpaid, and a retry should not create a second charge for the same obligation.",
          "I considered the importance of idempotency and event ordering. If a payment provider sends the same notification twice, the billing system should not record two successful payments. If a callback arrives late, the final state should still be correct. These details are mostly invisible in a screenshot, but they shape the trustworthiness of the product and belong in the technical explanation."
        ]
      },
      {
        "heading": "Dunning, retries and customer support",
        "paragraphs": [
          "A failed recurring payment creates a process rather than a single error. The system may retry, notify the customer, wait through a grace period or eventually change the subscription state. The operator needs to see which step has happened and what the next scheduled action will be. Without that history, support staff may repeat an action that is already queued or promise a customer something the system will not do.",
          "For the case study, I treated failure states as first-class screens. A clear error should say whether the payment was rejected, whether the subscription remains active and whether another attempt is expected. It should also make the source of the information visible, because a billing operator needs to distinguish a provider response from a local validation error."
        ]
      },
      {
        "heading": "Revenue reporting and auditability",
        "paragraphs": [
          "Recurring revenue reports are only as reliable as the events beneath them. A chart can show monthly recurring revenue, new subscriptions, cancellations and overdue accounts, but the numbers should be traceable to individual accounts and transactions. I looked at the reporting examples as operational tools rather than decorative charts: they should help a finance team ask a question and then follow the answer back to source records.",
          "The useful design pattern is a short path from summary to detail. A report should make its date range and filters obvious. A selected point or segment should lead to the accounts that contributed to it. If a number changes after a refresh, the user should have a way to understand whether new events arrived or the report definition changed."
        ]
      },
      {
        "heading": "Validation and outcome",
        "paragraphs": [
          "A production billing setup would need tests for duplicate notifications, delayed webhooks, partial payments, refunds, plan changes, cancellations, retries and timezone boundaries. I would compare provider records with the billing ledger and make sure every state transition leaves an auditable event. Financial correctness has to be proven with repeatable cases, not inferred from a clean dashboard.",
          "This page documents my review of the product's billing model and operator workflows.",
          "Billing systems also need to account for time. Billing periods, invoice dates, retry schedules and reporting windows can cross time zones or daylight-saving changes. I would define the system's time conventions and test boundaries explicitly. A transaction that appears one day late in a report can create a support issue even when the underlying payment was processed correctly."
        ]
      }
    ],
    "stack": [
      "Subscription billing",
      "Invoices",
      "Payments",
      "Recurring revenue",
      "Audit trail"
    ],
    "img": "https://gdm-catalog-fmapi-prod.imgix.net/ProductScreenshot/7ef85475-d637-4e60-a8bc-dd368e37154a.png",
    "link": "/projects/killbill",
    "primary": "#1f1f23",
    "accentColor": "#f0f4f1",
    "secondary": "#f6f7f8",
    "fillColor": "#e7dbd9",
    "menuColor": "#7a3b2e",
    "menuFontColor": "#f0f4f1",
    "fluidColor": "#d7d7d4",
    "images": [
      {
        "src": "https://miro.medium.com/v2/resize%3Afit%3A1400/1%2AxRghwPALr7o-_mpeXwMXjg.png",
        "alt": "Kill Bill subscription analytics",
        "caption": "Daily new subscription trends across plan types",
        "size": "wide",
        "fallbackSrc": "https://killbill.io/wp-content/uploads/2022/09/blog_analytics_reports.jpg"
      },
      {
        "src": "https://killbill.io/wp-content/uploads/2022/09/blog_analytics_reports.jpg",
        "alt": "Kill Bill MRR reporting dashboard",
        "caption": "Recurring revenue and subscription reporting view",
        "size": "regular",
        "fallbackSrc": "https://killbill.io/wp-content/uploads/2022/09/blog_analytics_reports.jpg"
      },
      {
        "src": "https://killbill.io/wp-content/uploads/2022/09/blog_analytics_reports.jpg",
        "alt": "Kill Bill plan catalog",
        "caption": "Existing plans and catalog version management",
        "size": "wide",
        "fallbackSrc": "https://miro.medium.com/v2/resize%3Afit%3A1400/1%2AxRghwPALr7o-_mpeXwMXjg.png"
      }
    ],
    "role": {
      "backend": "Java",
      "frontend": "Ruby on Rails (Kaui admin UI)",
      "database": "MySQL, PostgreSQL"
    }
  },
  {
    "id": "erpnext",
    "title": "ERPNext",
    "date": "ERP",
    "company": "Frappe",
    "liveLink": "https://erpnext.com/",
    "github": "https://github.com/frappe/erpnext",
    "desc": [
      "ERPNext is an open-source ERP built on the Frappe framework. It connects accounting, stock, buying, selling, manufacturing, projects and people operations through a shared business model. This case study focuses on the records that tie those areas together and the practical work required to keep them consistent.",
      "A company does not experience its operations as separate software modules. A purchase order becomes a receipt, a receipt changes stock, a sales order reserves stock and an invoice records the financial result. When each department maintains a separate version of the truth, reconciliation becomes a routine job. An ERP should reduce that gap rather than hide it behind a dashboard."
    ],
    "intro": "ERPNext is an open-source ERP built on the Frappe framework. It connects accounting, stock, buying, selling, manufacturing, projects and people operations through a shared business model. This case study focuses on the records that tie those areas together and the practical work required to keep them consistent.",
    "context": "A company does not experience its operations as separate software modules. A purchase order becomes a receipt, a receipt changes stock, a sales order reserves stock and an invoice records the financial result. When each department maintains a separate version of the truth, reconciliation becomes a routine job. An ERP should reduce that gap rather than hide it behind a dashboard.",
    "approach": "I followed a purchase and sales flow, then checked how the same records appear in stock and accounting. I also looked at the form structure and the way ERPNext uses document types, statuses and linked records. That gave the write-up a practical focus: what a user enters, what the system creates and what another department sees afterward.",
    "sections": [
      {
        "heading": "Documents and linked records",
        "paragraphs": [
          "ERPNext is organized around documents. A quotation, sales order, delivery note, sales invoice, purchase order and purchase receipt each represent a different point in a process. The links between them preserve the history of a transaction. That history matters when someone needs to answer a question months later: why was this quantity delivered, which order requested it and which invoice recorded the sale?",
          "I treated the document chain as the backbone of the case study. A form is not simply a collection of fields. It is a controlled way to create a record with a defined status and a set of relationships. The user should understand which fields are required, which values come from another document and which actions will create a downstream record."
        ]
      },
      {
        "heading": "Stock and warehouse operations",
        "paragraphs": [
          "Inventory has a physical dimension that accounting screens do not. Items move between locations, quantities can be reserved, and a receipt or delivery should reflect what happened in the warehouse. A stock dashboard is useful when it summarizes value and quantity, but an operator also needs the location tree and the movement history behind those totals.",
          "I looked at the difference between a stock balance and a stock transaction. A balance answers how much is available now. A transaction explains why it changed. Both views are necessary. When a discrepancy appears, the user should be able to follow the trail through receipts, transfers, deliveries and adjustments instead of manually comparing spreadsheets."
        ]
      },
      {
        "heading": "Accounting and commercial operations",
        "paragraphs": [
          "Sales and purchasing documents eventually meet the general ledger. The interface needs to preserve the commercial context while exposing the accounting fields that finance staff require. Tax templates, payment terms, cost centers and account heads are not details to be added at the end. They affect how a transaction is recorded and reported.",
          "I paid attention to the point where operational convenience meets financial control. A sales user should not need to understand every ledger setting, but the system must still prevent an incomplete invoice from being treated as final. Role permissions and validation rules should protect the process without forcing every user through the same dense form."
        ]
      },
      {
        "heading": "Frappe conventions and customization",
        "paragraphs": [
          "The Frappe framework gives ERPNext a document-oriented structure and a consistent way to extend business applications. Custom fields, workflows, print formats and scripts can adapt a deployment, but customization should start with a clear reason. Adding a field is easy; maintaining its meaning across reports, imports and integrations is harder.",
          "My review therefore separates configuration from code. A workflow change may be handled with a status transition or permission rule. A new business concept may require a custom DocType. An external integration needs a stable contract and a plan for retries. Keeping those choices distinct makes future maintenance less dependent on undocumented knowledge."
        ]
      },
      {
        "heading": "Testing and outcome",
        "paragraphs": [
          "I would validate ERPNext with end-to-end scenarios: purchase to receipt, sales to delivery, invoice to payment, stock transfer, return and period-end reporting. Each scenario should be run with realistic permissions and sample data. I would also test imports and exports because a system that works only when every record is entered by hand is not ready for a real operation.",
          "This case study documents my technical examination of the platform and its workflows. The main takeaway is the importance of document links: they turn isolated actions into a business process that can be followed and audited.",
          "Imports and integrations deserve the same attention as forms. A company may bring data from an older ERP, a supplier portal or an online store. The imported records need validation, stable identifiers and a clear report of rows that could not be accepted. I would avoid treating a successful file upload as a successful migration. The data should be reconciled against source totals and checked by the people who own each process."
        ]
      }
    ],
    "stack": [
      "ERP",
      "Frappe Framework",
      "Accounting",
      "Inventory",
      "Manufacturing"
    ],
    "img": "https://frappe.io/files/stock.png",
    "link": "/projects/erpnext",
    "primary": "#1f1f23",
    "accentColor": "#f0f4f1",
    "secondary": "#f6f7f8",
    "fillColor": "#d8dcea",
    "menuColor": "#2a3f8f",
    "menuFontColor": "#f0f4f1",
    "fluidColor": "#d7d7d4",
    "images": [
      {
        "src": "https://frappe.io/files/stock.png",
        "alt": "ERPNext accounts dashboard",
        "caption": "Income, expenses and financial reporting overview",
        "size": "wide",
        "fallbackSrc": "https://www.n3xtechs.com/images/solutions/erpnext/dashboard.jpg"
      },
      {
        "src": "https://www.n3xtechs.com/images/solutions/erpnext/dashboard.jpg",
        "alt": "ERPNext stock dashboard",
        "caption": "Warehouse stock value and inventory overview",
        "size": "regular",
        "fallbackSrc": "https://sanskartechnolab.com/assets/sanskar_website/sanskar_website/assets/_astro/gramdharaa-inventory.DcHodpe1.jpg"
      },
      {
        "src": "https://sanskartechnolab.com/assets/sanskar_website/sanskar_website/assets/_astro/gramdharaa-inventory.DcHodpe1.jpg",
        "alt": "ERPNext sales invoice form",
        "caption": "Sales invoice tax configuration and accounting details",
        "size": "wide",
        "fallbackSrc": "https://frappe.io/files/stock.png"
      }
    ],
    "role": {
      "backend": "Python (Frappe Framework)",
      "frontend": "JavaScript, Vue",
      "database": "MariaDB"
    }
  },
  {
    "id": "medusa",
    "title": "Medusa",
    "date": "Commerce backend",
    "company": "Medusa",
    "liveLink": "https://medusajs.com/",
    "github": "https://github.com/medusajs/medusa",
    "desc": [
      "Medusa is a modular commerce platform with a Node.js backend, an admin interface and APIs that can power a separate storefront. It provides the commerce primitives while leaving room for a product team to decide how the customer-facing experience should look. This case study examines the boundary between commerce logic and presentation, with particular attention to the order journey.",
      "A headless store is not a storefront with its header removed. It is a system in which the backend remains responsible for commercial truth while the frontend handles presentation and interaction. Product availability, regional pricing, taxes, discounts, shipping options and payment state must come from the right source. If those responsibilities drift into the browser, the experience may look correct while the order is wrong."
    ],
    "intro": "Medusa is a modular commerce platform with a Node.js backend, an admin interface and APIs that can power a separate storefront. It provides the commerce primitives while leaving room for a product team to decide how the customer-facing experience should look. This case study examines the boundary between commerce logic and presentation, with particular attention to the order journey.",
    "context": "A headless store is not a storefront with its header removed. It is a system in which the backend remains responsible for commercial truth while the frontend handles presentation and interaction. Product availability, regional pricing, taxes, discounts, shipping options and payment state must come from the right source. If those responsibilities drift into the browser, the experience may look correct while the order is wrong.",
    "approach": "I organized the review around products, variants, regions, carts, fulfillment and orders. I looked at the admin as an operational tool for merchants and the API as the contract used by a custom storefront. The goal was to explain how those pieces fit together, not to describe Medusa as a ready-made visual shop.",
    "sections": [
      {
        "heading": "Product data and catalog operations",
        "paragraphs": [
          "The product model has to support more than a title and a price. It can include options, variants, media, categories, collections, tags and availability across sales channels. The admin is where a merchant maintains much of that information, while the storefront reads the data through the API. I focused on the handoff: a product created by an operator should become a predictable object for the frontend to render.",
          "Bulk editing and imports become important as a catalog grows. A merchant may need to update prices, inventory or product attributes across hundreds of records. A useful admin should make those operations efficient without hiding the effect of a change. Validation and clear feedback are especially important when a bulk action partially succeeds."
        ]
      },
      {
        "heading": "Regions, pricing and inventory",
        "paragraphs": [
          "Commerce rules are rarely global. A store may sell in several regions, use different currencies, apply local tax rules and offer different shipping or payment methods. A product's displayed price therefore depends on context. The frontend should not guess that context from a static number; it should request the correct regional data and show the result returned by the backend.",
          "Inventory adds another layer. Stock can exist in multiple locations and be reserved for orders. A product may be visible but unavailable for a particular channel or region. I treated availability as a state that can change between browsing and checkout. The interface should explain what happened if an item becomes unavailable instead of silently changing the cart."
        ]
      },
      {
        "heading": "Cart, checkout and order creation",
        "paragraphs": [
          "The cart is a working object, not a local list of product cards. It needs line items, quantities, pricing, discounts, shipping details and a region. Each change can affect the totals. Checkout then adds customer information, delivery choice and payment session. The order should be created only when the backend has validated the required data and the payment flow has reached the expected state.",
          "I paid particular attention to the boundary between a payment session and a confirmed order. A frontend can show a loading state while a payment provider responds, but it should not claim success based on a button press. The user needs a clear recovery path if the session expires, the payment is rejected or the network drops after the provider has processed the transaction."
        ]
      },
      {
        "heading": "Admin extensibility and custom workflows",
        "paragraphs": [
          "Medusa's modular architecture makes it possible to extend business behaviour without treating the entire platform as one monolithic application. A team can add modules, workflows, subscribers and admin extensions around the commerce core. The important design decision is where a rule belongs. A pricing rule should not be duplicated in a storefront component if it affects every channel. A custom admin widget should expose a real operational need rather than add another panel for its own sake.",
          "I would keep extensions narrow and testable. Each one should have a clear input, output and failure mode. If a workflow calls an external service, retries and idempotency need to be considered. If an admin extension edits data, it should use the same validation and permissions as the rest of the platform. That is how a customization remains part of the product rather than becoming a fragile sidecar."
        ]
      },
      {
        "heading": "What the study demonstrates",
        "paragraphs": [
          "Medusa is a strong reference for composable commerce because it separates the commerce engine from the storefront and makes extension part of the architecture. The trade-off is responsibility: a custom frontend must handle states that a traditional theme might have hidden. That includes loading, empty catalog results, unavailable stock, regional differences and payment recovery.",
          "The page describes my technical review and the way I structured the case study.",
          "The admin and storefront should be treated as separate products that share a commerce model. Merchants need efficient tools for catalog maintenance, order review and inventory operations. Customers need a fast, clear shopping journey. The two interfaces may use different component systems, but they should agree on product identity, price, availability and order status. A mismatch between them is a business problem, not just a visual bug.",
          "For a custom storefront, I would test the same product in more than one region, channel and customer context. I would also check what happens when a merchant edits a product while a customer has the product page open. The interface needs a safe way to refresh or explain a change without silently submitting stale data."
        ]
      }
    ],
    "stack": [
      "Node.js",
      "Headless commerce",
      "REST API",
      "Modules",
      "Order workflows"
    ],
    "img": "https://res.cloudinary.com/dza7lstvk/image/upload/v1673455647/Medusa%20Docs/User%20Guide/Screenshot_2023-01-11_at_6.46.06_PM_sirvel.png",
    "link": "/projects/medusa",
    "primary": "#1f1f23",
    "accentColor": "#f0f4f1",
    "secondary": "#f6f7f8",
    "fillColor": "#d8d8da",
    "menuColor": "#2b2b33",
    "menuFontColor": "#f0f4f1",
    "fluidColor": "#d7d7d4",
    "images": [
      {
        "src": "https://res.cloudinary.com/dza7lstvk/image/upload/v1673455647/Medusa%20Docs/User%20Guide/Screenshot_2023-01-11_at_6.46.06_PM_sirvel.png",
        "alt": "Medusa admin products screen",
        "caption": "Product catalog and commerce administration",
        "size": "wide",
        "fallbackSrc": "https://cdn.hashnode.com/res/hashnode/image/upload/v1662706298471/6v1hYWrgZ.png"
      },
      {
        "src": "https://cdn.hashnode.com/res/hashnode/image/upload/v1662706298471/6v1hYWrgZ.png",
        "alt": "Medusa admin product list",
        "caption": "Product catalog with filters, variants and publication status",
        "size": "regular",
        "fallbackSrc": "https://res.cloudinary.com/dza7lstvk/image/upload/v1673455647/Medusa%20Docs/User%20Guide/Screenshot_2023-01-11_at_6.46.06_PM_sirvel.png"
      }
    ],
    "role": {
      "backend": "TypeScript, Node.js",
      "frontend": "TypeScript, React",
      "database": "PostgreSQL"
    }
  },
  {
    "id": "chatwoot",
    "title": "Chatwoot",
    "date": "Customer support",
    "company": "Chatwoot",
    "liveLink": "https://www.chatwoot.com/",
    "github": "https://github.com/chatwoot/chatwoot",
    "desc": [
      "Chatwoot brings customer conversations from several channels into one support workspace. Agents can work from a shared inbox, see customer context, assign conversations, use private notes and close a thread without losing its history. This case study focuses on the path from a new message to a resolved conversation.",
      "Support software is judged in the middle of a busy shift. An agent may have several conversations open, a colleague may need to take over, and a customer may return through a different channel. If ownership, unread state or conversation history is unclear, the team spends time searching instead of helping. The interface has to keep the important context close without making every conversation look like an alert."
    ],
    "intro": "Chatwoot brings customer conversations from several channels into one support workspace. Agents can work from a shared inbox, see customer context, assign conversations, use private notes and close a thread without losing its history. This case study focuses on the path from a new message to a resolved conversation.",
    "context": "Support software is judged in the middle of a busy shift. An agent may have several conversations open, a colleague may need to take over, and a customer may return through a different channel. If ownership, unread state or conversation history is unclear, the team spends time searching instead of helping. The interface has to keep the important context close without making every conversation look like an alert.",
    "approach": "I reviewed the product from the agent's seat. I followed an incoming conversation through assignment, reply, internal note, status change and resolution. I also looked at the customer panel and the channel context, because an agent needs to know who is speaking and where the message came from before choosing a response.",
    "sections": [
      {
        "heading": "The shared inbox",
        "paragraphs": [
          "The inbox is the operational center of a support team. It groups conversations and gives agents a way to move between assigned, unassigned and team-wide work. The list has to communicate enough to support triage: customer name, last message, time, channel and status. The conversation itself needs a separate reading area so that the agent can follow the thread without losing the queue.",
          "I considered how the interface behaves when the queue is large. Search and filters should narrow the list without making the active scope mysterious. Unread messages need a clear but restrained signal. A conversation that has been assigned to another agent should not continue to look like work that belongs to the current user."
        ]
      },
      {
        "heading": "Conversation ownership and handoff",
        "paragraphs": [
          "Assignment is more than a dropdown. It establishes who is responsible for the next response. Teams may route conversations manually or use automation, but the result should be visible to everyone who can access the inbox. When a conversation changes hands, the new owner needs the same history and customer details as the previous agent.",
          "I paid attention to the handoff moments: reassignment, team changes, snoozing and reopening. A status change should not erase context. A snoozed conversation should return when expected. A reopened thread should be recognizable as a continuation rather than a brand-new request. Those details reduce duplicate replies and make the support process feel continuous to the customer."
        ]
      },
      {
        "heading": "Customer context and internal notes",
        "paragraphs": [
          "A conversation rarely contains the whole customer story. The side panel can provide contact details, previous interactions, company information and custom attributes. That context helps the agent answer without asking the customer to repeat information. It also has to be presented carefully: too many fields make the panel harder to scan, while too few force the agent to open other systems.",
          "Private notes are another important distinction. They allow agents to leave context for colleagues without sending that text to the customer. The interface should make the difference between a public reply and an internal note unmistakable. A small visual ambiguity here can create a serious communication mistake, so the composer deserves deliberate labels and state feedback."
        ]
      },
      {
        "heading": "Channels, automation and integrations",
        "paragraphs": [
          "A shared inbox may combine website chat, email and messaging channels. Each channel has its own constraints, but the agent should not have to relearn the entire interface when switching between them. The system needs to preserve message order, delivery state and any channel-specific information that affects the reply.",
          "Automation can assign conversations, add labels or trigger actions based on rules. It is useful when it removes repetitive work, but it should not become invisible policy. Operators need to understand why a conversation was routed or tagged. I would test rules with overlapping conditions and make sure manual actions remain possible when an automated decision is wrong."
        ]
      },
      {
        "heading": "Quality checks and outcome",
        "paragraphs": [
          "A live support setup should be tested with multiple agents, concurrent replies, reopened conversations, failed message delivery, channel outages and permission boundaries. I would also verify that private notes never appear in the customer transcript and that the history remains intact after reassignment. These are the checks that protect the trust between a support team and the people it serves.",
          "This page is my product and workflow study. The main point is simple: support tools work when ownership, customer context and conversation history stay connected through every handoff.",
          "A useful support workspace also has to respect privacy. Customer details should be visible only to the people who need them, and integrations should not expose message content to unrelated services. I would check role permissions, inbox membership and the handling of attachments. Search is powerful in support, but it should follow the same access rules as the conversation itself."
        ]
      }
    ],
    "stack": [
      "Customer support",
      "Omnichannel inbox",
      "Conversation routing",
      "Automation",
      "Customer context"
    ],
    "img": "https://www.chatwoot.com/images/dashboard/en-light.webp",
    "link": "/projects/chatwoot",
    "primary": "#1f1f23",
    "accentColor": "#f0f4f1",
    "secondary": "#f6f7f8",
    "fillColor": "#d5e2ee",
    "menuColor": "#1763a6",
    "menuFontColor": "#f0f4f1",
    "fluidColor": "#d7d7d4",
    "images": [
      {
        "src": "https://www.chatwoot.com/images/dashboard/en-light.webp",
        "alt": "Chatwoot shared inbox",
        "caption": "Customer conversation and agent workspace",
        "size": "wide",
        "fallbackSrc": "https://www.chatwoot.com/images/dashboard-dark.webp"
      },
      {
        "src": "https://www.chatwoot.com/images/dashboard-dark.webp",
        "alt": "Chatwoot conversation details",
        "caption": "Conversation thread and customer context panel",
        "size": "regular",
        "fallbackSrc": "https://user-images.githubusercontent.com/523335/149326143-0a338700-0e6a-4a39-9c4b-3c157f646b23.png"
      },
      {
        "src": "https://user-images.githubusercontent.com/523335/149326143-0a338700-0e6a-4a39-9c4b-3c157f646b23.png",
        "alt": "Chatwoot conversation workspace",
        "caption": "Conversation thread, private note and customer profile",
        "size": "wide",
        "fallbackSrc": "https://www.chatwoot.com/images/dashboard/en-light.webp"
      }
    ],
    "role": {
      "backend": "Ruby on Rails",
      "frontend": "JavaScript, Vue",
      "database": "PostgreSQL, Redis"
    }
  },
  {
    "id": "twenty",
    "title": "Twenty",
    "date": "CRM",
    "company": "Twenty",
    "liveLink": "https://twenty.com/",
    "github": "https://github.com/twentyhq/twenty",
    "desc": [
      "Twenty is an open-source CRM designed around a flexible data model and a modern workspace interface. It gives teams a place to manage people, companies, opportunities, tasks and the relationships between them. This case study looks at the structure behind a CRM record and how that structure supports everyday sales work.",
      "A CRM becomes difficult when customer information is scattered across tables, inboxes and personal notes. The point of a shared system is to preserve relationships: a person belongs to a company, a company can have several opportunities, and each opportunity has activity and ownership. The interface has to make those connections easy to follow without forcing the user to open five pages for one answer."
    ],
    "intro": "Twenty is an open-source CRM designed around a flexible data model and a modern workspace interface. It gives teams a place to manage people, companies, opportunities, tasks and the relationships between them. This case study looks at the structure behind a CRM record and how that structure supports everyday sales work.",
    "context": "A CRM becomes difficult when customer information is scattered across tables, inboxes and personal notes. The point of a shared system is to preserve relationships: a person belongs to a company, a company can have several opportunities, and each opportunity has activity and ownership. The interface has to make those connections easy to follow without forcing the user to open five pages for one answer.",
    "approach": "I approached Twenty through the records a sales team touches most often. I looked at the company and people views, the opportunity pipeline, task activity and the ways users can shape the workspace. I paid particular attention to the balance between a familiar table and the more visual kanban view.",
    "sections": [
      {
        "heading": "The CRM data model",
        "paragraphs": [
          "Companies, people and opportunities form the center of a basic sales workspace. They are related records, not independent address-book entries. A company may have several contacts and several active opportunities. A contact may be involved in more than one conversation or deal. The CRM should preserve those links so that a user can move from a person to the organization and then to the current commercial context.",
          "Custom objects and fields make a CRM adaptable, but they also require discipline. A team should decide what a field means, who owns it and whether it belongs on a company, person or opportunity. If every department adds its own variation, reporting becomes unreliable. I treated data modeling as a product decision rather than a settings exercise."
        ]
      },
      {
        "heading": "Tables, views and kanban",
        "paragraphs": [
          "A table is effective when a team needs to compare many records at once. Columns, filters, sorting and saved views make the table fit a specific task. A kanban board is better for understanding the movement of opportunities through a pipeline. Neither view should create a separate version of the data. Changing a stage in the board should be reflected in the table, and editing a field in the table should update the record everywhere.",
          "I looked at the small interface details that make these views practical: visible filters, clear sort state, useful empty states and a reliable way to add a record. Bulk actions need confirmation when they affect many records. Keyboard navigation and quick search are valuable, but they should complement a readable interface rather than replace it."
        ]
      },
      {
        "heading": "Activity and follow-up",
        "paragraphs": [
          "A CRM is not only a database of current facts. It also records what the team has done and what needs to happen next. Tasks, notes, emails and calendar events help preserve the story around a relationship. Without that timeline, a new account owner may see the latest stage but have no idea why the opportunity reached it.",
          "I considered how follow-up work should be connected to the record it concerns. A task should have an owner and a due date. A note should remain attached to the relevant company, person or opportunity. Overdue work should be visible without overwhelming the rest of the workspace. The best reminder is specific enough to prompt action and quiet enough not to become background noise."
        ]
      },
      {
        "heading": "Permissions and customization",
        "paragraphs": [
          "Custom fields are only useful when access is controlled. A CRM can contain sensitive commercial information, so teams need to decide who can view, edit, export or delete records. The permission model should match the organization's structure and be tested with real roles. A user interface that hides a button is not a substitute for server-side authorization.",
          "I would test customization from both sides: an administrator creating a field or view, and an ordinary user working with the result. The custom element should feel native, appear in the right places and behave consistently in search, filters and exports. This is where a flexible platform earns its value: not by allowing endless configuration, but by keeping a configured workspace coherent."
        ]
      },
      {
        "heading": "What I took from the platform",
        "paragraphs": [
          "Twenty is a useful reference for building a CRM that can evolve with the team using it. Its most important design problem is keeping the data model flexible without making everyday work complicated. Clear relationships, predictable views and a useful activity history do more for a sales team than a long list of optional fields.",
          "This case study records my examination of its workflows and product structure.",
          "A CRM also needs a clean path for bringing data in and taking it out. Imports should map columns clearly and report duplicates or invalid values. Exports should respect permissions and make the selected scope obvious. If the organization later changes its data model, it should be possible to migrate records without losing the links that make the CRM useful. I would include those operations in any serious evaluation."
        ]
      }
    ],
    "stack": [
      "CRM",
      "Relational data",
      "Sales pipeline",
      "Custom objects",
      "Workspace UI"
    ],
    "img": "https://twenty.com/images/releases/0.4/0.4-multi-workspace.webp",
    "link": "/projects/twenty",
    "primary": "#1f1f23",
    "accentColor": "#f0f4f1",
    "secondary": "#f6f7f8",
    "fillColor": "#dcdbe1",
    "menuColor": "#3d3a5c",
    "menuFontColor": "#f0f4f1",
    "fluidColor": "#d7d7d4",
    "images": [
      {
        "src": "https://twenty.com/images/releases/0.4/0.4-multi-workspace.webp",
        "alt": "Twenty opportunity kanban",
        "caption": "Sales opportunities grouped by pipeline stage",
        "size": "wide",
        "fallbackSrc": "https://static-docs.nocobase.com/Twenty-tqe8g2.png"
      },
      {
        "src": "https://static-docs.nocobase.com/Twenty-tqe8g2.png",
        "alt": "Twenty company records table",
        "caption": "Company data, owners and account attributes",
        "size": "regular",
        "fallbackSrc": "https://i.vimeocdn.com/video/1823012592-d1d0726579090fcc29b17552cdbfd811add19374216ce236ff040e03679e4e41-d?f=webp"
      },
      {
        "src": "https://i.vimeocdn.com/video/1823012592-d1d0726579090fcc29b17552cdbfd811add19374216ce236ff040e03679e4e41-d?f=webp",
        "alt": "Twenty opportunity kanban",
        "caption": "Pipeline stages, deal cards and account context",
        "size": "wide",
        "fallbackSrc": "https://twenty.com/images/releases/0.4/0.4-multi-workspace.webp"
      }
    ],
    "role": {
      "backend": "TypeScript, NestJS, GraphQL",
      "frontend": "TypeScript, React",
      "database": "PostgreSQL"
    }
  },
  {
    "id": "dify",
    "title": "Dify",
    "date": "AI platform",
    "company": "LangGenius",
    "liveLink": "https://dify.ai/",
    "github": "https://github.com/langgenius/dify",
    "desc": [
      "Dify is a platform for building applications around language models, workflows and knowledge retrieval. Its visual canvas makes it possible to connect input, model, retrieval, branching and output steps into a process that can be inspected and adjusted. This case study looks at the workflow as an application, not as a single prompt sent to a model.",
      "A model response is only as useful as the context and constraints around it. A production AI feature needs to know what input it accepts, which sources it can use, how it handles missing information and what happens when a model or external service fails. If those decisions remain hidden in one large prompt, the system becomes difficult to test and maintain."
    ],
    "intro": "Dify is a platform for building applications around language models, workflows and knowledge retrieval. Its visual canvas makes it possible to connect input, model, retrieval, branching and output steps into a process that can be inspected and adjusted. This case study looks at the workflow as an application, not as a single prompt sent to a model.",
    "context": "A model response is only as useful as the context and constraints around it. A production AI feature needs to know what input it accepts, which sources it can use, how it handles missing information and what happens when a model or external service fails. If those decisions remain hidden in one large prompt, the system becomes difficult to test and maintain.",
    "approach": "I reviewed Dify by breaking a workflow into stages: collect input, retrieve relevant knowledge, prepare context, call a model, validate or transform the response and return a result. I also considered the operator's view: how a workflow is edited, tested, published and monitored after it has been connected to an application.",
    "sections": [
      {
        "heading": "A workflow is more than a prompt",
        "paragraphs": [
          "The canvas represents a sequence of decisions. A start node defines the incoming data. A retrieval node can search a knowledge base. A model node receives the prepared context and produces an output. Conditions can route different inputs through different paths, while code or HTTP nodes can handle work that does not belong inside the language model. This structure makes the process easier to reason about than a single prompt with hidden assumptions.",
          "I paid attention to the contract between nodes. Each step should have an explicit input and output. Variable names need to remain understandable as the workflow grows. A downstream node should not depend on an accidental formatting choice made several steps earlier. When a node fails, the operator should be able to identify the stage and inspect enough information to understand the failure without exposing secrets or private user data."
        ]
      },
      {
        "heading": "Knowledge retrieval and source quality",
        "paragraphs": [
          "Retrieval-augmented generation adds a source of context outside the model's training. Documents are ingested, split into chunks, indexed and searched when a user asks a question. The quality of the final answer depends on the source material, chunking strategy, retrieval settings and the way the retrieved passages are passed into the model.",
          "I would test retrieval with questions that should be answerable, questions that should return no useful result and questions that contain misleading wording. The system should not invent an answer when the knowledge base is silent. It should also preserve enough source information for the application to show where a claim came from. That is a product requirement, not a nice extra for the documentation page."
        ]
      },
      {
        "heading": "Model calls and output handling",
        "paragraphs": [
          "A model node needs more than a model name. Temperature, token limits, system instructions, variables and output format all affect the result. A workflow should make those choices visible and keep them close to the task they control. If the output is consumed by another system, it should be validated before it is treated as structured data.",
          "I considered how the workflow should react to incomplete or malformed output. A model can return a plausible paragraph when the next step expects JSON. A provider can time out. A response can exceed the allowed length. The application needs a defined recovery path for each case. Retrying blindly can increase cost or repeat an external action, so retries should be limited and safe."
        ]
      },
      {
        "heading": "Evaluation, observability and release",
        "paragraphs": [
          "A workflow that works once in the editor is not necessarily ready for users. It needs a small evaluation set that covers ordinary inputs, difficult inputs and known failure cases. Changes to prompts, retrieval settings or models should be compared against that set. Otherwise a revision that improves one example may quietly make several other examples worse.",
          "Monitoring should answer practical questions: which step is slow, how often a workflow fails, which model was used, how much context was retrieved and whether users are getting useful results. Sensitive content should be handled according to the application's privacy requirements. The operator needs enough information to debug the workflow without turning logs into a second copy of every conversation."
        ]
      },
      {
        "heading": "The value of a visual builder",
        "paragraphs": [
          "A visual builder is useful when it exposes the real structure of an application. It helps a developer see where data enters, where decisions happen and where external services are involved. It becomes less useful when the canvas is only a decorative diagram around an opaque prompt. I treated Dify's node model as the central subject of the review.",
          "This page documents my technical review of workflow design and AI application concerns.",
          "A knowledge base needs a maintenance process as well as an ingestion process. Documents change, old material becomes inaccurate and duplicate content can compete in retrieval. I would record when a source was added, who owns it and when it should be reviewed. If the application uses citations, the source identifiers should remain stable enough for a user to open the relevant document or passage."
        ]
      }
    ],
    "stack": [
      "LLM workflows",
      "RAG",
      "Knowledge base",
      "Model APIs",
      "Evaluation"
    ],
    "img": "https://framerusercontent.com/images/Mc8ixtdJwsml2si9BLEG2qY99M.png?height=1838&scale-down-to=2048&width=2940",
    "link": "/projects/dify",
    "primary": "#1f1f23",
    "accentColor": "#f0f4f1",
    "secondary": "#f6f7f8",
    "fillColor": "#d7dbef",
    "menuColor": "#2438a8",
    "menuFontColor": "#f0f4f1",
    "fluidColor": "#d7d7d4",
    "images": [
      {
        "src": "https://framerusercontent.com/images/Mc8ixtdJwsml2si9BLEG2qY99M.png?height=1838&scale-down-to=2048&width=2940",
        "alt": "Dify workflow canvas",
        "caption": "Start, retrieval and language model nodes in a workflow",
        "size": "wide",
        "fallbackSrc": "https://assets-docs.dify.ai/dify-enterprise-mintlify/en/guides/workflow/node/5aefed96962bd994f8f05bac96b11e22.png"
      },
      {
        "src": "https://assets-docs.dify.ai/dify-enterprise-mintlify/en/guides/workflow/node/5aefed96962bd994f8f05bac96b11e22.png",
        "alt": "Dify knowledge retrieval configuration",
        "caption": "Knowledge base retrieval settings and connected nodes",
        "size": "regular",
        "fallbackSrc": "https://assets-docs.dify.ai/2025/03/bd43305d49cc1511683b4a098c8f6e5a.png"
      },
      {
        "src": "https://assets-docs.dify.ai/2025/03/bd43305d49cc1511683b4a098c8f6e5a.png",
        "alt": "Dify workflow editor",
        "caption": "Visual workflow with retrieval, model and output nodes",
        "size": "wide",
        "fallbackSrc": "https://framerusercontent.com/images/Mc8ixtdJwsml2si9BLEG2qY99M.png?height=1838&scale-down-to=2048&width=2940"
      }
    ],
    "role": {
      "backend": "Python, Flask",
      "frontend": "TypeScript, React",
      "database": "PostgreSQL, Redis"
    }
  }
];

export default projects;
