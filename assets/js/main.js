/* ============================================================
   SA References — Main JavaScript
   ============================================================ */

/* 1. Theme Toggle
   ============================================================ */
const THEME_KEY = 'sa-refs-theme';

function getPreferredTheme() {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) return stored;
  } catch { /* Storage may be disabled. */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem(THEME_KEY, theme); } catch { /* Keep the in-page choice. */ }
  if (window.mermaid) initMermaidDiagrams();
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
}

document.documentElement.dataset.theme = getPreferredTheme();

/* 2. Mobile Sidebar
   ============================================================ */
function initSidebar() {
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  if (!hamburger || !sidebar) return;

  function setOpen(open) {
    sidebar.classList.toggle('open', open);
    overlay?.classList.toggle('visible', open);
    hamburger.setAttribute('aria-expanded', String(open));
    if (open) {
      const target = sidebar.querySelector('.sidebar__link.active') || sidebar.querySelector('a');
      target?.focus({ preventScroll: true });
    }
  }

  hamburger.addEventListener('click', () => setOpen(!sidebar.classList.contains('open')));
  overlay?.addEventListener('click', () => {
    setOpen(false);
    hamburger.focus();
  });
  window.matchMedia('(max-width: 900px)').addEventListener('change', () => setOpen(false));
  document.addEventListener('focusin', event => {
    if (sidebar.classList.contains('open') && event.target !== hamburger && !sidebar.contains(event.target)) {
      setOpen(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
      setOpen(false);
      hamburger.focus();
    }
  });
  sidebar.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
}

/* 3. Active Sidebar Link
   ============================================================ */
function linkDirectory(href) {
  const path = new URL(href, window.location.href).pathname
    .replace(/\/index\.html$/, '')
    .replace(/\/$/, '');
  return path;
}

function highlightActiveSidebarLink() {
  const currentPath = linkDirectory(window.location.href);
  const links = Array.from(document.querySelectorAll('.sidebar__link'));
  let matched = null;
  let bestLen = 0;

  links.forEach(link => {
    link.classList.remove('active');
    link.removeAttribute('aria-current');
    const href = link.getAttribute('href');
    if (!href) return;
    const linkPath = linkDirectory(href);
    if (linkPath === currentPath) {
      matched = link;
      bestLen = Infinity;
      return;
    }
    if (!linkPath || bestLen === Infinity) return;
    if (currentPath.startsWith(linkPath + '/') && linkPath.length > bestLen) {
      bestLen = linkPath.length;
      matched = link;
    }
  });

  if (!matched) return;
  matched.classList.add('active');
  matched.setAttribute('aria-current', linkDirectory(matched.href) === currentPath ? 'page' : 'location');
  const sidebar = matched.closest('.sidebar');
  if (sidebar && matched.offsetTop > sidebar.clientHeight - matched.offsetHeight) {
    sidebar.scrollTop = matched.offsetTop - sidebar.clientHeight / 2;
  }
}

/* 4. Reading Progress Bar
   ============================================================ */
function initReadingProgress() {
  const bar = document.getElementById('readingProgress');
  if (!bar) return;
  bar.setAttribute('role', 'progressbar');
  bar.setAttribute('aria-label', 'Reading progress');
  bar.setAttribute('aria-valuemin', '0');
  bar.setAttribute('aria-valuemax', '100');

  function updateProgress() {
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const pct = docHeight <= 0 ? 0 : Math.max(0, Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
    bar.style.width = pct + '%';
    bar.setAttribute('aria-valuenow', String(pct));
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
}

/* 5. Table of Contents — Active Highlight
   ============================================================ */
function initTocHighlight() {
  const toc = document.querySelector('.toc__list');
  if (!toc) return;

  const sections = Array.from(toc.querySelectorAll('a[href^="#"]'), link => ({
    link, heading: document.getElementById(link.hash.slice(1)),
  })).filter(section => section.heading);
  const header = document.querySelector('.topnav');
  let active;
  function update() {
    const threshold = (header?.offsetHeight || 0) + 32;
    const current = sections.findLast(({ heading }) => heading.getBoundingClientRect().top <= threshold)?.link;
    if (active === current) return;
    active?.classList.remove('active');
    active?.removeAttribute('aria-current');
    current?.classList.add('active');
    current?.setAttribute('aria-current', 'location');
    active = current;
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* 6. Search
   ============================================================ */
// BEGIN SEARCH_INDEX (generated by scripts/build_search_index.py)
const SEARCH_INDEX = [
  // AI & ML Systems
  { title: "AI Guardrails", path: "ai-ml/ai-guardrails.html", section: "AI & ML Systems", description: "AI guardrails are deliberate controls around model calls that limit what may enter a prompt, what may leave as a reply, and which side effects require a human gate." },
  { title: "AI Observability", path: "ai-ml/ai-observability.html", section: "AI & ML Systems", description: "AI observability is telemetry purpose-built for models: traces across retrieval and generation, versioned prompts and model IDs, quality and safety eval signals, cost and latency per feature \u2014 not just whether CPUs are busy." },
  { title: "Feature Stores \u2013 System Design Practices", path: "ai-ml/feature-stores.html", section: "AI & ML Systems", description: "A feature store is a governed platform for machine-learning features: named, versioned computations over operational and analytical data that training and serving both consume from the same definition." },
  { title: "LLM Architecture \u2013 System Design Practices", path: "ai-ml/llm-architecture.html", section: "AI & ML Systems", description: "LLM architecture is how you run transformer language models in production: tokenize prompts, run prefill and decode phases, manage the growing key-value (KV) cache, and stream tokens back to clients." },
  { title: "ML System Architecture", path: "ai-ml/ml-system-architecture.html", section: "AI & ML Systems", description: "ML system architecture maps machine learning work into explicit layers\u2014data and features, training, registry, serving, and monitoring\u2014so models ship as versioned products with owners and SLOs, not ad hoc notebooks on a shared drive." },
  { title: "ML System Design \u2013 System Design Practices", path: "ai-ml/ml-system-design.html", section: "AI & ML Systems", description: "Product ranking for an e-commerce catalog is a production ML system, not a single model file." },
  { title: "MLOps \u2013 System Design Practices", path: "ai-ml/mlops.html", section: "AI & ML Systems", description: "MLOps applies DevOps discipline to the full machine-learning lifecycle: versioned data and code, automated training and evaluation, staged promotion to serving, production monitoring, and retraining triggers \u2014 treating each hop as a repr\u2026" },
  { title: "Model Monitoring \u2013 System Design Practices", path: "ai-ml/model-monitoring.html", section: "AI & ML Systems", description: "Model monitoring observes production ML beyond CPU graphs: it tracks whether inputs, outputs, and delayed labels still match what the model was trained to handle." },
  { title: "Model Serving \u2013 System Design Practices", path: "ai-ml/model-serving.html", section: "AI & ML Systems", description: "Model serving at an e-commerce retailer is how the Catalog search ranking model reaches shoppers." },
  { title: "Model Training at Scale", path: "ai-ml/model-training-pipelines.html", section: "AI & ML Systems", description: "A model training pipeline is a declarative, repeatable workflow that snapshots labeled data, prepares features, trains, evaluates, and registers artifacts when quality gates pass\u2014each step caching outputs so experiments do not recompute\u2026" },
  { title: "Prompt Engineering", path: "ai-ml/prompt-engineering.html", section: "AI & ML Systems", description: "Prompt engineering is how teams turn brittle chat strings into versioned templates, typed variables, and measured behavior before production." },
  { title: "RAG Architecture \u2013 System Design Practices", path: "ai-ml/rag-architecture.html", section: "AI & ML Systems", description: "Retrieval-augmented generation (RAG) answers questions by retrieving relevant passages from an indexed corpus and conditioning the LLM on that evidence at inference time." },
  { title: "Training Pipelines \u2013 System Design Practices", path: "ai-ml/training-pipelines.html", section: "AI & ML Systems", description: "At a ride-hailing product, a training pipeline is the automated DAG that turns historical trip and demand signals into a versioned zone-level demand-forecast model \u2014 the same way CI/CD turns commits into deployable artifacts." },
  { title: "Vector Databases \u2013 System Design Practices", path: "ai-ml/vector-databases.html", section: "AI & ML Systems", description: "A vector database stores embedding vectors and answers approximate nearest neighbor (ANN) queries: given a query embedding, return the IDs whose vectors are closest in cosine or dot-product space." },
  // Anti-Patterns
  { title: "Big Ball of Mud \u2013 System Design Practices", path: "anti-patterns/big-ball-of-mud.html", section: "Anti-Patterns", description: "A Big Ball of Mud is a system with no enforceable structure: modules call modules in every direction, domain rules live wherever the last sprint left them, and the only way to predict behavior is to trace code by hand." },
  { title: "Chatty I/O", path: "anti-patterns/chatty-io.html", section: "Anti-Patterns", description: "Chatty I/O is a performance anti-pattern where code issues many fine-grained reads or remote calls inside a loop instead of batching or joining up front." },
  { title: "Chatty Services", path: "anti-patterns/chatty-services.html", section: "Anti-Patterns", description: "Chatty services exchange many fine-grained synchronous RPCs for one user action." },
  { title: "Distributed Monolith \u2013 System Design Practices", path: "anti-patterns/distributed-monolith.html", section: "Anti-Patterns", description: "A distributed monolith is a microservices layout that keeps monolith coupling but adds network hops." },
  { title: "God Object / God Service \u2013 System Design Practices", path: "anti-patterns/god-object.html", section: "Anti-Patterns", description: "A god object (or god class) is a type that knows too much and does too much: its public surface spans unrelated capabilities, it reaches into other modules\u2019 data, and most features route through it." },
  { title: "God Service", path: "anti-patterns/god-service.html", section: "Anti-Patterns", description: "A god service is a deployable that owns more business capabilities than one team can evolve on its own schedule." },
  { title: "Golden Hammer \u2013 System Design Practices", path: "anti-patterns/golden-hammer.html", section: "Anti-Patterns", description: "Golden Hammer is the habit of solving every new problem with a tool the team already trusts, even when the problem\u2019s shape does not fit that tool." },
  { title: "Leaky Abstractions", path: "anti-patterns/leaky-abstractions.html", section: "Anti-Patterns", description: "A leaky abstraction sells a simple surface while hiding mechanics callers must still understand to stay correct." },
  { title: "Magic Pushbutton \u2013 System Design Practices", path: "anti-patterns/magic-pushbutton.html", section: "Anti-Patterns", description: "Magic Pushbutton is the belief that a product, platform, or vendor feature can replace disciplined workflow design." },
  { title: "Premature Optimization \u2013 System Design Practices", path: "anti-patterns/premature-optimization.html", section: "Anti-Patterns", description: "Premature optimization is spending engineering effort on speed or scale before evidence shows where time and money actually go." },
  { title: "Resume-Driven Development \u2013 System Design Practices", path: "anti-patterns/resume-driven-development.html", section: "Anti-Patterns", description: "Resume-driven development (RDD) is choosing technology to pad individual credentials instead of matching system requirements." },
  { title: "Shared Database", path: "anti-patterns/shared-database.html", section: "Anti-Patterns", description: "The shared database anti-pattern lets multiple services read and write the same tables as if they were one application." },
  { title: "Tight Coupling", path: "anti-patterns/tight-coupling.html", section: "Anti-Patterns", description: "Tight coupling means a change in one module forces coordinated changes in others \u2014 at compile time, deploy time, or runtime." },
  { title: "Vendor Lock-in \u2013 System Design Practices", path: "anti-patterns/vendor-lock-in.html", section: "Anti-Patterns", description: "Vendor lock-in is dependency deep enough that leaving a supplier becomes economically or technically prohibitive." },
  // API & Interface Design
  { title: "API Authentication", path: "api-design/api-authentication.html", section: "API & Interface Design", description: "API authentication is how a resource server decides which principal\u2014human user, OAuth client, service account, or device\u2014is calling before it runs business logic." },
  { title: "API Authorization", path: "api-design/api-authorization.html", section: "API & Interface Design", description: "API authorization decides whether an authenticated principal may perform an action on a specific resource." },
  { title: "API Gateway", path: "api-design/api-gateway.html", section: "API & Interface Design", description: "An API gateway is the controlled entry point for north-south API traffic." },
  { title: "API Pagination", path: "api-design/api-pagination.html", section: "API & Interface Design", description: "API pagination splits large collections into fixed-size pages so list endpoints return bounded payloads." },
  { title: "API Rate Limiting", path: "api-design/api-rate-limiting.html", section: "API & Interface Design", description: "API rate limiting caps how many requests a client may send in a time window, protecting upstream capacity, enforcing commercial tiers, and slowing abuse." },
  { title: "API Versioning", path: "api-design/api-versioning.html", section: "API & Interface Design", description: "API versioning is how you evolve an HTTP API\u2019s contract without stranding existing clients." },
  { title: "Backend for Frontend (BFF)", path: "api-design/backend-for-frontend.html", section: "API & Interface Design", description: "The Backend for Frontend (BFF) pattern gives each major client experience its own backend service that shapes data and protocols for that UI." },
  { title: "Contract Testing", path: "api-design/contract-testing.html", section: "API & Interface Design", description: "Contract testing checks that an API provider\u2019s behaviour matches what its consumers rely on, without standing up every dependent service in one integration environment." },
  { title: "API Filtering and Sorting", path: "api-design/filtering-sorting.html", section: "API & Interface Design", description: "API filtering and sorting are conventions for narrowing and ordering collection responses over HTTP\u2014typically query parameters on GET /resources." },
  { title: "GraphQL", path: "api-design/graphql.html", section: "API & Interface Design", description: "GraphQL is a query language for APIs and a runtime that executes those queries against a type system." },
  { title: "gRPC", path: "api-design/grpc.html", section: "API & Interface Design", description: "gRPC is a high-performance remote procedure call (RPC) framework: you define a service and messages in a .proto file, run the Protocol Buffers compiler to generate typed stubs, and exchange binary Protobuf payloads over HTTP/2 (multiplex\u2026" },
  { title: "HATEOAS", path: "api-design/hateoas.html", section: "API & Interface Design", description: "HATEOAS (Hypermedia as the Engine of Application State) is a REST constraint: the server tells the client which transitions are available by embedding links (and sometimes action metadata) in representations, so the client starts from a\u2026" },
  { title: "OpenAPI Specification", path: "api-design/openapi.html", section: "API & Interface Design", description: "The OpenAPI Specification (OAS; formerly Swagger) is a vendor-neutral, machine-readable format\u2014YAML or JSON\u2014for describing HTTP APIs." },
  { title: "REST API Design", path: "api-design/rest-api-design.html", section: "API & Interface Design", description: "REST API design is the practice of exposing domain resources over HTTP using a uniform interface: nouns in URIs, semantics in methods and status codes, and state carried in representations (usually JSON) rather than on the server between\u2026" },
  // Architecture Styles
  { title: "Clean Architecture", path: "architecture-styles/clean-architecture.html", section: "Architecture Styles", description: "Clean Architecture organizes code as concentric rings so business rules sit at the center and every outer layer depends inward." },
  { title: "CQRS Pattern", path: "architecture-styles/cqrs.html", section: "Architecture Styles", description: "CQRS (Command Query Responsibility Segregation) splits commands that change state from queries that return data, often with separate models and stores for each side." },
  { title: "Data Mesh Architecture", path: "architecture-styles/data-mesh.html", section: "Architecture Styles", description: "Data Mesh is a sociotechnical approach to analytics where each business domain owns the data it produces and publishes that data as a discoverable data product with documented interfaces." },
  { title: "Event-Driven Architecture", path: "architecture-styles/event-driven-architecture.html", section: "Architecture Styles", description: "In event-driven architecture (EDA), a service publishes a domain event when something meaningful happens instead of calling the next service synchronously and waiting." },
  { title: "Event Sourcing", path: "architecture-styles/event-sourcing.html", section: "Architecture Styles", description: "In event sourcing, the system of record is an append-only log of domain events, not a row that gets overwritten in place." },
  { title: "Hexagonal Architecture (Ports & Adapters)", path: "architecture-styles/hexagonal-architecture.html", section: "Architecture Styles", description: "The domain interacts with the outside world only through well-defined interfaces called ports." },
  { title: "Microservices Architecture", path: "architecture-styles/microservices.html", section: "Architecture Styles", description: "Microservices are independently deployable services, each owning its data and exposing a narrow business capability over the network." },
  { title: "Modular Monolith", path: "architecture-styles/modular-monolith.html", section: "Architecture Styles", description: "A modular monolith is still one deployable, but internal modules behave like miniature services: each exposes a public API, owns its data, and hides implementation details." },
  { title: "Monolith Architecture", path: "architecture-styles/monolith.html", section: "Architecture Styles", description: "A monolith is one deployable application: every module runs in the same process and typically talks to one primary database through shared connection pools." },
  { title: "Onion Architecture", path: "architecture-styles/onion-architecture.html", section: "Architecture Styles", description: "Onion Architecture is Jeffrey Palermo\u2019s domain-centric layering model: dependencies point inward toward the Domain Model at the center, with Domain Services, Application Services, and Infrastructure as outward rings." },
  { title: "Peer-to-Peer Systems", path: "architecture-styles/peer-to-peer.html", section: "Architecture Styles", description: "Peer-to-peer (P2P) systems treat every participant as both client and server." },
  { title: "Serverless Architecture", path: "architecture-styles/serverless.html", section: "Architecture Styles", description: "Serverless architecture runs your code on managed, event-triggered compute instead of servers you size and patch yourself." },
  { title: "Service-Oriented Architecture (SOA)", path: "architecture-styles/soa.html", section: "Architecture Styles", description: "Service-Oriented Architecture (SOA) exposes coarse-grained business capabilities as network services, often integrated through an Enterprise Service Bus (ESB) that routes, transforms, and bridges protocols." },
  { title: "Space-Based Architecture", path: "architecture-styles/space-based-architecture.html", section: "Architecture Styles", description: "Space-Based Architecture (SBA) \u2014 also called tuple-space or cloud architecture \u2014 removes the central database from the synchronous request path." },
  // Big Data & Analytics
  { title: "Batch Processing", path: "big-data/batch-processing.html", section: "Big Data & Analytics", description: "Batch processing is data computation that runs over a bounded input\u2014files, table partitions, or a time window\u2014on a schedule or on demand, then finishes." },
  { title: "BI & Reporting", path: "big-data/bi-reporting.html", section: "Big Data & Analytics", description: "BI and reporting architecture is how curated analytical data reaches business consumers through dashboards, scheduled reports, exports, and embedded analytics." },
  { title: "Data Governance for Analytics", path: "big-data/data-governance-for-analytics.html", section: "Big Data & Analytics", description: "Data governance for analytics is the operating model and tooling that make shared warehouses and lakehouses trustworthy: every dataset has an owner, sensitivity is classified, access is enforced at the engine, lineage is knowable, and qu\u2026" },
  { title: "Data Pipeline Patterns", path: "big-data/data-pipeline-patterns.html", section: "Big Data & Analytics", description: "Data pipeline patterns are reusable design choices for moving and refining data at scale: layered lakehouse layouts (medallion bronze, silver, gold), idempotent writes, incremental processing with checkpoints, orchestration, and quality\u2026" },
  { title: "Data Pipeline Design", path: "big-data/data-pipelines.html", section: "Big Data & Analytics", description: "A data pipeline is the end-to-end path that moves data from source systems through ingestion, validation, transformation, and publication to downstream consumers." },
  { title: "Data Quality", path: "big-data/data-quality.html", section: "Big Data & Analytics", description: "Data quality is the practice of measuring and enforcing whether analytical datasets meet agreed standards for accuracy, completeness, timeliness, validity, and consistency before and after they reach consumers." },
  { title: "Feature Stores", path: "big-data/feature-stores.html", section: "Big Data & Analytics", description: "A feature store is the data-platform layer between lakehouse or warehouse tables and ML workloads." },
  { title: "Kappa Architecture", path: "big-data/kappa-architecture.html", section: "Big Data & Analytics", description: "Kappa Architecture is a stream-first design for analytical and operational data products: one processing codebase reads an immutable event log, maintains serving views for live queries, and replays the same log when logic or schemas change." },
  { title: "Lakehouse Governance", path: "big-data/lakehouse-governance.html", section: "Big Data & Analytics", description: "Lakehouse governance is the set of policies, catalogs, and controls that make tabular data on object storage as discoverable, secure, and auditable as warehouse tables." },
  { title: "Lambda Architecture", path: "big-data/lambda-architecture.html", section: "Big Data & Analytics", description: "Lambda architecture is a big-data pattern, popularized by Nathan Marz, that answers queries by combining three layers: an immutable master dataset of raw events, a batch layer that periodically recomputes complete views from that history\u2026" },
  { title: "ML Feature Engineering", path: "big-data/ml-feature-engineering.html", section: "Big Data & Analytics", description: "ML feature engineering on a data platform is the work of turning curated warehouse and stream data into stable, entity-keyed signals models can train on and score with at runtime." },
  { title: "Real-Time Analytics", path: "big-data/real-time-analytics.html", section: "Big Data & Analytics", description: "Real-time analytics (often implemented as real-time OLAP) is the practice of serving interactive aggregates and filters over fresh event data with sub-second query latency at high concurrency." },
  { title: "Apache Spark Architecture", path: "big-data/spark-architecture.html", section: "Big Data & Analytics", description: "Apache Spark is a distributed analytics engine that runs user programs as a directed acyclic graph (DAG) of stages across a cluster." },
  { title: "Stream Processing", path: "big-data/stream-processing.html", section: "Big Data & Analytics", description: "Stream processing is continuous computation over an unbounded sequence of events: each record arrives in order (per partition), operators update derived state or emit results, and the job keeps running until you stop it." },
  // Cloud Architecture
  { title: "Active-Active Architecture", path: "cloud/active-active.html", section: "Cloud Architecture", description: "An active-active architecture serves production traffic from two or more regions (or sites) at the same time." },
  { title: "Active-Passive Architecture", path: "cloud/active-passive.html", section: "Cloud Architecture", description: "Active-passive (primary/standby) routes production traffic through one active region or site while a secondary site remains on standby\u2014scaled down, idle, or serving only health checks\u2014until failover." },
  { title: "Auto-Scaling Patterns", path: "cloud/auto-scaling-patterns.html", section: "Cloud Architecture", description: "Auto-scaling patterns are the recurring ways platforms add or remove compute\u2014VMs, containers, or functions\u2014in response to demand signals." },
  { title: "Auto-Scaling Deep Dive", path: "cloud/autoscaling.html", section: "Cloud Architecture", description: "Autoscaling (in the cloud operational sense) is the continuous matching of running capacity to load by automated policies that add or remove instances, pods, or service units based on metrics." },
  { title: "Cloud Cost Optimization", path: "cloud/cloud-cost-optimization.html", section: "Cloud Architecture", description: "Cloud cost optimization is the technical and procedural work of reducing cloud spend without sacrificing reliability or performance." },
  { title: "Cloud Migration Patterns", path: "cloud/cloud-migration-patterns.html", section: "Cloud Architecture", description: "Cloud migration patterns are repeatable ways to move workloads from on-premises, colocation, or another cloud into a target platform: how you classify each application, sequence dependencies, replicate data, cut over traffic, and optiona\u2026" },
  { title: "Cloud-Native Design Principles", path: "cloud/cloud-native-design.html", section: "Cloud Architecture", description: "Cloud-native design is the set of architectural practices that make applications fit elastic, shared cloud infrastructure: stateless processes, configuration and backing services kept outside the deployable artifact, immutable releases,\u2026" },
  { title: "Cloud-Native Principles", path: "cloud/cloud-native.html", section: "Cloud Architecture", description: "Cloud-native describes how teams design, build, and operate software to exploit public cloud characteristics: rapid provisioning through APIs, pay-for-use economics, geographic distribution, and shared responsibility with the provider." },
  { title: "Cloud Networking", path: "cloud/cloud-networking.html", section: "Cloud Architecture", description: "Cloud networking is how workloads, users, and hybrid data centres meet inside a provider\u2019s virtual network: segmenting tiers with subnets and policy, routing between virtual networks and regions, publishing DNS, and steering traffic thro\u2026" },
  { title: "Cloud Storage Patterns", path: "cloud/cloud-storage-patterns.html", section: "Cloud Architecture", description: "Cloud storage patterns are the pairing of each dataset with the right primitive\u2014object, block, file, or archive\u2014and the lifecycle rules that automatically move cold data to cheaper tiers while keeping hot paths on low-latency media." },
  { title: "Container Orchestration", path: "cloud/container-orchestration.html", section: "Cloud Architecture", description: "Container orchestration on cloud is the practice of running production container workloads on managed Kubernetes (EKS, AKS, GKE) or comparable services (ECS, Cloud Run with Knative) where the control plane is operated by the provider and\u2026" },
  { title: "Disaster Recovery Patterns", path: "cloud/disaster-recovery.html", section: "Cloud Architecture", description: "Disaster recovery (DR) is the set of processes, infrastructure, and runbooks that restore applications and data after a major failure\u2014regional cloud outage, datacenter loss, ransomware, or a bad deployment that cannot be rolled back in p\u2026" },
  { title: "FinOps", path: "cloud/finops.html", section: "Cloud Architecture", description: "FinOps is a cross-functional operating model for managing variable cloud spend." },
  { title: "Kubernetes Architecture", path: "cloud/kubernetes.html", section: "Cloud Architecture", description: "Kubernetes architecture on cloud is the split between a provider-managed control plane (API server, scheduler, controllers, etcd) and a customer-operated data plane (nodes, pods, networking plugins)." },
  { title: "Cloud Landing Zones", path: "cloud/landing-zones.html", section: "Cloud Architecture", description: "A cloud landing zone is a pre-configured, governed foundation in a public cloud: multi-account (or multi-subscription) structure, shared networking, identity integration, logging, and guardrails that every new workload inherits before ap\u2026" },
  { title: "Managed Services Strategy", path: "cloud/managed-services-strategy.html", section: "Cloud Architecture", description: "Managed services strategy is how organisations decide which infrastructure capabilities to run as provider-operated offerings\u2014RDS and Aurora, Azure SQL and Cosmos DB, Cloud SQL and AlloyDB; MSK, Event Hubs, and Pub/Sub; ElastiCache, Azur\u2026" },
  { title: "Multi-Cloud Strategy", path: "cloud/multi-cloud-strategy.html", section: "Cloud Architecture", description: "A multi-cloud strategy is a deliberate choice to run production workloads on two or more public cloud providers, with documented reasons for placement, shared governance, and integration paths between them." },
  { title: "Multi-Region Architecture", path: "cloud/multi-region.html", section: "Cloud Architecture", description: "Multi-region architecture distributes application and data components across two or more geographic regions within the same public cloud provider so that user traffic, batch work, or failover can continue when a region is impaired or whe\u2026" },
  { title: "Serverless Architecture", path: "cloud/serverless-architecture.html", section: "Cloud Architecture", description: "Serverless architecture is an execution and integration model where the cloud provider runs and scales compute, and teams pay for invocations, duration, and attached managed services rather than reserved instances." },
  { title: "Serverless Platforms", path: "cloud/serverless-platforms.html", section: "Cloud Architecture", description: "Serverless platforms are managed cloud runtimes that execute functions or containers without you operating servers." },
  { title: "Service Mesh in Cloud", path: "cloud/service-mesh.html", section: "Cloud Architecture", description: "A service mesh in cloud Kubernetes is a dedicated infrastructure layer that handles service-to-service communication \u2014 encryption, routing, retries, and telemetry \u2014 outside application code." },
  { title: "Shared Responsibility Model", path: "cloud/shared-responsibility-model.html", section: "Cloud Architecture", description: "The shared responsibility model is the contract-shaped mental map that splits security and compliance duties between a cloud provider and its customer." },
  // Communication Patterns
  { title: "Claim Check Pattern", path: "communication-patterns/claim-check.html", section: "Communication Patterns", description: "The Claim Check pattern (EIP Store in Library, also called reference-based messaging) stores bulky message bodies in external object storage and sends only a lightweight claim check\u2014URL, object key, or pre-signed token\u2014through the broker." },
  { title: "Command Pattern", path: "communication-patterns/command-pattern.html", section: "Communication Patterns", description: "Command messaging packages an imperative request\u2014\u201cperform this action with this data\u201d\u2014as a typed message routed to exactly one logical handler." },
  { title: "Competing Consumers", path: "communication-patterns/competing-consumers.html", section: "Communication Patterns", description: "Competing Consumers is a messaging pattern in which multiple identical consumer instances pull work from the same point-to-point channel and each message is processed by exactly one of them." },
  { title: "Correlation IDs", path: "communication-patterns/correlation-ids.html", section: "Communication Patterns", description: "A correlation identifier\u2014typically a UUID v4 generated at the system entry point\u2014is a unique token that marks one logical business operation across every hop: HTTP calls, queue messages, scheduled jobs, and batch stages." },
  { title: "Event Notification", path: "communication-patterns/event-notification.html", section: "Communication Patterns", description: "Event notification is an event-driven integration style in which a producer publishes a compact message meaning \u201csomething happened,\u201d and interested consumers react without receiving a full copy of the producer\u2019s entity state in the even\u2026" },
  { title: "Event Streaming", path: "communication-patterns/event-streaming.html", section: "Communication Patterns", description: "Event streaming treats business activity as an immutable, ordered log that any consumer can read at any offset, at any time, while data remains within the retention window." },
  { title: "Fan-Out / Fan-In", path: "communication-patterns/fan-out-fan-in.html", section: "Communication Patterns", description: "Fan-out / fan-in (EIP Scatter-Gather, also called broadcast\u2013aggregate) is a pattern where a coordinator dispatches the same logical request to multiple independent workers in parallel, then merges their responses\u2014fully or partially\u2014befor\u2026" },
  { title: "Inbox Pattern", path: "communication-patterns/inbox-pattern.html", section: "Communication Patterns", description: "The inbox pattern (closely related to the idempotent consumer) makes message handling safe under at-least-once delivery." },
  { title: "Message Queues", path: "communication-patterns/message-queues.html", section: "Communication Patterns", description: "Message queues implement the Enterprise Integration Patterns Point-to-Point Channel: producers send messages into a durable channel and the messaging system delivers each message to one consumer instance among a competing group." },
  { title: "Message Routing", path: "communication-patterns/message-routing.html", section: "Communication Patterns", description: "Message routing is the set of patterns that decide which downstream channel or handler receives each message without hard-wiring every producer to every consumer address." },
  { title: "Publish/Subscribe (Pub/Sub)", path: "communication-patterns/pub-sub.html", section: "Communication Patterns", description: "When a single business fact must trigger several independent reactions \u2014 reserve stock, notify the buyer, stream metrics, and run risk checks \u2014 pub/sub lets the producer emit once to a topic while each subscriber group consumes on its ow\u2026" },
  { title: "Request-Response", path: "communication-patterns/request-response.html", section: "Communication Patterns", description: "Request-response is a synchronous communication pattern in which a caller sends a message and blocks until the callee returns a reply or the call fails with a timeout or error." },
  { title: "Transactional Outbox Pattern", path: "communication-patterns/transactional-outbox.html", section: "Communication Patterns", description: "The transactional outbox pattern lets a service update persistent domain state and record an outbound message in one local database transaction." },
  { title: "Webhooks", path: "communication-patterns/webhooks.html", section: "Communication Patterns", description: "Webhooks are provider-initiated HTTP callbacks: when an event occurs in a SaaS or platform system, the provider sends an HTTP request (usually POST with a JSON body) to a subscriber URL that the consumer registered in advance." },
  // Data Architecture
  { title: "Data Cataloging", path: "data-architecture/data-cataloging.html", section: "Data Architecture", description: "A data catalog is the organization\u2019s searchable map of datasets, pipelines, dashboards, and models\u2014linking physical locations to business meaning, ownership, sensitivity, and lineage." },
  { title: "Data Contracts", path: "data-architecture/data-contracts.html", section: "Data Architecture", description: "A data contract is a versioned agreement between whoever produces a dataset or event stream and the teams that consume it." },
  { title: "Data Lake", path: "data-architecture/data-lake.html", section: "Data Architecture", description: "A data lake is a centralized repository that stores raw, semi-structured, and structured data in native formats at scale, usually on object storage, and interprets schema at read time rather than at ingest (schema-on-read)." },
  { title: "Data Lakehouse", path: "data-architecture/data-lakehouse.html", section: "Data Architecture", description: "A data lakehouse is an architecture that keeps cheap object storage as the system of record while adding warehouse-like table semantics on top: ACID commits, schema evolution, snapshot history, and SQL access through engines such as Spar\u2026" },
  { title: "Data Modeling Patterns", path: "data-architecture/data-modeling-patterns.html", section: "Data Architecture", description: "Data modeling patterns name recurring ways to map domain concepts onto physical storage: how you represent trees, sparse attributes, time-ordered events, or polymorphic entities when a single normalized table is awkward." },
  { title: "Data Warehouse", path: "data-architecture/data-warehouse.html", section: "Data Architecture", description: "A data warehouse is a centralized analytical datastore optimized for read-heavy reporting: large scans, joins across history, and repeatable aggregations that would contend with live transactions on an OLTP database." },
  { title: "Database Indexing", path: "data-architecture/database-indexing.html", section: "Data Architecture", description: "Database indexing maintains auxiliary access paths\u2014B-tree nodes, inverted lists, block summaries\u2014so the engine can find rows by key or predicate without scanning every page in the heap." },
  { title: "Database Per Service", path: "data-architecture/database-per-service.html", section: "Data Architecture", description: "Database per service is a microservices data pattern where each service has exclusive ownership of its persistence: no other service may read or write that database directly, and cross-service data needs are satisfied through the owning\u2026" },
  { title: "Event Store", path: "data-architecture/event-store.html", section: "Data Architecture", description: "An event store is an append-only persistence layer that records every domain event affecting an entity\u2019s lifecycle instead of overwriting current state in place." },
  { title: "Graph Databases", path: "data-architecture/graph-databases.html", section: "Data Architecture", description: "A graph database persists data as nodes (entities), relationships (typed, directed edges), and properties on both." },
  { title: "Normalization vs Denormalization", path: "data-architecture/normalization-vs-denormalization.html", section: "Data Architecture", description: "Normalization is the process of structuring relational tables so each fact about an entity is stored once, related entities link through keys, and normal forms (commonly third normal form, 3NF, in OLTP) eliminate redundant columns that c\u2026" },
  { title: "OLTP vs OLAP", path: "data-architecture/oltp-vs-olap.html", section: "Data Architecture", description: "OLTP (online transactional processing) is the class of database workloads dominated by short, concurrent reads and writes\u2014placing an order, updating inventory, or recording a payment\u2014with row-oriented storage and ACID guarantees on indiv\u2026" },
  { title: "Polyglot Persistence", path: "data-architecture/polyglot-persistence.html", section: "Data Architecture", description: "Polyglot persistence is the practice of using more than one database technology within a single system\u2014relational, document, key-value, search, graph, or time-series\u2014so each datastore matches the access pattern, consistency model, and sh\u2026" },
  { title: "Time-Series Databases", path: "data-architecture/time-series-databases.html", section: "Data Architecture", description: "A time-series database (TSDB) optimizes for measurements stamped with time: values (fields) plus identifying dimensions (tags or labels)." },
  { title: "Vector Databases", path: "data-architecture/vector-databases.html", section: "Data Architecture", description: "A vector database (or vector index inside another store) persists embeddings\u2014fixed-length float vectors from ML models\u2014and answers approximate nearest neighbor (ANN) queries: given a query vector, which stored vectors are closest under c\u2026" },
  // Decision Guides
  { title: "Build vs Buy \u2013 System Design Practices", path: "decision-guides/build-vs-buy.html", section: "Decision Guides", description: "This decision is not binary." },
  { title: "Caching Strategy Guide \u2013 System Design Practices", path: "decision-guides/caching-strategy-guide.html", section: "Decision Guides", description: "The four primary caching strategies are cache-aside (lazy loading), where the application manages all cache interactions; write-through, where all writes go to both cache and database synchronously; write-behind (write-back), where write\u2026" },
  { title: "Cloud Provider Selection \u2013 System Design Practices", path: "decision-guides/cloud-provider-selection.html", section: "Decision Guides", description: "AWS holds the largest market share (~33% as of 2024) and has the broadest service catalog\u2014over 200 services covering virtually every infrastructure use case." },
  { title: "CQRS vs CRUD", path: "decision-guides/cqrs-vs-crud.html", section: "Decision Guides", description: "CRUD uses one model and API for reads and writes\u2014simple and transactional." },
  { title: "Deployment Strategy Guide \u2013 System Design Practices", path: "decision-guides/deployment-strategy-guide.html", section: "Decision Guides", description: "Deployment strategy is distinct from release strategy." },
  { title: "Elasticsearch vs OpenSearch", path: "decision-guides/elasticsearch-vs-opensearch.html", section: "Decision Guides", description: "Elasticsearch (Elastic) and OpenSearch (forked from ES 7.10) provide distributed search and analytics." },
  { title: "Event-Driven vs Request-Response", path: "decision-guides/event-driven-vs-request-response.html", section: "Decision Guides", description: "Request-response couples caller and callee in time: the client waits for an answer." },
  { title: "Kafka vs RabbitMQ", path: "decision-guides/kafka-vs-rabbitmq.html", section: "Decision Guides", description: "Kafka is a distributed commit log optimized for high-throughput, durable retention, and multiple consumer groups reading at their own offsets." },
  { title: "Kubernetes vs Serverless", path: "decision-guides/kubernetes-vs-serverless.html", section: "Decision Guides", description: "Kubernetes runs arbitrary containerized workloads with fine-grained control over networking, state, and scheduling." },
  { title: "Message Broker Selection \u2013 System Design Practices", path: "decision-guides/message-broker-selection.html", section: "Decision Guides", description: "Kafka is a distributed log optimized for high throughput, long-term message retention, and event replay." },
  { title: "Monolith vs Microservices \u2013 System Design Practices", path: "decision-guides/monolith-vs-microservices.html", section: "Decision Guides", description: "This decision is rarely permanent, but reversing it is expensive." },
  { title: "REST vs GraphQL vs gRPC \u2013 System Design Practices", path: "decision-guides/rest-vs-graphql-vs-grpc.html", section: "Decision Guides", description: "gRPC uses Protocol Buffers and HTTP/2 to provide a strongly typed RPC framework optimized for performance and code generation." },
  { title: "SQL Database Selection \u2013 System Design Practices", path: "decision-guides/sql-database-selection.html", section: "Decision Guides", description: "PostgreSQL and MySQL have dominated open-source relational databases for two decades, with PostgreSQL growing rapidly as the preferred choice for new projects due to its superior feature set." },
  { title: "SQL vs NoSQL \u2013 System Design Practices", path: "decision-guides/sql-vs-nosql.html", section: "Decision Guides", description: "You are choosing how to store application data for years, not for a sprint demo." },
  { title: "Synchronous vs Asynchronous Communication \u2013 System Design Practices", path: "decision-guides/sync-vs-async.html", section: "Decision Guides", description: "When services or components need to communicate, you choose between synchronous communication\u2014where the caller blocks waiting for a response\u2014and asynchronous communication\u2014where the caller publishes a message or event and continues witho\u2026" },
  // Deployment & Delivery
  { title: "Blue-Green Deployment", path: "deployment/blue-green-deployment.html", section: "Deployment & Delivery", description: "Blue-green deployment keeps two production-identical environments\u2014conventionally \u201cblue\u201d (live) and \u201cgreen\u201d (idle)\u2014and moves user traffic from one to the other in a single switch once the new version is validated." },
  { title: "Canary Releases", path: "deployment/canary-releases.html", section: "Deployment & Delivery", description: "A canary release routes a small fraction of production traffic to a new version while the stable version continues to serve the majority." },
  { title: "CI/CD Pipelines", path: "deployment/ci-cd-pipelines.html", section: "Deployment & Delivery", description: "A CI/CD pipeline is an automated path from source commit to running software: continuous integration merges changes to a shared trunk with automated build and test, and continuous delivery (or deployment) promotes the same validated arti\u2026" },
  { title: "Container Orchestration", path: "deployment/container-orchestration.html", section: "Deployment & Delivery", description: "Container orchestration is the automated placement, lifecycle, networking, and scaling of containerized workloads across a pool of machines." },
  { title: "Database Migrations", path: "deployment/database-migrations.html", section: "Deployment & Delivery", description: "Database migrations are the controlled sequence of schema and data changes that keep a shared database compatible with continuously deploying applications." },
  { title: "Environment Management", path: "deployment/environment-management.html", section: "Deployment & Delivery", description: "Environment management is how teams define, provision, configure, and promote software through named stages\u2014commonly development, staging, and production\u2014so validation in earlier stages predicts behavior where users depend on the system." },
  { title: "Feature Flags", path: "deployment/feature-flags.html", section: "Deployment & Delivery", description: "Feature flags (feature toggles) are runtime switches that choose which code path or capability is active for a request, user cohort, or environment\u2014without redeploying application binaries." },
  { title: "GitOps", path: "deployment/gitops.html", section: "Deployment & Delivery", description: "GitOps is an operational model for Kubernetes (and similar platforms) in which the desired cluster state is declared in Git, reviewed like application code, and continuously reconciled by controllers running inside the cluster." },
  { title: "Immutable Infrastructure", path: "deployment/immutable-infrastructure.html", section: "Deployment & Delivery", description: "Immutable infrastructure means production instances are never patched, tuned, or configured live." },
  { title: "Infrastructure as Code", path: "deployment/infrastructure-as-code.html", section: "Deployment & Delivery", description: "Infrastructure as Code (IaC) is the practice of defining networks, compute, data stores, IAM, and platform resources in version-controlled files so environments can be planned, reviewed, applied, and reproduced consistently." },
  { title: "Progressive Delivery", path: "deployment/progressive-delivery.html", section: "Deployment & Delivery", description: "Progressive delivery is a delivery discipline that combines continuous deployment with deliberate, measurable exposure of change to production users." },
  { title: "Release Strategies", path: "deployment/release-strategies.html", section: "Deployment & Delivery", description: "Release strategy is how a new software version reaches users: whether traffic shifts all at once, in waves, by percentage, or only after mirrored observation." },
  { title: "Rollback Strategies", path: "deployment/rollback-strategies.html", section: "Deployment & Delivery", description: "Rollback strategies are planned ways to reverse or mitigate a bad production change\u2014returning traffic to a known-good application version, disabling risky behavior, or stopping promotion before full exposure." },
  { title: "Rolling Deployments", path: "deployment/rolling-deployments.html", section: "Deployment & Delivery", description: "A rolling deployment replaces running instances with a new version in small waves rather than stopping the entire fleet at once." },
  { title: "Service Mesh", path: "deployment/service-mesh.html", section: "Deployment & Delivery", description: "A service mesh is a dedicated infrastructure layer that handles service-to-service connectivity\u2014encryption, identity, routing, resilience, and telemetry\u2014outside application binaries." },
  // Distributed Systems
  { title: "Clock Synchronization", path: "distributed-systems/clock-synchronization.html", section: "Distributed Systems", description: "Clock synchronization in distributed systems is the problem of deciding what time an event happened when every machine keeps its own oscillator, NTP skews, and VMs pause for live migration." },
  { title: "Compensating Transactions", path: "distributed-systems/compensating-transactions.html", section: "Distributed Systems", description: "A compensating transaction is an application-defined operation that reverses the business effect of an already-committed local step when a later step in a distributed workflow fails." },
  { title: "Consensus Algorithms", path: "distributed-systems/consensus-algorithms.html", section: "Distributed Systems", description: "Distributed consensus is the problem of getting a set of replicas to agree on a single value or on an append-only log order despite crash failures and unreliable networks." },
  { title: "Distributed Coordination", path: "distributed-systems/distributed-coordination.html", section: "Distributed Systems", description: "Distributed coordination is the infrastructure that lets many processes agree on small pieces of shared metadata\u2014who is the leader, which nodes are alive, what configuration is current\u2014without each application embedding its own consensus\u2026" },
  { title: "Distributed Locking", path: "distributed-systems/distributed-locking.html", section: "Distributed Systems", description: "A distributed lock is a mutual-exclusion primitive that only one client in a cluster may hold at a time, usually implemented as a key in Redis, a sequential ephemeral znode in ZooKeeper, or a lease record in etcd." },
  { title: "Distributed Scheduling", path: "distributed-systems/distributed-scheduling.html", section: "Distributed Systems", description: "Distributed scheduling is the decision process that maps pending units of work\u2014Pods, batch tasks, queue messages, workflow activities\u2014to workers with enough capacity and the right constraints." },
  { title: "Distributed Transactions", path: "distributed-systems/distributed-transactions.html", section: "Distributed Systems", description: "A distributed transaction is a coordinated unit of work that either commits or aborts across multiple independent resource managers\u2014relational databases, message brokers, or other XA-capable stores\u2014as if it were one atomic operation." },
  { title: "Gossip Protocols", path: "distributed-systems/gossip-protocols.html", section: "Distributed Systems", description: "Gossip protocols disseminate information the way rumors spread: each member periodically contacts a few random peers and merges what they hear." },
  { title: "Leader Election", path: "distributed-systems/leader-election.html", section: "Distributed Systems", description: "Leader election is the process by which a distributed group picks one member as the authoritative coordinator for a period\u2014handling writes, assigning partitions, running control loops, or holding a cluster-wide lock." },
  { title: "Quorum Reads & Writes", path: "distributed-systems/quorum-patterns.html", section: "Distributed Systems", description: "A quorum is the minimum number of replicas that must participate in a read or write before a distributed store acknowledges the operation." },
  { title: "Saga Pattern", path: "distributed-systems/saga-pattern.html", section: "Distributed Systems", description: "A saga is a long-running business process implemented as a sequence of local transactions, each confined to one service and database." },
  { title: "Service Discovery", path: "distributed-systems/service-discovery.html", section: "Distributed Systems", description: "Service discovery maintains a live directory from service name (and optional metadata) to network locations of healthy instances." },
  { title: "Split Brain Problem", path: "distributed-systems/split-brain.html", section: "Distributed Systems", description: "Split brain is a failure mode in replicated systems where two or more nodes each believe they are the authoritative primary and accept conflicting writes during or after a network partition." },
  { title: "Vector Clocks", path: "distributed-systems/vector-clocks.html", section: "Distributed Systems", description: "A vector clock is an array (or map) of counters\u2014one component per participating node\u2014where component i counts events known from node i." },
  // Architecture Foundations
  { title: "Architecture Decision Records (ADRs)", path: "foundations/architecture-decision-records.html", section: "Architecture Foundations", description: "An Architecture Decision Record (ADR) is a short, durable note that captures why the team made a significant design choice." },
  { title: "Architecture Principles", path: "foundations/architecture-principles.html", section: "Architecture Foundations", description: "Architecture principles are short, durable rules of thumb that steer design when requirements conflict." },
  { title: "Backward Compatibility", path: "foundations/backward-compatibility.html", section: "Architecture Foundations", description: "Backward compatibility means a newer producer still honors the contract that existing consumers were built against\u2014same field names, types, semantics, and error behavior unless you explicitly version a breaking change." },
  { title: "Bounded Contexts", path: "foundations/bounded-contexts.html", section: "Architecture Foundations", description: "A bounded context is an explicit boundary where a domain model and its ubiquitous language (shared terms between devs and domain experts) stay consistent." },
  { title: "CAP Theorem", path: "foundations/cap-theorem.html", section: "Architecture Foundations", description: "CAP is the shorthand for a constraint on distributed data stores: you cannot simultaneously promise that every read is up to date (consistency), that every request gets a response (availability), and that the system keeps working when th\u2026" },
  { title: "Domain Modeling", path: "foundations/domain-modeling.html", section: "Architecture Foundations", description: "Domain modeling is how you represent business concepts and rules in code\u2014orders, accounts, shipments, prescriptions\u2014not as anonymous rows and DTOs, but as types that speak the organization\u2019s ubiquitous language." },
  { title: "Eventual Consistency", path: "foundations/eventual-consistency.html", section: "Architecture Foundations", description: "Eventual consistency means replicas may disagree for a while, but if writes stop, every copy converges to the same state." },
  { title: "Idempotency", path: "foundations/idempotency.html", section: "Architecture Foundations", description: "An idempotent operation leaves the system in the same state whether you run it once or many times with the same intent." },
  { title: "PACELC Theorem", path: "foundations/pacelc-theorem.html", section: "Architecture Foundations", description: "PACELC extends the CAP theorem." },
  { title: "Quality Attributes (Non-Functional Requirements)", path: "foundations/quality-attributes.html", section: "Architecture Foundations", description: "Quality attributes (QAs), also called non-functional requirements (NFRs), describe how well a system performs its job \u2014 not what features it exposes." },
  { title: "Reference Architectures", path: "foundations/reference-architectures.html", section: "Architecture Foundations", description: "A reference architecture (RA) is a validated blueprint for a recurring system shape \u2014 web portals, event pipelines, data planes \u2014 that teams adapt instead of debating every cross-cutting choice from zero." },
  { title: "Architectural Trade-off Analysis", path: "foundations/tradeoff-analysis.html", section: "Architecture Foundations", description: "Architectural trade-off analysis compares design candidates against weighted quality attributes so the team records what it gains and what it gives up." },
  // Governance & Enterprise Standards
  { title: "API Governance \u2013 System Design Practices", path: "governance/api-governance.html", section: "Governance & Enterprise Standards", description: "API governance is the combination of standards, tooling, and lifecycle controls that keep an organization\u2019s HTTP and event interfaces consistent, secure, and safe for consumers to depend on over time." },
  { title: "Architecture Governance \u2013 System Design Practices", path: "governance/architecture-governance.html", section: "Governance & Enterprise Standards", description: "Architecture governance is the set of processes, roles, and controls that steer how an organization defines, changes, and sustains its systems so they stay aligned with business goals and agreed quality attributes." },
  { title: "Architecture Review Process", path: "governance/architecture-review.html", section: "Governance & Enterprise Standards", description: "Architecture review is a structured process in which stakeholders evaluate a proposed or existing system design against agreed concerns, principles, and constraints before commitment or before risky change ships." },
  { title: "Compliance Architecture", path: "governance/compliance-architecture.html", section: "Governance & Enterprise Standards", description: "Compliance architecture is the practice of designing systems so regulatory, legal, and contractual obligations are satisfied by construction\u2014not by bolting policy PDFs onto production after launch." },
  { title: "Data Governance \u2013 System Design Practices", path: "governance/data-governance.html", section: "Governance & Enterprise Standards", description: "Data governance is the framework of policies, roles, and tooling that ensures data across an organization is defined, owned, protected, and fit for use." },
  { title: "Documentation Standards", path: "governance/documentation-standards.html", section: "Governance & Enterprise Standards", description: "Documentation standards are the minimum set of architecture and operations artifacts every production service must maintain so others can understand, operate, and change it safely." },
  { title: "Exception Management", path: "governance/exception-management.html", section: "Governance & Enterprise Standards", description: "Exception management is a formal governance process for granting time-boxed waivers when a team must deviate from an architecture, security, or technology standard." },
  { title: "Technology Lifecycle Management", path: "governance/lifecycle-management.html", section: "Governance & Enterprise Standards", description: "Technology lifecycle management is the practice of tracking every significant platform, runtime, and dependency from introduction through active support to planned retirement." },
  { title: "Risk Management", path: "governance/risk-management.html", section: "Governance & Enterprise Standards", description: "Architectural risk management is the practice of identifying, assessing, prioritizing, and treating risks that could compromise the technical systems an organization depends on." },
  { title: "Standards Management", path: "governance/standards-management.html", section: "Governance & Enterprise Standards", description: "Standards management is the practice of defining, communicating, evolving, and retiring the technical standards that guide how software is built across an organization." },
  { title: "Tech Radar", path: "governance/tech-radar.html", section: "Governance & Enterprise Standards", description: "A tech radar is a visual governance artifact that documents an organization\u2019s current perspective on the technologies, tools, platforms, and techniques it uses or is evaluating." },
  { title: "Technology Standards", path: "governance/technology-standards.html", section: "Governance & Enterprise Standards", description: "Technology standards are the organization\u2019s curated defaults for languages, runtimes, platforms, and integration patterns that teams should use when building and operating software." },
  { title: "Vendor Selection", path: "governance/vendor-selection.html", section: "Governance & Enterprise Standards", description: "Vendor selection is the structured process architecture and engineering teams use to choose external suppliers\u2014SaaS platforms, managed services, COTS products, and critical professional services\u2014before those choices become multi-year cou\u2026" },
  // Integration Patterns
  { title: "Anti-Corruption Layer", path: "integration/anti-corruption-layer.html", section: "Integration Patterns", description: "An anti-corruption layer (ACL) is a boundary component that translates between your domain model and an external or legacy system so foreign concepts never leak into core business logic." },
  { title: "Batch Integration", path: "integration/batch-integration.html", section: "Integration Patterns", description: "Batch integration moves or transforms data in discrete, scheduled bulk runs rather than record-by-record in real time." },
  { title: "Canonical Data Model", path: "integration/canonical-data-model.html", section: "Integration Patterns", description: "A canonical data model (CDM) is a shared, system-neutral schema that parties agree to when exchanging data so each endpoint maps to one hub format instead of maintaining pairwise transformations." },
  { title: "Change Data Capture", path: "integration/change-data-capture.html", section: "Integration Patterns", description: "Change data capture (CDC) monitors a database\u2019s transaction log\u2014PostgreSQL WAL, MySQL binlog, SQL Server change tables, Oracle redo\u2014and emits row-level insert, update, and delete events for downstream consumers in near real time." },
  { title: "Data Synchronization", path: "integration/data-synchronization.html", section: "Integration Patterns", description: "Data synchronization keeps representations of the same logical entity\u2014customer, product, order\u2014aligned across databases, SaaS tenants, caches, search indexes, or mobile clients." },
  { title: "Enterprise Service Bus", path: "integration/esb.html", section: "Integration Patterns", description: "An Enterprise Service Bus (ESB) is a centralized integration hub: applications publish and consume messages through adapters on the bus, and the bus applies routing rules, schema transformation, and protocol conversion so endpoints never\u2026" },
  { title: "ETL vs ELT", path: "integration/etl-vs-elt.html", section: "Integration Patterns", description: "ETL (extract, transform, load) is a data-integration pattern: data is extracted from source systems, transformed into the target schema in a dedicated processing engine outside the destination, then loaded into the warehouse or mart." },
  { title: "File-Based Integration", path: "integration/file-based-integration.html", section: "Integration Patterns", description: "File-based integration exchanges data by writing structured files to a shared location\u2014a file server, SFTP drop zone, AS2 endpoint, or object-store prefix\u2014that a receiving system polls or processes when object-created events fire." },
  { title: "Orchestration vs Choreography", path: "integration/orchestration-vs-choreography.html", section: "Integration Patterns", description: "Orchestration coordinates a multi-step business process from a central component." },
  { title: "Streaming Integration", path: "integration/streaming-integration.html", section: "Integration Patterns", description: "Streaming integration moves and transforms data continuously as events are produced, with latency typically in milliseconds to seconds instead of the minutes-to-hours of batch jobs." },
  // IoT & Edge
  { title: "Device Identity", path: "iot-edge/device-identity.html", section: "IoT & Edge", description: "IoT device identity is the long-lived cryptographic principal that represents one physical or logical endpoint on the network: a unique key pair, usually wrapped in an X.509 certificate, that the device presents during mutual TLS when co\u2026" },
  { title: "Device Management", path: "iot-edge/device-management.html", section: "IoT & Edge", description: "IoT device management is the set of cloud and edge services that track every physical endpoint from manufacture through decommissioning: a device registry holding identity, firmware version, and tags; provisioning flows that bind hardwar\u2026" },
  { title: "Edge Computing", path: "iot-edge/edge-computing.html", section: "IoT & Edge", description: "Edge computing places compute, storage, and inference close to where sensors and actuators generate data instead of shipping every byte to a central cloud region." },
  { title: "Edge Processing Patterns", path: "iot-edge/edge-processing.html", section: "IoT & Edge", description: "Edge processing patterns are the algorithms and control flows that run on gateways or device-tier compute to filter, aggregate, enrich, classify, and act on telemetry before selective upload to cloud pipelines." },
  { title: "IoT Architecture", path: "iot-edge/iot-architecture.html", section: "IoT & Edge", description: "IoT architecture is the structured design for connecting physical devices to software systems: a device tier of sensors, actuators, and embedded firmware; an optional edge or gateway tier that translates protocols, buffers data, and runs\u2026" },
  { title: "IoT Data Pipeline", path: "iot-edge/iot-data-pipeline.html", section: "IoT & Edge", description: "An IoT data pipeline is the end-to-end path from device-generated telemetry through ingestion, stream processing, and durable storage to dashboards, alerts, and batch analytics." },
  { title: "IoT Security", path: "iot-edge/iot-security.html", section: "IoT & Edge", description: "IoT security architecture is the set of controls that protect connected devices, gateways, and their cloud backends across the full lifecycle: factory provisioning, field operation, firmware updates, and decommissioning." },
  { title: "Protocol Selection", path: "iot-edge/protocol-selection.html", section: "IoT & Edge", description: "IoT protocol selection is the practice of matching a device-to-cloud (or device-to-gateway) transport to link characteristics: bandwidth, latency, power budget, packet loss, firewall traversal, and payload shape." },
  { title: "Telemetry Ingestion", path: "iot-edge/telemetry-ingestion.html", section: "IoT & Edge", description: "Telemetry ingestion is the cloud-side pattern that accepts high-volume device events\u2014sensor readings, diagnostics, location fixes\u2014and buffers, validates, routes, and persists them for real-time processing and historical analytics." },
  // Mobile Architecture
  { title: "App Lifecycle Management", path: "mobile/app-lifecycle.html", section: "Mobile Architecture", description: "App lifecycle management is how a mobile application responds to operating-system events: moving between foreground and background, being suspended or killed under memory pressure, and waking for background tasks, push payloads, or deep\u2026" },
  { title: "Mobile API Design", path: "mobile/mobile-api-design.html", section: "Mobile Architecture", description: "Mobile API design is the practice of shaping HTTP (and occasional binary) interfaces so phone and tablet clients can render screens with minimal radio use, predictable latency on poor networks, and contracts that remain valid across app\u2026" },
  { title: "Mobile Architecture Patterns", path: "mobile/mobile-architecture-patterns.html", section: "Mobile Architecture", description: "Mobile architecture patterns are repeatable ways to structure a client app so that user interface, application logic, and data access stay separated and testable." },
  { title: "Mobile Performance", path: "mobile/mobile-performance.html", section: "Mobile Architecture", description: "Mobile performance engineering is the discipline of measuring and improving how an app behaves on real devices: how fast it reaches an interactive first screen, how smoothly it renders motion, how efficiently it uses the network and batt\u2026" },
  { title: "Mobile Security", path: "mobile/mobile-security.html", section: "Mobile Architecture", description: "Mobile security architecture is the set of client and API controls that protect data on lost devices, on hostile networks, and inside reverse-engineered binaries." },
  { title: "MVC vs MVP vs MVVM", path: "mobile/mvc-mvp-mvvm.html", section: "Mobile Architecture", description: "MVC, MVP, and MVVM are three presentation-layer patterns that assign different roles to the user interface, the code that reacts to input, and the data the screen displays." },
  { title: "Offline-First Design", path: "mobile/offline-first.html", section: "Mobile Architecture", description: "Offline-first design is an approach to mobile applications where the on-device store is the authoritative read path for the UI and network calls refresh or upload changes asynchronously." },
  { title: "Push Notifications", path: "mobile/push-notifications.html", section: "Mobile Architecture", description: "Mobile push notifications are server-initiated messages delivered through platform-operated channels: Apple Push Notification service (APNs) on iOS, iPadOS, watchOS, and macOS, and Firebase Cloud Messaging (FCM) on Android and as a cross\u2026" },
  { title: "Sync Engine Design", path: "mobile/sync-engine.html", section: "Mobile Architecture", description: "A sync engine is the client-side subsystem that moves data between a local store and a remote source of truth: enqueueing mutations made offline, downloading deltas since a cursor, detecting conflicts, applying merge rules, and surfacing\u2026" },
  // Observability & Operations
  { title: "Alerting Strategies", path: "observability/alerting-strategies.html", section: "Observability & Operations", description: "Alerting is the subset of monitoring that notifies a human to take action now." },
  { title: "Capacity Planning", path: "observability/capacity-planning.html", section: "Observability & Operations", description: "Capacity planning is the discipline of estimating future resource needs\u2014CPU, memory, disk IOPS, network throughput, connection limits, queue depth, license seats, and vendor quotas\u2014and acting before utilization breaches safe operating ma\u2026" },
  { title: "Observability in Chaos Engineering", path: "observability/chaos-observability.html", section: "Observability & Operations", description: "Chaos engineering is controlled experimentation on production (or production-like) systems: inject faults, compare behaviour against a steady-state hypothesis, and learn whether resilience mechanisms and observability actually work." },
  { title: "Distributed Tracing", path: "observability/distributed-tracing.html", section: "Observability & Operations", description: "Distributed tracing records the end-to-end path of a single logical operation as it crosses process and network boundaries." },
  { title: "Feature Flags & Observability", path: "observability/feature-flags.html", section: "Observability & Operations", description: "Feature flags decouple deployment (code present in production) from release (code exercised by users)." },
  { title: "Health Checks and Probes", path: "observability/health-checks.html", section: "Observability & Operations", description: "Health checks are the contract between an application and its platform: small, fast endpoints or commands that report whether a process should keep running, receive traffic, or is still starting up." },
  { title: "Incident Management", path: "observability/incident-management.html", section: "Observability & Operations", description: "Incident management is the end-to-end practice of handling production failures: from the first signal that something is wrong through coordinated mitigation, stakeholder communication, and a blameless post-incident review with tracked fo\u2026" },
  { title: "Log Aggregation", path: "observability/log-aggregation.html", section: "Observability & Operations", description: "Log aggregation is the practice of collecting log events from many producers\u2014containers, VMs, functions, and edge devices\u2014into a centralized system where engineers can search, alert, and retain them under policy." },
  { title: "Logging Architecture", path: "observability/logging-architecture.html", section: "Observability & Operations", description: "Logging architecture is the end-to-end design for how a system produces, transports, stores, secures, and queries log data in production." },
  { title: "Metrics and Monitoring", path: "observability/metrics-and-monitoring.html", section: "Observability & Operations", description: "Metrics are numeric measurements recorded over time\u2014counters of work done, gauges of current state, and histograms of latency distributions\u2014that let teams see how a system behaves in aggregate." },
  { title: "Metrics & Telemetry", path: "observability/metrics-telemetry.html", section: "Observability & Operations", description: "Metrics telemetry is the end-to-end path from instrumented code to durable time-series storage: applications emit numeric signals (counters, gauges, histograms), collectors aggregate and ship them to backends, and operators query them fo\u2026" },
  { title: "OpenTelemetry", path: "observability/opentelemetry.html", section: "Observability & Operations", description: "OpenTelemetry (OTel) is a CNCF project that standardises how applications produce, enrich, and export telemetry \u2014 traces, metrics, and logs \u2014 without locking teams to a single observability vendor." },
  { title: "Continuous Profiling", path: "observability/profiling.html", section: "Observability & Operations", description: "Continuous profiling samples what code is doing in production over time \u2014 which functions consume CPU, allocate heap, or contend on locks \u2014 and stores profiles as queryable time series." },
  { title: "Runbooks", path: "observability/runbooks.html", section: "Observability & Operations", description: "A runbook is a step-by-step operational guide for a specific, repeatable situation: a paging alert, a known failure mode, a maintenance window, or an emergency mitigation." },
  { title: "SLI / SLO / SLA", path: "observability/sli-slo-sla.html", section: "Observability & Operations", description: "A service level indicator (SLI) is a quantitative measure of some aspect of service behaviour that matters to users\u2014success ratio over a request class, latency below a threshold, freshness of data, or correctness of an outcome." },
  { title: "SLOs and Error Budgets", path: "observability/slos-and-error-budgets.html", section: "Observability & Operations", description: "An error budget is the allowed unreliability implied by a service level objective." },
  { title: "Structured Logging", path: "observability/structured-logging.html", section: "Observability & Operations", description: "Structured logging is the practice of emitting each log record as a machine-parseable set of named fields\u2014almost always one JSON object per line\u2014rather than as free-form prose intended for human eyes only." },
  { title: "Synthetic Monitoring", path: "observability/synthetic-monitoring.html", section: "Observability & Operations", description: "Synthetic monitoring is black-box probing: automated clients outside your stack execute representative requests on a schedule and report success, latency, and content checks." },
  { title: "Three Pillars of Observability", path: "observability/three-pillars.html", section: "Observability & Operations", description: "The three pillars of observability are the complementary telemetry types\u2014metrics, logs, and traces\u2014that together let engineers infer the internal state of a running system from external outputs." },
  // Platform Engineering & Internal Developer Experience
  { title: "Developer Experience", path: "platform-engineering/developer-experience.html", section: "Platform Engineering & Internal Developer Experience", description: "Developer experience (DX) is the quality of the end-to-end journey engineers take to design, build, test, deploy, and operate software\u2014the tools, documentation, feedback latency, and cognitive load at each step." },
  { title: "Golden Paths", path: "platform-engineering/golden-paths.html", section: "Platform Engineering & Internal Developer Experience", description: "A golden path is a pre-built, tested, end-to-end workflow for a repeatable engineering task\u2014creating a microservice, standing up a worker, or provisioning a standard environment\u2014so the fastest way to complete the task is also the complia\u2026" },
  { title: "Internal Developer Platform", path: "platform-engineering/internal-developer-platform.html", section: "Platform Engineering & Internal Developer Experience", description: "An Internal Developer Platform (IDP) is the integrated set of capabilities\u2014tooling, APIs, documentation, and automated workflows\u2014that a platform team offers so application engineers can build, deploy, and operate software through self-se\u2026" },
  { title: "IDP Design Patterns", path: "platform-engineering/internal-developer-platforms.html", section: "Platform Engineering & Internal Developer Experience", description: "IDP design patterns are reference architectures for structuring an Internal Developer Platform into separable layers\u2014experience, orchestration, and capabilities\u2014so stream-aligned teams interact with a thin product surface while deeper in\u2026" },
  { title: "Paved Roads", path: "platform-engineering/paved-roads.html", section: "Platform Engineering & Internal Developer Experience", description: "A paved road is the platform team\u2019s commitment to fully support an opinionated set of tools, runtimes, and operational practices so that teams who stay on the road get the fastest delivery and the strongest guarantees (security, complian\u2026" },
  { title: "Platform APIs and Abstractions", path: "platform-engineering/platform-apis.html", section: "Platform Engineering & Internal Developer Experience", description: "Platform APIs and abstractions are the technical contracts between the platform team and product engineering: declarative resource types, HTTP endpoints, and portal workflows that expose databases, environments, credentials, and catalog\u2026" },
  { title: "Platform Observability", path: "platform-engineering/platform-observability.html", section: "Platform Engineering & Internal Developer Experience", description: "Platform observability is how the platform team measures its own product: uptime and latency of shared services (CI, developer portal, GitOps, operators) and downstream effects on engineering outcomes (deploy cadence, lead time, reliabil\u2026" },
  { title: "Platform Security", path: "platform-engineering/platform-security.html", section: "Platform Engineering & Internal Developer Experience", description: "Platform security is the set of controls the internal developer platform applies so every team inherits baseline posture\u2014identity, secrets, network boundaries, and artifact trust\u2014without reimplementing them in each repository." },
  { title: "Policy as Code", path: "platform-engineering/policy-as-code.html", section: "Platform Engineering & Internal Developer Experience", description: "Policy as code expresses organisational rules\u2014security context, tagging, approved regions, license allowlists\u2014as executable policies stored in git, reviewed in PRs, and evaluated automatically at enforcement points in the delivery path." },
  { title: "Self-Service Infrastructure", path: "platform-engineering/self-service-infrastructure.html", section: "Platform Engineering & Internal Developer Experience", description: "Self-service infrastructure lets product engineers provision approved platform resources\u2014Kubernetes namespaces, databases, queues, caches, object storage\u2014without ticketing a central ops team, while policy engines enforce guardrails befor\u2026" },
  { title: "Service Catalogs", path: "platform-engineering/service-catalogs.html", section: "Platform Engineering & Internal Developer Experience", description: "A service catalog is the organisational graph of software components, APIs, resources, teams, and dependencies\u2014most often implemented with Backstage\u2019s Software Catalog and catalog-info.yaml descriptors, sometimes alongside Port, Cortex,\u2026" },
  { title: "Team Topologies", path: "platform-engineering/team-topologies.html", section: "Platform Engineering & Internal Developer Experience", description: "Team Topologies is an organisational design model for software-intensive companies, described by Matthew Skelton and Manuel Pais in the Team Topologies book and on teamtopologies.com." },
  // Reliability & Resilience
  { title: "At-Least-Once Delivery", path: "reliability/at-least-once-delivery.html", section: "Reliability & Resilience", description: "At-least-once delivery is a messaging guarantee in which the broker commits to delivering a message to the consumer at least one time\u2014but possibly more than once." },
  { title: "Bulkhead Pattern", path: "reliability/bulkhead-pattern.html", section: "Reliability & Resilience", description: "The Bulkhead pattern partitions shared resources\u2014thread pools, connection pools, semaphores, queue depth, or even infrastructure pools\u2014so excessive use by one workload or dependency cannot exhaust capacity needed by another." },
  { title: "Chaos Engineering", path: "reliability/chaos-engineering.html", section: "Reliability & Resilience", description: "Chaos engineering is disciplined experimentation on running systems: inject realistic faults, compare behaviour against a steady-state hypothesis, and learn whether resilience and operations work before customers do." },
  { title: "Circuit Breaker", path: "reliability/circuit-breaker.html", section: "Reliability & Resilience", description: "A circuit breaker is a call-site guard that tracks recent outcomes to a dependency and, when failure or slowness crosses a threshold, stops calling that dependency for a cooling-off period." },
  { title: "Dead Letter Queues (DLQ)", path: "reliability/dead-letter-queues.html", section: "Reliability & Resilience", description: "A dead letter queue (DLQ) is a dedicated queue or topic that holds messages a consumer could not process successfully after a bounded number of delivery attempts." },
  { title: "Exactly-Once Delivery", path: "reliability/exactly-once-delivery.html", section: "Reliability & Resilience", description: "Exactly-once delivery is the strongest message delivery guarantee: a producer\u2019s message is delivered to a consumer and its effects are applied to system state precisely one time, with no possibility of loss (at-least-once risk) or duplic\u2026" },
  { title: "Exponential Backoff with Jitter", path: "reliability/exponential-backoff.html", section: "Reliability & Resilience", description: "Exponential backoff with jitter is the delay schedule used between retry attempts: wait time grows roughly as base \u00d7 2attempt up to a max_delay cap, plus randomization (jitter) so concurrent clients do not realign on the same future time\u2026" },
  { title: "Failure Domains", path: "reliability/failure-domains.html", section: "Reliability & Resilience", description: "A failure domain is a set of components that share a single underlying failure mode\u2014when one member fails for that reason, peers in the same domain are likely to fail too." },
  { title: "Fallback Pattern", path: "reliability/fallback-pattern.html", section: "Reliability & Resilience", description: "The Fallback pattern defines an alternate response path when the primary path cannot complete successfully\u2014because of exceptions, timeouts, an open circuit breaker, or bulkhead rejection." },
  { title: "Graceful Degradation", path: "reliability/graceful-degradation.html", section: "Reliability & Resilience", description: "Graceful degradation is a reliability strategy in which a system deliberately runs in reduced-capacity modes when dependencies fail or resources are scarce, while still delivering its core user-facing value." },
  { title: "Load Shedding", path: "reliability/load-shedding.html", section: "Reliability & Resilience", description: "Load shedding is intentional overload protection: when a service measures that it is at or beyond safe capacity, it refuses some incoming work immediately instead of accepting everything and collapsing." },
  { title: "Poison Message Handling", path: "reliability/poison-messages.html", section: "Reliability & Resilience", description: "A poison message is a queue message that cannot be successfully processed regardless of how many times it is retried\u2014not because of transient infrastructure issues, but because of an intrinsic problem with the message itself or the consu\u2026" },
  { title: "Retry Pattern", path: "reliability/retry-pattern.html", section: "Reliability & Resilience", description: "The Retry pattern is a client-side resilience mechanism that re-executes a failed operation after a bounded delay when the failure is classified as transient and the operation is idempotent (or otherwise safe to repeat)." },
  { title: "Self-Healing Systems", path: "reliability/self-healing-systems.html", section: "Reliability & Resilience", description: "A self-healing system detects unhealthy state, takes automated corrective action, and returns to a defined steady state without manual intervention for routine failure classes." },
  // Scalability & Performance
  { title: "Cache Invalidation", path: "scalability/cache-invalidation.html", section: "Scalability & Performance", description: "Cache invalidation removes or refreshes entries when authoritative data changes so clients do not read stale values from Redis, in-process memory, or CDN edge caches." },
  { title: "Caching Strategies", path: "scalability/caching-strategies.html", section: "Scalability & Performance", description: "Caching stores frequently used data in a faster tier\u2014process memory, a distributed store such as Redis, or a CDN edge\u2014so requests avoid repeated work against the authoritative source (database, upstream API, object store)." },
  { title: "CDN Architecture", path: "scalability/cdn-architecture.html", section: "Scalability & Performance", description: "A content delivery network (CDN) is a distributed set of edge points of presence (PoPs) that cache HTTP responses and serve them close to end users." },
  { title: "Connection Pooling", path: "scalability/connection-pooling.html", section: "Scalability & Performance", description: "A connection pool is a managed set of warm, reusable connections to a database, cache, or upstream HTTP/gRPC endpoint." },
  { title: "Horizontal Scaling", path: "scalability/horizontal-scaling.html", section: "Scalability & Performance", description: "Horizontal scaling (scale-out) increases capacity by adding more interchangeable compute instances that share incoming work, rather than enlarging a single machine." },
  { title: "Hot Partition Mitigation", path: "scalability/hot-partition-mitigation.html", section: "Scalability & Performance", description: "A hot partition (hot shard) is a logical or physical slice of a distributed store that receives far more read or write traffic than its peers." },
  { title: "Lazy Loading", path: "scalability/lazy-loading.html", section: "Scalability & Performance", description: "Lazy loading defers fetching or initializing a resource until code or the user actually needs it, instead of loading everything at startup or on the parent query." },
  { title: "Materialized Views", path: "scalability/materialized-views.html", section: "Scalability & Performance", description: "A materialized view stores the result of a query as physical data." },
  { title: "Partitioning Patterns", path: "scalability/partitioning-patterns.html", section: "Scalability & Performance", description: "Table partitioning splits one logical table into multiple physical child segments inside a single database instance." },
  { title: "Rate Limiting", path: "scalability/rate-limiting.html", section: "Scalability & Performance", description: "Rate limiting caps how many requests a client\u2014or tenant, API key, or IP\u2014may make to an API within a time window." },
  { title: "Read Replicas", path: "scalability/read-replicas.html", section: "Scalability & Performance", description: "A read replica is a read-only database instance that applies the primary's replication stream (PostgreSQL WAL, MySQL binlog, SQL Server transaction log) and serves SELECT traffic while the primary handles writes." },
  { title: "Request Throttling", path: "scalability/request-throttling.html", section: "Scalability & Performance", description: "Request throttling is server-side admission control that limits how much work enters the process at once\u2014usually with semaphores, bounded queues, or backpressure\u2014not how many requests a client may attempt over time." },
  { title: "Sharding Strategies", path: "scalability/sharding-strategies.html", section: "Scalability & Performance", description: "Sharding partitions a dataset across multiple independent database nodes so each shard owns a disjoint subset of keys and serves reads and writes for that subset only." },
  { title: "Vertical Scaling", path: "scalability/vertical-scaling.html", section: "Scalability & Performance", description: "Vertical scaling (scale-up) increases throughput or capacity by giving an existing host more CPU, memory, faster storage, or network bandwidth\u2014not by adding peers." },
  // Search & Retrieval
  { title: "Autocomplete & Suggestions", path: "search/autocomplete.html", section: "Search & Retrieval", description: "Autocomplete (query suggestion or type-ahead) returns ranked term or phrase completions while the user types a prefix, usually within tens of milliseconds per keystroke." },
  { title: "Faceted Search", path: "search/faceted-search.html", section: "Search & Retrieval", description: "Faceted search combines ranked full-text retrieval with dynamic attribute filters whose bucket counts update as users refine a query." },
  { title: "Full-Text Search", path: "search/full-text-search.html", section: "Search & Retrieval", description: "Full-text search is ranked keyword retrieval over analysed text fields using an inverted index." },
  { title: "Geospatial Search", path: "search/geospatial-search.html", section: "Search & Retrieval", description: "Geospatial search is retrieval that filters and ranks results by location\u2014distance, boundaries, and spatial relationships\u2014not only by text relevance." },
  { title: "Hybrid Search", path: "search/hybrid-search.html", section: "Search & Retrieval", description: "Hybrid search runs BM25 and vector kNN in parallel\u2014product search for \u201cnoise cancelling headphones under $200\u201d needs SKU tokens and semantic paraphrases\u2014then fuses ranks so neither signal dominates." },
  { title: "Search Infrastructure", path: "search/search-infrastructure.html", section: "Search & Retrieval", description: "Search infrastructure is how you run retrieval in production\u2014cluster topology, shards, aliases, snapshots, and capacity for lexical plus vector fields on Elasticsearch, OpenSearch, Vespa, or hosted Algolia." },
  { title: "Search Relevance Tuning", path: "search/search-relevance-tuning.html", section: "Search & Retrieval", description: "Search relevance tuning is the disciplined process of measuring and improving how well ranked results match user intent for a query set." },
  { title: "Semantic Search", path: "search/semantic-search.html", section: "Search & Retrieval", description: "Semantic search retrieves by meaning: queries and documents map to dense vectors, and cosine similarity surfaces paraphrases\u2014e.g." },
  // Security Architecture
  { title: "API Security", path: "security/api-security.html", section: "Security Architecture", description: "API security hardens HTTP, GraphQL, and gRPC interfaces against abuse, data leakage, and unauthorised access." },
  { title: "Authentication Fundamentals", path: "security/authentication.html", section: "Security Architecture", description: "Authentication answers whether a claimed identity is genuine before any authorisation or business logic runs." },
  { title: "Authorization Models", path: "security/authorization-models.html", section: "Security Architecture", description: "Authorisation decides what an already-authenticated principal may do with which resources." },
  { title: "Compliance Frameworks", path: "security/compliance-frameworks.html", section: "Security Architecture", description: "Compliance frameworks are structured control sets\u2014SOC 2 Trust Services Criteria, ISO/IEC 27001, PCI DSS, HIPAA\u2014that organizations implement and demonstrate through independent audit." },
  { title: "Container Security", path: "security/container-security.html", section: "Security Architecture", description: "Container security is the discipline of building, deploying, and operating containerized workloads so images are trustworthy, runtimes are constrained, and cluster configuration resists abuse." },
  { title: "Data Security", path: "security/data-security.html", section: "Security Architecture", description: "Data security protects information through its lifecycle\u2014discovery, classification, access control, encryption, masking, retention, and disposal." },
  { title: "Defense in Depth", path: "security/defense-in-depth.html", section: "Security Architecture", description: "Defense in Depth (DiD) layers independent security controls so that defeating one barrier does not expose the entire system." },
  { title: "Encryption Patterns", path: "security/encryption-patterns.html", section: "Security Architecture", description: "Encryption patterns extend beyond default volume and TLS settings to address application-specific threats: envelope encryption with per-object data keys, field-level encryption for regulated columns, tokenisation, searchable-encryption t\u2026" },
  { title: "Encryption at Rest & Transit", path: "security/encryption.html", section: "Security Architecture", description: "Encryption at rest and in transit pairs symmetric protection for stored bits with TLS for data moving across networks." },
  { title: "Identity and Access Management", path: "security/identity-and-access-management.html", section: "Security Architecture", description: "Identity and Access Management (IAM) is the discipline and tooling that governs who and what can access which resources, under which conditions, for how long, and with what audit trail." },
  { title: "Incident Response Architecture", path: "security/incident-response.html", section: "Security Architecture", description: "Incident response (IR) architecture turns detect\u2013triage\u2013contain\u2013eradicate\u2013recover into repeatable playbooks instead of ad-hoc war rooms." },
  { title: "JWT Best Practices", path: "security/jwt-best-practices.html", section: "Security Architecture", description: "JSON Web Tokens (JWTs) are compact, signed claims objects used as access tokens, ID tokens, and service credentials." },
  { title: "Key Management Systems", path: "security/key-management.html", section: "Security Architecture", description: "Key management governs generation, distribution, use, rotation, backup, and destruction of cryptographic keys." },
  { title: "Network Security Architecture", path: "security/network-security.html", section: "Security Architecture", description: "Network security architecture designs north-south and east-west controls\u2014perimeter protection, segmentation, encryption, and monitoring\u2014for cloud and hybrid estates." },
  { title: "Network Segmentation", path: "security/network-segmentation.html", section: "Security Architecture", description: "Network segmentation divides infrastructure into isolated trust zones with explicit allow rules for east-west traffic instead of implicit full mesh reachability." },
  { title: "OAuth2 & OpenID Connect", path: "security/oauth2-openid-connect.html", section: "Security Architecture", description: "OAuth 2.0 is an authorisation framework: a client obtains limited access to a resource on behalf of a resource owner without ever receiving that owner\u2019s password." },
  { title: "RBAC vs ABAC", path: "security/rbac-vs-abac.html", section: "Security Architecture", description: "Role-Based Access Control (RBAC) grants permissions by assigning users to roles, and roles to permissions." },
  { title: "Secret Management", path: "security/secret-management.html", section: "Security Architecture", description: "Secret management centralises the lifecycle of credentials\u2014database passwords, API keys, TLS material, signing keys\u2014outside repositories and long-lived environment variables." },
  { title: "Secure SDLC", path: "security/secure-sdlc.html", section: "Security Architecture", description: "A secure software development lifecycle (Secure SDLC) embeds security activities in requirements, design, implementation, verification, release, and operations\u2014not only in a final gate." },
  { title: "Security Logging & Auditing", path: "security/security-auditing.html", section: "Security Architecture", description: "Security auditing records security-relevant actions\u2014authentication, authorization denials, administrative changes, data access\u2014in tamper-evident stores so teams answer who did what, when, from where, with what result." },
  { title: "Security Headers", path: "security/security-headers.html", section: "Security Architecture", description: "HTTP security headers are outbound directives that tell browsers how to load, frame, and connect to your application." },
  { title: "Supply Chain Security", path: "security/supply-chain-security.html", section: "Security Architecture", description: "Software supply chain security protects every hop from commit to running artifact: source integrity, dependency hygiene, build pipeline trust, registry policy, and deploy-time verification." },
  { title: "Threat Modeling", path: "security/threat-modeling.html", section: "Security Architecture", description: "Threat modeling is a structured design-time exercise that maps what you are building, enumerates how it could be attacked, assigns mitigations, and verifies those mitigations before or during implementation." },
  { title: "WAF & DDoS Protection", path: "security/waf-ddos.html", section: "Security Architecture", description: "A Web Application Firewall (WAF) inspects HTTP and HTTPS traffic at the edge and applies rules to block or challenge requests that match known attack signatures (SQL injection, cross-site scripting, path traversal) or custom policies (ge\u2026" },
  { title: "Zero Trust Architecture", path: "security/zero-trust-architecture.html", section: "Security Architecture", description: "Zero Trust Architecture (ZTA) is a security model in which trust is never granted implicitly from network location, device type, or prior authentication." },
  // Software Engineering Practices
  { title: "API-First Development", path: "software-engineering/api-first-development.html", section: "Software Engineering Practices", description: "API-first development designs and agrees the HTTP (or RPC) contract before implementation begins." },
  { title: "Clean Architecture", path: "software-engineering/clean-architecture.html", section: "Software Engineering Practices", description: "Clean Architecture is Robert C." },
  { title: "Code Review Best Practices", path: "software-engineering/code-review-practices.html", section: "Software Engineering Practices", description: "Code review best practices are the habits and guardrails that make peer review useful at scale: keep changes small enough to read in one sitting, let CI enforce mechanical quality before a human looks, write PR descriptions that explain\u2026" },
  { title: "Code Review Standards", path: "software-engineering/code-review-standards.html", section: "Software Engineering Practices", description: "Code review standards are the written quality bars and merge policies that turn informal review culture into predictable outcomes: which checks must pass in CI, what reviewers must evaluate, how fast review should happen, and when extra\u2026" },
  { title: "Contract Testing", path: "software-engineering/contract-testing.html", section: "Software Engineering Practices", description: "Contract testing verifies that a service provider\u2019s behaviour matches what its consumers depend on, without standing up every dependent system in one integration environment." },
  { title: "DDD Tactical Patterns", path: "software-engineering/ddd.html", section: "Software Engineering Practices", description: "DDD tactical patterns are Eric Evans\u2019s building blocks for expressing one bounded context in code\u2014entities, value objects, aggregate roots, repositories, factories, domain services, and domain events\u2014so invariants execute in the domain c\u2026" },
  { title: "Dependency Management", path: "software-engineering/dependency-management.html", section: "Software Engineering Practices", description: "Dependency management is how a team chooses, versions, audits, and upgrades third-party libraries and runtimes so builds stay reproducible and supply-chain risk stays visible." },
  { title: "Design Patterns", path: "software-engineering/design-patterns.html", section: "Software Engineering Practices", description: "Design patterns are named, reusable micro-architectures for recurring object-oriented problems, documented by Gamma, Helm, Johnson, and Vlissides in Design Patterns: Elements of Reusable Object-Oriented Software (1994) as twenty-three so\u2026" },
  { title: "Documentation Architecture", path: "software-engineering/documentation-architecture.html", section: "Software Engineering Practices", description: "Documentation architecture is how a team organises technical knowledge around a system: which artefacts exist (tutorials, runbooks, API reference, decision logs), where they live relative to code, how they are reviewed and published, and\u2026" },
  { title: "Domain-Driven Design", path: "software-engineering/domain-driven-design.html", section: "Software Engineering Practices", description: "Domain-Driven Design (DDD) is Eric Evans\u2019s approach to building software around a rigorously shared business model, split into strategic design (bounded contexts, context maps, core/supporting domains) and tactical design (entities, valu\u2026" },
  { title: "Evolutionary Architecture", path: "software-engineering/evolutionary-architecture.html", section: "Software Engineering Practices", description: "Evolutionary architecture supports guided, incremental change to software structure while preserving qualities that matter\u2014modularity, security, performance, operability." },
  { title: "Integration Testing", path: "software-engineering/integration-testing.html", section: "Software Engineering Practices", description: "Integration testing verifies that components work together correctly\u2014application code with a real database, HTTP client with a running process, message handler with a broker\u2014without exercising the entire product through the UI." },
  { title: "Refactoring Patterns", path: "software-engineering/refactoring-patterns.html", section: "Software Engineering Practices", description: "Refactoring is a disciplined change to the internal structure of code\u2014moving, renaming, extracting, or simplifying\u2014without altering observable behaviour." },
  { title: "Refactoring Strategy", path: "software-engineering/refactoring-strategy.html", section: "Software Engineering Practices", description: "Refactoring strategy is the programme-level plan for improving structure across modules, services, or entire platforms\u2014not the individual catalog moves in Martin Fowler\u2019s Refactoring, but how those moves are sequenced, funded, measured,\u2026" },
  { title: "SOLID Principles", path: "software-engineering/solid-principles.html", section: "Software Engineering Practices", description: "SOLID is Robert C." },
  { title: "TDD & BDD", path: "software-engineering/tdd-bdd.html", section: "Software Engineering Practices", description: "Test-driven development (TDD) and behavior-driven development (BDD) are complementary practices for specifying software through examples before (or as) code is written." },
  { title: "Technical Debt Management", path: "software-engineering/technical-debt-management.html", section: "Software Engineering Practices", description: "Technical debt is the implied cost of future rework caused by choosing an easier or faster solution now instead of a better long-term design." },
  { title: "Test-Driven Development", path: "software-engineering/test-driven-development.html", section: "Software Engineering Practices", description: "Test-driven development (TDD) is a design practice in which you write an automated test that describes desired behaviour, watch it fail, write the smallest amount of production code that makes it pass, then refactor while keeping tests g\u2026" },
  { title: "Test Pyramids", path: "software-engineering/test-pyramids.html", section: "Software Engineering Practices", description: "The test pyramid is a model for how many tests to write at each level of automation: a wide base of fast unit tests, a narrower band of integration tests that exercise real collaborators (databases, HTTP, messaging), and a thin cap of en\u2026" },
  // Templates
  { title: "Architecture Decision Record (ADR) Template \u2013 System Design Practices", path: "templates/adr.html", section: "Templates", description: "An Architecture Decision Record (ADR) is a short document that captures a single significant architectural decision made during the design or evolution of a software system." },
  { title: "API Contract Template \u2013 System Design Practices", path: "templates/api-contract.html", section: "Templates", description: "An API contract is a formal specification of an API's interface: the endpoints it exposes, the request and response schemas for each, the error codes it returns, the authentication mechanisms it requires, and the service level commitment\u2026" },
  { title: "Capacity Plan Template \u2013 System Design Practices", path: "templates/capacity-plan.html", section: "Templates", description: "A capacity plan is a forward-looking document that analyzes a service's current resource consumption, projects how that consumption will grow over time, and recommends infrastructure changes needed to sustain performance and availability\u2026" },
  { title: "Design Document (Tech Spec) Template \u2013 System Design Practices", path: "templates/design-doc.html", section: "Templates", description: "A Design Document \u2014 also called a Tech Spec, Technical Design Document (TDD), or Engineering Design Doc \u2014 is a structured written proposal that describes how a significant piece of software will be built before work begins." },
  { title: "Incident Postmortem Template \u2013 System Design Practices", path: "templates/postmortem.html", section: "Templates", description: "An incident postmortem (also called a post-incident review, PIR, or retrospective) is a structured document that captures what happened during a significant incident, why it happened, what the impact was, and what the team will do to pre\u2026" },
  { title: "Request for Comments (RFC) Template \u2013 System Design Practices", path: "templates/rfc.html", section: "Templates", description: "A Request for Comments (RFC) is a formal proposal document used to gather structured feedback on a significant technical or process change before it is adopted." },
  { title: "Runbook Template \u2013 System Design Practices", path: "templates/runbook.html", section: "Templates", description: "A runbook is an operational reference document that contains the step-by-step procedures an engineer needs to operate, troubleshoot, and remediate a specific service or system." },
  { title: "SLO Document Template \u2013 System Design Practices", path: "templates/slo-document.html", section: "Templates", description: "A Service Level Objective (SLO) document is a formal specification of the reliability targets for a service, along with the metrics used to measure them, the error budget derived from those targets, and the policies that govern how the e\u2026" },
  { title: "Threat Model Template \u2013 System Design Practices", path: "templates/threat-model.html", section: "Templates", description: "A threat model is a structured security analysis document that identifies what could go wrong with a system from a security perspective: who might attack it, what assets they might target, what techniques they might use, and what mitigat\u2026" },
];
// END SEARCH_INDEX

function initSearch(inputSelector, resultsSelector) {
  const input = document.querySelector(inputSelector);
  const results = document.querySelector(resultsSelector);
  if (!input || !results) return;

  const base = getAssetsBase();
  const status = document.createElement('span');
  status.className = 'visually-hidden';
  status.setAttribute('role', 'status');
  input.after(status);
  input.setAttribute('aria-controls', results.id);

  function close() {
    results.classList.remove('visible');
    status.textContent = '';
  }

  function renderResults() {
    const q = input.value.trim().toLowerCase();
    results.replaceChildren();
    if (q.length < 2) return close();

    // Keep direct title matches ahead of incidental mentions in descriptions.
    const titles = [];
    const mentions = [];
    for (const item of SEARCH_INDEX) {
      const title = item.title.toLowerCase();
      if (title === q) titles.unshift(item);
      else if (title.includes(q)) titles.push(item);
      else if (item.section.toLowerCase().includes(q) || item.description?.toLowerCase().includes(q)) {
        mentions.push(item);
      }
    }
    const matches = titles.concat(mentions).slice(0, 8);

    status.textContent = matches.length ? `Results shown: ${matches.length}` : 'No results';
    if (matches.length === 0) {
      const empty = document.createElement('div');
      empty.setAttribute('role', 'listitem');
      empty.className = 'search-empty';
      const message = document.createElement('p');
      message.textContent = 'No results. Try another term.';
      const clear = document.createElement('button');
      clear.type = 'button';
      clear.className = 'search-empty__action';
      clear.textContent = 'Clear search';
      clear.addEventListener('click', () => {
        input.value = '';
        close();
        input.focus();
      });
      const browse = document.createElement('a');
      browse.href = base + 'index.html#categories';
      browse.textContent = 'Browse categories';
      browse.addEventListener('click', close);
      empty.append(message, clear, browse);
      results.appendChild(empty);
    } else {
      matches.forEach(item => {
        const a = document.createElement('a');
        a.className = 'search-result';
        a.href = base + item.path;
        const title = document.createElement('div');
        title.className = 'search-result__title';
        title.textContent = item.title;
        const path = document.createElement('div');
        path.className = 'search-result__path';
        path.textContent = item.section;
        a.append(title, path);
        const row = document.createElement('div');
        row.setAttribute('role', 'listitem');
        row.appendChild(a);
        results.appendChild(row);
      });
    }
    results.classList.add('visible');
  }

  const search = input.closest('.topnav__search');
  input.addEventListener('input', renderResults);
  input.addEventListener('focus', e => {
    if (!results.contains(e.relatedTarget)) renderResults();
  });
  input.addEventListener('click', () => {
    if (!results.classList.contains('visible')) renderResults();
  });
  function dismissOutside(event) {
    if (results.classList.contains('visible') && !search.contains(event.target)) close();
  }
  document.addEventListener('focusin', dismissOutside);
  document.addEventListener('click', dismissOutside);
  search.addEventListener('keydown', e => {
    if (e.isComposing) return;
    if (e.key === 'Escape' && results.classList.contains('visible')) {
      e.preventDefault();
      input.focus();
      close();
    } else if (e.key === 'Enter' && e.target === input) {
      if (!results.classList.contains('visible')) renderResults();
      results.querySelector('.search-result')?.click();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!results.classList.contains('visible')) renderResults();
      const items = Array.from(results.querySelectorAll('a, button'));
      if (!items.length) return;
      e.preventDefault();
      const next = items.indexOf(e.target) + (e.key === 'ArrowDown' ? 1 : -1);
      (next < 0 ? input : items[Math.min(next, items.length - 1)]).focus();
    }
  });
}

/* 7. Copy Code Blocks
   ============================================================ */
function initCopyCode() {
  document.querySelectorAll('pre').forEach(pre => {
    if (pre.closest('.architecture-diagram')) return;
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.style.cssText = `
      position: absolute;
      top: 0.75rem;
      right: 0.75rem;
      padding: 0.25rem 0.75rem;
      font-size: 0.75rem;
      font-family: inherit;
      font-weight: 600;
      border-radius: var(--radius-sm);
      background: var(--bg-alt);
      color: var(--text-muted);
      border: 1px solid var(--border);
      cursor: pointer;
      transition: background 150ms, color 150ms;
    `;

    pre.style.position = 'relative';
    pre.appendChild(btn);

    btn.addEventListener('click', async () => {
      const code = pre.querySelector('code')?.textContent || pre.textContent;
      try {
        await navigator.clipboard.writeText(code);
        btn.textContent = 'Copied!';
        btn.style.color = 'var(--success)';
        setTimeout(() => {
          btn.textContent = 'Copy';
          btn.style.color = 'var(--text-muted)';
        }, 2000);
      } catch {
        btn.textContent = 'Error';
      }
    });
  });
}

/* 8. Mermaid architecture diagrams
   ============================================================ */
let mermaidLoadPromise = null;
let diagramRender = Promise.resolve();
const diagramSources = new WeakMap();

function getAssetsBase() {
  const css = document.querySelector('link[href*="assets/css/main.css"]');
  if (css) {
    return css.getAttribute('href').replace(/assets\/css\/main\.css.*$/, '');
  }
  return '';
}

function loadMermaid() {
  if (window.mermaid) return Promise.resolve();
  if (mermaidLoadPromise) return mermaidLoadPromise;
  mermaidLoadPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = getAssetsBase() + 'assets/vendor/mermaid.min.js';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Failed to load Mermaid'));
    document.head.appendChild(s);
  });
  return mermaidLoadPromise;
}

function initMermaidDiagrams() {
  const blocks = document.querySelectorAll('.architecture-diagram .mermaid');
  if (!blocks.length) return;
  // Theme changes can arrive while the previous SVG is still being drawn.
  diagramRender = diagramRender.then(() => renderDiagrams(blocks));
  return diagramRender;
}

function showTextDiagram(block) {
  const figure = block.closest('.architecture-diagram');
  figure.classList.add('architecture-diagram--fallback');
  const fallback = figure.querySelector('details');
  if (fallback) fallback.open = true;
}

async function renderDiagrams(blocks) {
  try {
    await loadMermaid();
  } catch {
    blocks.forEach(showTextDiagram);
    return;
  }
  const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'default';
  const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#3b82f6';
  const surface = getComputedStyle(document.documentElement).getPropertyValue('--surface').trim() || '#ffffff';
  const text = getComputedStyle(document.documentElement).getPropertyValue('--text').trim() || '#1e293b';
  mermaid.initialize({
    startOnLoad: false,
    theme,
    securityLevel: 'strict',
    fontFamily: 'var(--font-sans)',
    flowchart: { useMaxWidth: true, htmlLabels: true, curve: 'basis', padding: 12 },
    sequence: { useMaxWidth: true },
    themeVariables: {
      primaryColor: surface,
      primaryTextColor: text,
      lineColor: primary,
      secondaryColor: surface,
      tertiaryColor: surface,
    },
  });
  for (const block of blocks) {
    if (!diagramSources.has(block)) diagramSources.set(block, block.textContent);
    block.removeAttribute('data-processed');
    block.textContent = diagramSources.get(block);
    try {
      await mermaid.run({ nodes: [block] });
      block.closest('.architecture-diagram').classList.remove('architecture-diagram--fallback');
      const svg = block.querySelector('svg');
      svg?.setAttribute('aria-hidden', 'true');
      svg?.setAttribute('role', 'presentation');
    } catch {
      showTextDiagram(block);
    }
  }
}

/* 9. Auto-generate IDs for headings
   ============================================================ */
function slugify(text) {
  return text.toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

function initHeadingIds() {
  document.querySelectorAll('.article-content h2, .article-content h3').forEach(h => {
    if (!h.id) {
      h.id = slugify(h.textContent);
    }
  });
}

function initChecklists() {
  document.querySelectorAll('ul.checklist').forEach((list, listIndex) => {
    list.querySelectorAll(':scope > li').forEach((li, i) => {
      if (li.querySelector('input[type="checkbox"]')) return;
      const key = `sa-check:${location.pathname}:${listIndex}:${i}`;
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.id = `sa-check-${listIndex}-${i}`;
      try { box.checked = localStorage.getItem(key) === '1'; } catch { /* ignore */ }
      const label = document.createElement('label');
      label.htmlFor = box.id;
      while (li.firstChild) label.appendChild(li.firstChild);
      li.append(box, label);
      box.addEventListener('change', () => {
        try { localStorage.setItem(key, box.checked ? '1' : '0'); } catch { /* ignore */ }
      });
    });
  });
}

function initMobileToc() {
  const aside = document.querySelector('.article-aside');
  const header = document.querySelector('.article-header');
  const layout = document.querySelector('.article-layout');
  if (!aside || !header || !layout) return;
  const title = aside.querySelector('.toc__title');
  const list = aside.querySelector('.toc__list');
  if (!title || !list) return;
  list.id ||= 'article-sections';
  const mq = window.matchMedia('(max-width: 1100px)');

  function place() {
    const existing = title.querySelector('.toc__toggle');
    if (mq.matches) {
      header.insertAdjacentElement('afterend', aside);
      aside.classList.add('is-inline');
      if (!existing) {
        const label = title.textContent.trim() || 'On this page';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'toc__toggle';
        btn.textContent = label;
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', list.id);
        title.textContent = '';
        title.appendChild(btn);
        btn.addEventListener('click', () => {
          const open = aside.classList.toggle('is-open');
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
      }
    } else {
      layout.appendChild(aside);
      aside.classList.remove('is-inline', 'is-open');
      if (existing) {
        title.textContent = existing.textContent;
      }
    }
  }

  list.addEventListener('click', event => {
    if (!mq.matches || !event.target.closest('a') || event.ctrlKey || event.metaKey || event.shiftKey) return;
    aside.classList.remove('is-open');
    title.querySelector('.toc__toggle').setAttribute('aria-expanded', 'false');
  });
  place();
  mq.addEventListener('change', place);
}

/* 10. Init all
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  initSidebar();
  highlightActiveSidebarLink();
  initReadingProgress();
  initHeadingIds();
  initTocHighlight();
  initMobileToc();
  initChecklists();
  initCopyCode();
  initMermaidDiagrams();
  initSearch('#topSearch', '#topSearchResults');
});
