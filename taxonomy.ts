import type { SkillRecommendation } from '../src/types.ts';

export type SkillCategoryKey =
  | 'programmingLanguages'
  | 'frameworksAndTools'
  | 'technicalSkills'
  | 'softSkills';

export interface SkillDefinition {
  canonical: string;
  category: SkillCategoryKey;
  aliases: string[];
  whyItMatters: string;
  learningTopics: string[];
  roadmapSteps: string[];
  estimatedWeeks: number;
}

export const SKILL_TAXONOMY: SkillDefinition[] = [
  // Programming Languages
  {
    canonical: 'Python',
    category: 'programmingLanguages',
    aliases: ['python', 'python3', 'py'],
    whyItMatters: 'Python is the primary language for backend APIs, data science, automation, and machine learning pipelines.',
    learningTopics: ['Data structures & comprehensions', 'Object-oriented Python', 'Virtual environments & typing', 'Async I/O'],
    roadmapSteps: [
      'Master variables, loops, functions, lists, and dictionaries.',
      'Build CLI scripts using modules, file I/O, and exception handling.',
      'Practice OOP classes, type hints, and pytest unit testing.',
      'Build a REST API or data processing pipeline project.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'TypeScript',
    category: 'programmingLanguages',
    aliases: ['typescript', 'ts'],
    whyItMatters: 'TypeScript adds static type safety to JavaScript, preventing runtime bugs in large frontend and Node.js applications.',
    learningTopics: ['Interfaces & type aliases', 'Generics & union types', 'Type narrowing', 'Strict tsconfig patterns'],
    roadmapSteps: [
      'Convert an existing JavaScript project to strict TypeScript.',
      'Learn interfaces, union types, and typed React props/state.',
      'Practice generic utility types and typed API response schemas.',
      'Configure zero-error builds with tsc --noEmit.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'JavaScript',
    category: 'programmingLanguages',
    aliases: ['javascript', 'js', 'es6', 'ecmascript'],
    whyItMatters: 'JavaScript powers interactive web interfaces and full-stack Node.js services.',
    learningTopics: ['ES6+ syntax & destructuring', 'Promises & async/await', 'DOM manipulation & Fetch API', 'Closures & event loop'],
    roadmapSteps: [
      'Learn modern ES6 syntax, array methods (map, filter, reduce), and scope.',
      'Practice asynchronous programming with Promises, async/await, and fetch.',
      'Build interactive browser apps with event handling and state management.',
      'Explore modular code organization and error handling.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'SQL',
    category: 'programmingLanguages',
    aliases: ['sql', 't-sql', 'pl/sql', 'structured query language'],
    whyItMatters: 'SQL is essential for querying, joining, aggregating, and managing relational databases across analytics and engineering roles.',
    learningTopics: ['SELECT, WHERE & GROUP BY', 'INNER/LEFT JOINs', 'Window functions & CTEs', 'Indexing & query optimization'],
    roadmapSteps: [
      'Practice filtering, sorting, and aggregate functions on sample tables.',
      'Master multi-table JOINs and subqueries.',
      'Write Common Table Expressions (CTEs) and window functions.',
      'Design normalized schemas with primary and foreign keys.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Java',
    category: 'programmingLanguages',
    aliases: ['java', 'jdk', 'jvm'],
    whyItMatters: 'Java is widely used for scalable enterprise backends, microservices, and Android systems.',
    learningTopics: ['OOP & collections framework', 'Streams & lambdas', 'Exception handling', 'Maven/Gradle build tools'],
    roadmapSteps: [
      'Learn Java syntax, classes, inheritance, and interfaces.',
      'Master List, Set, Map, and Java Streams API.',
      'Build a multi-layered console or REST service with unit tests.',
      'Connect Java applications to SQL databases via JDBC or JPA.'
    ],
    estimatedWeeks: 4,
  },
  {
    canonical: 'C++',
    category: 'programmingLanguages',
    aliases: ['c++', 'cpp'],
    whyItMatters: 'C++ is critical for high-performance systems, quantitative computing, game engines, and algorithmic interviews.',
    learningTopics: ['Pointers & memory management', 'STL containers & algorithms', 'Templates & RAII', 'Object-oriented design'],
    roadmapSteps: [
      'Understand pointers, references, stack vs heap allocation.',
      'Practice Standard Template Library (vector, map, set, sort).',
      'Solve data structures and algorithm problems in C++.',
      'Build a performance-focused utility using smart pointers.'
    ],
    estimatedWeeks: 5,
  },
  {
    canonical: 'C#',
    category: 'programmingLanguages',
    aliases: ['c#', 'csharp', '.net', 'dotnet'],
    whyItMatters: 'C# and .NET power enterprise web services, cloud APIs, and cross-platform applications.',
    learningTopics: ['LINQ queries', 'Async/await tasks', 'ASP.NET Core Web API', 'Dependency injection'],
    roadmapSteps: [
      'Learn C# classes, properties, and collection types.',
      'Use LINQ for expressive data filtering and transformation.',
      'Build an ASP.NET Core REST API with Entity Framework.',
      'Write xUnit integration tests for endpoints.'
    ],
    estimatedWeeks: 4,
  },
  {
    canonical: 'Go',
    category: 'programmingLanguages',
    aliases: ['golang', 'go language'],
    whyItMatters: 'Go excels at building fast, concurrent cloud-native microservices, CLIs, and distributed infrastructure.',
    learningTopics: ['Goroutines & channels', 'Interfaces & structs', 'Error handling idioms', 'Standard net/http library'],
    roadmapSteps: [
      'Learn Go syntax, slices, maps, structs, and interfaces.',
      'Practice concurrency with goroutines, channels, and waitgroups.',
      'Build a JSON REST service using net/http or Gin.',
      'Add table-driven unit tests and benchmarks.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'R',
    category: 'programmingLanguages',
    aliases: ['r programming', 'rstudio', 'tidyverse', 'ggplot2'],
    whyItMatters: 'R is a specialized statistical computing language valued in biostatistics, academic research, and exploratory analytics.',
    learningTopics: ['Data frames & tidyverse', 'dplyr data wrangling', 'ggplot2 visualization', 'Statistical hypothesis testing'],
    roadmapSteps: [
      'Learn R vectors, lists, and data frames in RStudio.',
      'Clean and transform datasets with dplyr and tidyr.',
      'Create publication-ready plots using ggplot2.',
      'Perform regression and statistical tests on real datasets.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'Bash',
    category: 'programmingLanguages',
    aliases: ['bash', 'shell scripting', 'zsh', 'sh'],
    whyItMatters: 'Shell scripting automates deployment pipelines, server diagnostics, and repeatable developer workflows.',
    learningTopics: ['Pipes & redirection', 'Grep, awk & sed', 'Variables & conditionals', 'Process & permission management'],
    roadmapSteps: [
      'Navigate filesystems and chain commands with pipes.',
      'Automate repetitive tasks using bash scripts with arguments.',
      'Use grep, curl, and jq to inspect logs and API responses.',
      'Schedule and debug automated environment setup scripts.'
    ],
    estimatedWeeks: 1,
  },

  // Frameworks & Tools
  {
    canonical: 'React',
    category: 'frameworksAndTools',
    aliases: ['react', 'reactjs', 'react.js', 'react 19', 'react 18'],
    whyItMatters: 'React is the leading library for building component-driven, responsive single-page web applications.',
    learningTopics: ['Functional components & JSX', 'Hooks (useState, useEffect, useMemo)', 'State management & routing', 'Performance & accessibility'],
    roadmapSteps: [
      'Build reusable components using JSX, props, and state.',
      'Master hooks for data fetching, side effects, and form handling.',
      'Structure multi-view navigation and shared state cleanly.',
      'Connect React UI to REST APIs with loading and error states.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'Next.js',
    category: 'frameworksAndTools',
    aliases: ['nextjs', 'next.js'],
    whyItMatters: 'Next.js enables production React apps with server-side rendering, routing, and full-stack API handlers.',
    learningTopics: ['App Router & layouts', 'Server vs Client components', 'Route handlers & middleware', 'Static & dynamic rendering'],
    roadmapSteps: [
      'Set up file-based routing with layouts and dynamic segments.',
      'Separate server data fetching from interactive client components.',
      'Implement API route handlers and form actions.',
      'Optimize metadata, images, and production builds.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Node.js',
    category: 'frameworksAndTools',
    aliases: ['node', 'nodejs', 'node.js'],
    whyItMatters: 'Node.js allows teams to build fast, event-driven backend APIs and tooling using JavaScript/TypeScript.',
    learningTopics: ['Event loop & streams', 'File system & path APIs', 'Environment & process management', 'REST service architecture'],
    roadmapSteps: [
      'Understand Node modules, npm scripts, and async file/network I/O.',
      'Build HTTP servers and parse JSON/multipart payloads.',
      'Connect Node services to SQLite or PostgreSQL databases.',
      'Implement structured error handling and request validation.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Express',
    category: 'frameworksAndTools',
    aliases: ['express', 'expressjs', 'express.js'],
    whyItMatters: 'Express is a foundational minimalist web framework for routing, middleware, and REST APIs in Node.js.',
    learningTopics: ['Middleware pipelines', 'Router modularization', 'Auth & validation guards', 'Error-handling middleware'],
    roadmapSteps: [
      'Create GET/POST/DELETE routes with JSON request parsing.',
      'Write authentication and validation middleware functions.',
      'Organize routes, controllers, and database access cleanly.',
      'Add rate limiting, CORS policies, and centralized error responses.'
    ],
    estimatedWeeks: 1,
  },
  {
    canonical: 'FastAPI',
    category: 'frameworksAndTools',
    aliases: ['fastapi'],
    whyItMatters: 'FastAPI is a modern, high-performance Python API framework with automatic OpenAPI docs and Pydantic validation.',
    learningTopics: ['Path & query parameters', 'Pydantic request models', 'Dependency injection', 'Async endpoints & file uploads'],
    roadmapSteps: [
      'Create your first FastAPI app and explore automatic Swagger docs.',
      'Define Pydantic schemas for strict input/output validation.',
      'Build file upload endpoints and connect to SQLite/PostgreSQL.',
      'Add JWT authentication and pytest API test coverage.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Django',
    category: 'frameworksAndTools',
    aliases: ['django', 'django rest framework', 'drf'],
    whyItMatters: 'Django provides a batteries-included Python framework with built-in ORM, admin panel, and authentication.',
    learningTopics: ['Models & migrations', 'Django ORM queries', 'Views & serializers', 'Built-in auth & permissions'],
    roadmapSteps: [
      'Configure a Django project, apps, and SQLite models.',
      'Run database migrations and explore the Django admin.',
      'Build REST endpoints with Django REST Framework.',
      'Implement user permissions and automated test cases.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'Flask',
    category: 'frameworksAndTools',
    aliases: ['flask'],
    whyItMatters: 'Flask is a lightweight Python micro-framework ideal for rapid APIs, ML model serving, and prototypes.',
    learningTopics: ['Blueprints & routing', 'Request/response lifecycle', 'Jinja templates & JSON APIs', 'SQLAlchemy integration'],
    roadmapSteps: [
      'Build simple REST routes returning JSON responses.',
      'Structure larger apps with Flask Blueprints.',
      'Integrate SQLAlchemy for database persistence.',
      'Serve a trained ML model behind a validated POST endpoint.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Tailwind CSS',
    category: 'frameworksAndTools',
    aliases: ['tailwind', 'tailwindcss', 'tailwind css'],
    whyItMatters: 'Tailwind CSS accelerates consistent, responsive UI development using utility-first design tokens.',
    learningTopics: ['Flexbox & Grid layouts', 'Responsive breakpoints', 'Design tokens & spacing', 'Accessible focus states'],
    roadmapSteps: [
      'Learn spacing, typography, and color utility classes.',
      'Build responsive multi-column layouts with grid and flex.',
      'Style accessible interactive states (hover, focus-visible, disabled).',
      'Create clean, consistent component patterns without CSS bloat.'
    ],
    estimatedWeeks: 1,
  },
  {
    canonical: 'Docker',
    category: 'frameworksAndTools',
    aliases: ['docker', 'dockerfile', 'docker-compose', 'containers'],
    whyItMatters: 'Docker packages apps and dependencies into reproducible containers across local development and cloud production.',
    learningTopics: ['Dockerfiles & multi-stage builds', 'Container networking & volumes', 'Docker Compose', 'Image optimization'],
    roadmapSteps: [
      'Write a Dockerfile for a Python or Node.js web service.',
      'Build images, run containers, and map ports/volumes.',
      'Orchestrate an app + database stack using Docker Compose.',
      'Shrink production images with multi-stage builds.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Kubernetes',
    category: 'frameworksAndTools',
    aliases: ['kubernetes', 'k8s', 'kubectl', 'helm'],
    whyItMatters: 'Kubernetes orchestrates containerized workloads at scale with automated scaling, rollouts, and health checks.',
    learningTopics: ['Pods, Deployments & Services', 'ConfigMaps & Secrets', 'Ingress & autoscaling', 'Health probes'],
    roadmapSteps: [
      'Run a local cluster with minikube or kind and learn kubectl basics.',
      'Write Deployment and Service YAML manifests for a containerized app.',
      'Configure liveness/readiness probes and environment secrets.',
      'Explore rolling updates and Horizontal Pod Autoscaling.'
    ],
    estimatedWeeks: 4,
  },
  {
    canonical: 'AWS',
    category: 'frameworksAndTools',
    aliases: ['aws', 'amazon web services', 'ec2', 's3', 'lambda', 'rds', 'ecs'],
    whyItMatters: 'AWS is the most widely adopted cloud platform for hosting scalable APIs, storage, and ML workloads.',
    learningTopics: ['IAM roles & least privilege', 'S3 object storage', 'EC2, ECS & Lambda compute', 'RDS & CloudWatch'],
    roadmapSteps: [
      'Learn IAM users, roles, and billing alerts.',
      'Host static files on S3 and deploy an API on EC2 or Lambda.',
      'Connect services to managed RDS or DynamoDB storage.',
      'Monitor logs and metrics in Amazon CloudWatch.'
    ],
    estimatedWeeks: 4,
  },
  {
    canonical: 'GCP',
    category: 'frameworksAndTools',
    aliases: ['gcp', 'google cloud', 'google cloud platform', 'cloud run', 'bigquery'],
    whyItMatters: 'Google Cloud Platform provides serverless containers (Cloud Run), BigQuery analytics, and Vertex AI tooling.',
    learningTopics: ['Cloud Run serverless containers', 'Cloud SQL & Cloud Storage', 'BigQuery analytics', 'IAM permissions'],
    roadmapSteps: [
      'Containerize a web API and deploy it to Cloud Run.',
      'Store uploads securely in Google Cloud Storage buckets.',
      'Query large analytical datasets using BigQuery SQL.',
      'Manage service accounts and secret environment variables.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'Azure',
    category: 'frameworksAndTools',
    aliases: ['azure', 'microsoft azure'],
    whyItMatters: 'Microsoft Azure is heavily used by enterprise engineering and data teams for cloud hosting and MLOps.',
    learningTopics: ['Azure App Service', 'Azure Blob Storage', 'Azure SQL & Cosmos DB', 'Azure DevOps pipelines'],
    roadmapSteps: [
      'Understand Azure resource groups and role-based access.',
      'Deploy a web application to Azure App Service.',
      'Configure Blob Storage and managed SQL connections.',
      'Set up automated deployments with GitHub Actions or Azure Pipelines.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'Git',
    category: 'frameworksAndTools',
    aliases: ['git', 'github', 'gitlab', 'version control'],
    whyItMatters: 'Git is mandatory in every engineering team for branching, code reviews, and collaborative version history.',
    learningTopics: ['Branching & merging', 'Pull requests & code review', 'Rebasing & conflict resolution', 'Commit hygiene'],
    roadmapSteps: [
      'Practice clone, status, add, commit, and push workflows.',
      'Create feature branches and open clean pull requests on GitHub.',
      'Resolve merge conflicts confidently.',
      'Use .gitignore and meaningful commit messages.'
    ],
    estimatedWeeks: 1,
  },
  {
    canonical: 'CI/CD',
    category: 'frameworksAndTools',
    aliases: ['ci/cd', 'cicd', 'github actions', 'jenkins', 'continuous integration', 'continuous deployment'],
    whyItMatters: 'CI/CD automates linting, testing, and deployment on every commit to catch regressions early.',
    learningTopics: ['Automated test workflows', 'Build & artifact caching', 'Environment secrets', 'Zero-downtime deploys'],
    roadmapSteps: [
      'Create a GitHub Actions workflow that runs tests on every PR.',
      'Add TypeScript type-checking and linting gates.',
      'Build and push Docker images automatically on main branch merges.',
      'Configure staging and production deployment environments.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'PostgreSQL',
    category: 'frameworksAndTools',
    aliases: ['postgresql', 'postgres', 'psql'],
    whyItMatters: 'PostgreSQL is the gold-standard relational database for production applications, JSONB storage, and analytics.',
    learningTopics: ['Relational modeling & constraints', 'B-Tree & GIN indexes', 'EXPLAIN ANALYZE profiling', 'Transactions & ACID'],
    roadmapSteps: [
      'Install PostgreSQL locally and create normalized tables.',
      'Practice foreign keys, constraints, and multi-table JOIN queries.',
      'Inspect slow queries with EXPLAIN ANALYZE and add indexes.',
      'Integrate PostgreSQL with your backend using parameterized queries.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'SQLite',
    category: 'frameworksAndTools',
    aliases: ['sqlite', 'sqlite3'],
    whyItMatters: 'SQLite is an ultra-reliable embedded SQL database ideal for local persistence, rapid full-stack apps, and edge deployments.',
    learningTopics: ['Schema design & migrations', 'WAL mode & concurrency', 'Prepared statements', 'SQLite indexing'],
    roadmapSteps: [
      'Design relational tables and foreign keys in SQLite.',
      'Execute parameterized CRUD operations from Python or Node.js.',
      'Enable WAL mode and add indexes for common lookup columns.',
      'Back up and inspect database files cleanly.'
    ],
    estimatedWeeks: 1,
  },
  {
    canonical: 'MongoDB',
    category: 'frameworksAndTools',
    aliases: ['mongodb', 'mongo', 'nosql'],
    whyItMatters: 'MongoDB stores flexible JSON-like documents for rapidly evolving schemas and content-heavy apps.',
    learningTopics: ['Document modeling', 'Aggregation pipelines', 'Indexing & query operators', 'Mongoose / PyMongo'],
    roadmapSteps: [
      'Design document collections (embedding vs referencing).',
      'Run CRUD queries and filters with MongoDB Compass or shell.',
      'Build multi-stage aggregation pipelines for analytics.',
      'Add compound indexes and input sanitization against operator injection.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Redis',
    category: 'frameworksAndTools',
    aliases: ['redis', 'caching'],
    whyItMatters: 'Redis delivers sub-millisecond in-memory caching, rate limiting, and session/queue storage.',
    learningTopics: ['Key-value & TTL expiration', 'Hashes, lists & sorted sets', 'Cache-aside pattern', 'Rate limiting'],
    roadmapSteps: [
      'Run Redis locally and practice basic GET/SET with expiration TTLs.',
      'Implement a cache-aside layer in front of a database endpoint.',
      'Use sorted sets or counters for API rate limiting.',
      'Understand cache invalidation trade-offs.'
    ],
    estimatedWeeks: 1,
  },
  {
    canonical: 'TensorFlow',
    category: 'frameworksAndTools',
    aliases: ['tensorflow', 'keras', 'tf'],
    whyItMatters: 'TensorFlow is a production-grade deep learning framework for training and deploying neural networks.',
    learningTopics: ['Tensors & automatic differentiation', 'Keras Sequential/Functional API', 'CNNs & transfer learning', 'Model export & serving'],
    roadmapSteps: [
      'Build a tabular classification model with Keras layers.',
      'Train an image classifier using transfer learning (MobileNet/ResNet).',
      'Track validation loss and prevent overfitting with dropout/callbacks.',
      'Export and serve predictions via a Python API.'
    ],
    estimatedWeeks: 4,
  },
  {
    canonical: 'PyTorch',
    category: 'frameworksAndTools',
    aliases: ['pytorch', 'torch'],
    whyItMatters: 'PyTorch is the dominant deep learning framework across AI research, NLP transformers, and modern ML engineering.',
    learningTopics: ['Tensors & Autograd', 'nn.Module & training loops', 'Datasets & DataLoaders', 'Fine-tuning pretrained models'],
    roadmapSteps: [
      'Learn tensor operations, GPU device placement, and autograd.',
      'Write a custom nn.Module and full training/validation loop.',
      'Use Dataset and DataLoader for mini-batch training.',
      'Fine-tune a pretrained vision or NLP model on a real dataset.'
    ],
    estimatedWeeks: 4,
  },
  {
    canonical: 'Scikit-Learn',
    category: 'frameworksAndTools',
    aliases: ['scikit-learn', 'sklearn', 'scikit learn'],
    whyItMatters: 'Scikit-Learn is the core Python library for classical machine learning, preprocessing, and model evaluation.',
    learningTopics: ['Train/test split & cross-validation', 'Pipelines & ColumnTransformer', 'Classification & regression models', 'Precision, recall, F1 & ROC-AUC'],
    roadmapSteps: [
      'Preprocess numerical and categorical features with Pipeline.',
      'Train baseline models (Logistic Regression, Random Forest, XGBoost).',
      'Evaluate models using cross-validation and confusion matrices.',
      'Tune hyperparameters with GridSearchCV or RandomizedSearchCV.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Pandas',
    category: 'frameworksAndTools',
    aliases: ['pandas', 'dataframe'],
    whyItMatters: 'Pandas is indispensable for cleaning, transforming, merging, and summarizing tabular datasets in Python.',
    learningTopics: ['DataFrames & indexing', 'Missing data imputation', 'GroupBy aggregations & merges', 'Time-series resampling'],
    roadmapSteps: [
      'Load CSV/JSON files and inspect missing or malformed rows.',
      'Filter, sort, and vectorize column transformations cleanly.',
      'Aggregate metrics with groupby and merge relational tables.',
      'Export cleaned feature tables for visualization or ML modeling.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'NumPy',
    category: 'frameworksAndTools',
    aliases: ['numpy', 'np'],
    whyItMatters: 'NumPy provides fast vectorized array math that underpins the entire Python data science ecosystem.',
    learningTopics: ['N-dimensional arrays & broadcasting', 'Vectorized operations', 'Linear algebra & dot products', 'Random sampling'],
    roadmapSteps: [
      'Create and slice 1D/2D NumPy arrays.',
      'Replace slow Python loops with vectorized broadcasting.',
      'Compute matrix multiplications and cosine similarity.',
      'Use NumPy alongside Pandas and Scikit-Learn.'
    ],
    estimatedWeeks: 1,
  },
  {
    canonical: 'Hugging Face',
    category: 'frameworksAndTools',
    aliases: ['hugging face', 'huggingface', 'transformers'],
    whyItMatters: 'Hugging Face provides pretrained transformer models, tokenizers, and datasets for modern NLP and GenAI.',
    learningTopics: ['Tokenizers & pipelines', 'Embeddings & semantic search', 'Fine-tuning BERT/LLMs', 'Model hub evaluation'],
    roadmapSteps: [
      'Run zero-shot and classification tasks with transformers pipeline.',
      'Generate sentence embeddings to compare document similarity.',
      'Fine-tune a compact transformer on domain text.',
      'Deploy inference cleanly with batching and caching.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'LangChain',
    category: 'frameworksAndTools',
    aliases: ['langchain', 'langgraph', 'rag'],
    whyItMatters: 'LangChain and RAG patterns help engineers structure retrieval-augmented generation and tool-calling LLM apps.',
    learningTopics: ['Prompt templates & structured outputs', 'Document chunking & vector search', 'Retrieval-Augmented Generation (RAG)', 'Evaluation & guardrails'],
    roadmapSteps: [
      'Build structured JSON extraction prompts with strict schemas.',
      'Chunk PDF documents and index embeddings for semantic retrieval.',
      'Combine retrieved context with grounded citations.',
      'Evaluate hallucination rate and latency.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Tableau',
    category: 'frameworksAndTools',
    aliases: ['tableau'],
    whyItMatters: 'Tableau enables analysts to build interactive executive dashboards and visual business stories.',
    learningTopics: ['Calculated fields & parameters', 'Interactive filters & actions', 'Dashboard layout design', 'Data blending'],
    roadmapSteps: [
      'Connect Tableau Public to a multi-table CSV/SQL dataset.',
      'Build bar, line, scatter, and geographic charts.',
      'Create calculated KPI metrics and interactive dashboard filters.',
      'Publish a clean portfolio dashboard with clear storytelling.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Power BI',
    category: 'frameworksAndTools',
    aliases: ['power bi', 'powerbi', 'dax'],
    whyItMatters: 'Power BI is widely adopted by analytics teams for self-service BI reporting and DAX metric modeling.',
    learningTopics: ['Power Query transformations', 'Star schema data modeling', 'DAX measures', 'Interactive report design'],
    roadmapSteps: [
      'Clean raw datasets using Power Query.',
      'Build a star-schema relationship model between fact and dimension tables.',
      'Write core DAX measures (SUMX, CALCULATE, YoY growth).',
      'Design an accessible, uncluttered executive report.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'REST API',
    category: 'frameworksAndTools',
    aliases: ['rest api', 'restful', 'rest apis', 'http apis', 'openapi', 'swagger'],
    whyItMatters: 'RESTful API design is fundamental for connecting frontend apps, mobile clients, and backend services.',
    learningTopics: ['HTTP methods & status codes', 'Resource-oriented URLs', 'Pagination, filtering & validation', 'Authentication & OpenAPI docs'],
    roadmapSteps: [
      'Design clean endpoints using proper GET/POST/PUT/DELETE semantics.',
      'Return consistent JSON error payloads and HTTP status codes.',
      'Validate request payloads and document endpoints with OpenAPI.',
      'Test API workflows with curl, Postman, or automated integration tests.'
    ],
    estimatedWeeks: 1,
  },
  {
    canonical: 'GraphQL',
    category: 'frameworksAndTools',
    aliases: ['graphql', 'apollo'],
    whyItMatters: 'GraphQL lets clients query exact data shapes in a single request, reducing over-fetching in complex UIs.',
    learningTopics: ['Schemas, queries & mutations', 'Resolvers & context', 'N+1 DataLoader optimization', 'Type-safe client hooks'],
    roadmapSteps: [
      'Define a GraphQL schema with types, queries, and mutations.',
      'Implement resolvers backed by a relational database.',
      'Solve N+1 query bottlenecks using DataLoader.',
      'Connect a React frontend with typed GraphQL queries.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Linux',
    category: 'frameworksAndTools',
    aliases: ['linux', 'ubuntu', 'unix'],
    whyItMatters: 'Linux powers nearly all cloud servers, containers, and production ML/backend environments.',
    learningTopics: ['File permissions & processes', 'Systemd & logs', 'SSH & networking tools', 'Package management'],
    roadmapSteps: [
      'Practice file navigation, chmod/chown permissions, and process inspection.',
      'Inspect system logs and resource usage (top, df, ps, journalctl).',
      'Troubleshoot ports and HTTP connectivity with ss and curl.',
      'Deploy a web server behind systemd or Docker on Linux.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Terraform',
    category: 'frameworksAndTools',
    aliases: ['terraform', 'iac', 'infrastructure as code'],
    whyItMatters: 'Terraform manages cloud infrastructure declaratively in version control for repeatable, auditable deployments.',
    learningTopics: ['Providers & resources', 'State files & remote backends', 'Reusable modules', 'Plan & apply workflows'],
    roadmapSteps: [
      'Write a minimal Terraform config to provision a cloud storage bucket.',
      'Understand terraform plan, apply, and remote state locking.',
      'Parameterize environments using variables and modules.',
      'Integrate terraform validate/plan checks into CI.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Figma',
    category: 'frameworksAndTools',
    aliases: ['figma'],
    whyItMatters: 'Figma bridges design and frontend engineering with inspectable specs, auto-layout systems, and design tokens.',
    learningTopics: ['Auto-layout frames', 'Component variants', 'Typography & color styles', 'Dev mode handoff'],
    roadmapSteps: [
      'Build responsive wireframes using Figma Auto Layout.',
      'Create reusable button, input, and card components.',
      'Define consistent color and typography variables.',
      'Translate Figma spacing and specs directly into Tailwind CSS.'
    ],
    estimatedWeeks: 1,
  },

  // Technical Skills
  {
    canonical: 'Machine Learning',
    category: 'technicalSkills',
    aliases: ['machine learning', 'ml', 'supervised learning', 'unsupervised learning'],
    whyItMatters: 'Machine learning enables predictive modeling, classification, and intelligent recommendation systems.',
    learningTopics: ['Supervised vs unsupervised learning', 'Feature engineering & bias-variance', 'Model evaluation metrics', 'Overfitting & regularization'],
    roadmapSteps: [
      'Understand linear/logistic regression and decision trees intuitively.',
      'Practice end-to-end preprocessing, training, and cross-validation.',
      'Compare models with precision, recall, F1, and ROC-AUC.',
      'Deploy a complete ML prediction project with reproducible notebooks.'
    ],
    estimatedWeeks: 4,
  },
  {
    canonical: 'Deep Learning',
    category: 'technicalSkills',
    aliases: ['deep learning', 'neural networks', 'cnn', 'rnn', 'transformers'],
    whyItMatters: 'Deep learning powers computer vision, natural language understanding, and multimodal AI systems.',
    learningTopics: ['Backpropagation & optimization', 'CNNs for vision', 'Transformers & attention', 'Transfer learning'],
    roadmapSteps: [
      'Implement a multi-layer perceptron from scratch and in PyTorch.',
      'Train CNNs on image classification tasks.',
      'Study self-attention and fine-tune pretrained transformers.',
      'Monitor training curves and tune learning rates.'
    ],
    estimatedWeeks: 5,
  },
  {
    canonical: 'Natural Language Processing',
    category: 'technicalSkills',
    aliases: ['natural language processing', 'nlp', 'text mining', 'named entity recognition', 'ner', 'tf-idf', 'llm', 'llms'],
    whyItMatters: 'NLP powers resume parsing, semantic search, document summarization, and conversational AI applications.',
    learningTopics: ['Tokenization & text normalization', 'TF-IDF & cosine similarity', 'Embeddings & semantic matching', 'LLM structured extraction'],
    roadmapSteps: [
      'Build a keyword/TF-IDF text similarity matcher in Python.',
      'Practice Named Entity Recognition and regex pattern extraction.',
      'Generate dense embeddings to rank semantic similarity.',
      'Combine deterministic rules with LLM structured JSON extraction.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'Data Analysis',
    category: 'technicalSkills',
    aliases: ['data analysis', 'data analytics', 'exploratory data analysis', 'eda'],
    whyItMatters: 'Data analysis transforms raw operational records into clear metrics, anomalies, and business decisions.',
    learningTopics: ['Data cleaning & validation', 'Descriptive statistics', 'Cohort & funnel analysis', 'Insight storytelling'],
    roadmapSteps: [
      'Audit datasets for duplicates, outliers, and missing values.',
      'Calculate summary statistics, segments, and conversion rates.',
      'Visualize trends and write concise analytical takeaways.',
      'Present a real case-study notebook on public domain data.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Data Visualization',
    category: 'technicalSkills',
    aliases: ['data visualization', 'data viz', 'matplotlib', 'seaborn', 'recharts', 'plotly'],
    whyItMatters: 'Clear charts communicate complex distributions, skill gaps, and KPI performance immediately.',
    learningTopics: ['Choosing the right chart type', 'Color-blind safe palettes', 'Interactive tooltips & filtering', 'Decluttering axes & labels'],
    roadmapSteps: [
      'Master bar, line, scatter, and distribution charts.',
      'Build interactive web charts with Recharts or Plotly.',
      'Apply tabular numerals and clear legends/annotations.',
      'Design a multi-chart dashboard around concrete user questions.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Statistical Modeling',
    category: 'technicalSkills',
    aliases: ['statistical modeling', 'statistics', 'a/b testing', 'hypothesis testing', 'probability', 'regression'],
    whyItMatters: 'Statistical rigor prevents false conclusions in experiments, forecasting, and model evaluation.',
    learningTopics: ['Probability distributions', 'Hypothesis testing & p-values', 'Confidence intervals', 'A/B experiment design'],
    roadmapSteps: [
      'Review mean, variance, standard deviation, and normal/binomial distributions.',
      'Perform t-tests and chi-square tests in Python or R.',
      'Design an A/B test with sample size and statistical power calculations.',
      'Interpret regression coefficients and confidence intervals.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'System Design',
    category: 'technicalSkills',
    aliases: ['system design', 'distributed systems', 'architecture', 'scalability'],
    whyItMatters: 'System design ensures applications stay reliable, fast, and maintainable as users and data grow.',
    learningTopics: ['Load balancing & caching', 'Database sharding & replication', 'Async queues & rate limiting', 'API gateways & trade-offs'],
    roadmapSteps: [
      'Learn latency numbers, caching strategies, and database indexing.',
      'Design end-to-end architectures for URL shorteners and feeds.',
      'Understand CAP theorem, message queues, and idempotency.',
      'Document architecture trade-offs clearly in project READMEs.'
    ],
    estimatedWeeks: 4,
  },
  {
    canonical: 'Microservices',
    category: 'technicalSkills',
    aliases: ['microservices', 'service-oriented'],
    whyItMatters: 'Microservices architectures decouple large platforms into independently deployable domain services.',
    learningTopics: ['Service boundaries', 'Sync REST/gRPC vs async events', 'Observability & tracing', 'Circuit breakers'],
    roadmapSteps: [
      'Understand modular monolith vs microservices trade-offs.',
      'Split an auth or notification capability into an isolated service.',
      'Add health checks, structured logging, and correlation IDs.',
      'Orchestrate multi-service local runs with Docker Compose.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'Unit Testing',
    category: 'technicalSkills',
    aliases: ['unit testing', 'pytest', 'jest', 'vitest', 'automated testing', 'tdd', 'integration testing'],
    whyItMatters: 'Automated tests verify correctness, prevent regressions during refactors, and speed up team delivery.',
    learningTopics: ['Assertions & test isolation', 'Mocking external APIs', 'Edge-case coverage', 'Integration testing'],
    roadmapSteps: [
      'Write unit tests for pure business logic using pytest or Vitest.',
      'Test error cases, boundary inputs, and validation rules.',
      'Mock external API calls cleanly in test suites.',
      'Run automated tests in CI before every merge.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Data Structures & Algorithms',
    category: 'technicalSkills',
    aliases: ['data structures', 'algorithms', 'dsa', 'problem solving'],
    whyItMatters: 'Strong DSA fundamentals improve code efficiency and are heavily tested in technical interviews.',
    learningTopics: ['Arrays, hash maps & sets', 'Trees, graphs & BFS/DFS', 'Sorting, binary search & two pointers', 'Time & space complexity'],
    roadmapSteps: [
      'Analyze Big-O time and space complexity for common operations.',
      'Master hash maps, stacks, queues, and sliding windows.',
      'Practice tree traversals, BFS/DFS, and recursion.',
      'Solve 2–3 curated problems weekly while explaining trade-offs aloud.'
    ],
    estimatedWeeks: 5,
  },
  {
    canonical: 'ETL Pipelines',
    category: 'technicalSkills',
    aliases: ['etl', 'elt', 'data pipelines', 'data engineering', 'airflow', 'spark'],
    whyItMatters: 'ETL pipelines reliably ingest, clean, and transform raw operational data into analytics-ready tables.',
    learningTopics: ['Batch vs streaming ingestion', 'Idempotent transformations', 'Schema validation', 'Workflow orchestration'],
    roadmapSteps: [
      'Write a Python script that extracts API/CSV data and loads SQLite/Postgres.',
      'Add schema validation, deduplication, and retry logic.',
      'Schedule incremental pipeline runs cleanly.',
      'Monitor row counts and data quality checks.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'Agile',
    category: 'technicalSkills',
    aliases: ['agile', 'scrum', 'kanban', 'sprint planning'],
    whyItMatters: 'Agile practices align engineering execution with iterative user feedback and predictable sprint delivery.',
    learningTopics: ['Iterative sprint planning', 'User stories & acceptance criteria', 'Code reviews & standups', 'Retrospectives'],
    roadmapSteps: [
      'Break a large project into small, testable milestones on a Kanban board.',
      'Write clear issue descriptions with acceptance criteria.',
      'Practice concise progress updates and peer code reviews.',
      'Conduct post-milestone reviews to refine workflow bottlenecks.'
    ],
    estimatedWeeks: 1,
  },
  {
    canonical: 'Cybersecurity',
    category: 'technicalSkills',
    aliases: ['cybersecurity', 'application security', 'owasp', 'authentication', 'oauth', 'jwt'],
    whyItMatters: 'Security awareness protects user data, credentials, and APIs against common injection and auth flaws.',
    learningTopics: ['OWASP Top 10', 'Password hashing (scrypt/bcrypt)', 'Parameterized queries', 'Token/session security'],
    roadmapSteps: [
      'Learn OWASP Top 10 risks (XSS, SQL injection, broken access control).',
      'Always use parameterized SQL queries and server-side validation.',
      'Hash passwords properly and keep API secrets strictly server-side.',
      'Enforce authorization checks on every resource endpoint.'
    ],
    estimatedWeeks: 2,
  },

  // Soft Skills
  {
    canonical: 'Communication',
    category: 'softSkills',
    aliases: ['communication', 'written communication', 'verbal communication', 'technical writing', 'documentation'],
    whyItMatters: 'Clear communication turns complex technical analyses into decisions teammates and stakeholders can act on.',
    learningTopics: ['Concise technical documentation', 'Executive summaries', 'Active listening', 'Cross-functional updates'],
    roadmapSteps: [
      'Write structured READMEs explaining architecture and trade-offs.',
      'Summarize project outcomes using concrete metrics and plain language.',
      'Practice explaining technical topics to non-technical audiences.',
      'Give constructive, specific feedback in code reviews.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Leadership',
    category: 'softSkills',
    aliases: ['leadership', 'team lead', 'ownership', 'mentoring', 'mentorship'],
    whyItMatters: 'Leadership demonstrates initiative, accountability, and the ability to unblock teammates.',
    learningTopics: ['Project ownership', 'Delegation & mentoring', 'Decision alignment', 'Conflict resolution'],
    roadmapSteps: [
      'Take end-to-end ownership of a feature or capstone module.',
      'Document onboarding steps so peers can contribute faster.',
      'Facilitate planning discussions and clarify priorities.',
      'Support junior teammates through pair programming.'
    ],
    estimatedWeeks: 3,
  },
  {
    canonical: 'Teamwork',
    category: 'softSkills',
    aliases: ['teamwork', 'collaboration', 'cross-functional', 'team player'],
    whyItMatters: 'Modern software and data products are built collaboratively across engineering, design, and product.',
    learningTopics: ['Git collaboration etiquette', 'Cross-team alignment', 'Shared accountability', 'Asynchronous teamwork'],
    roadmapSteps: [
      'Collaborate on a multi-contributor repo using branches and PR reviews.',
      'Coordinate API contracts clearly between frontend and backend peers.',
      'Document assumptions early to avoid integration surprises.',
      'Contribute consistently and reliably to shared milestones.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Problem Solving',
    category: 'softSkills',
    aliases: ['problem solving', 'analytical thinking', 'critical thinking', 'debugging', 'troubleshooting'],
    whyItMatters: 'Structured problem solving helps engineers isolate root causes quickly instead of guessing.',
    learningTopics: ['Root-cause analysis', 'Hypothesis-driven debugging', 'Trade-off evaluation', 'First-principles breakdown'],
    roadmapSteps: [
      'Reproduce issues minimally before changing code.',
      'Break ambiguous requirements into concrete testable sub-tasks.',
      'Compare at least two solution approaches before implementing.',
      'Document post-mortems and lessons learned.'
    ],
    estimatedWeeks: 2,
  },
  {
    canonical: 'Project Management',
    category: 'softSkills',
    aliases: ['project management', 'time management', 'prioritization', 'stakeholder management'],
    whyItMatters: 'Strong project management keeps deliverables scoped, realistic, and on schedule.',
    learningTopics: ['Scope prioritization', 'Milestone estimation', 'Risk tracking', 'Stakeholder updates'],
    roadmapSteps: [
      'Separate must-have MVP features from nice-to-have polish.',
      'Track dependencies and unblock critical-path tasks early.',
      'Estimate task effort honestly with buffer for testing.',
      'Communicate timeline risks proactively.'
    ],
    estimatedWeeks: 2,
  },
];

export const TAXONOMY_MAP = new Map<string, SkillDefinition>(
  SKILL_TAXONOMY.map((item) => [item.canonical.toLowerCase(), item])
);

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function extractSkillsFromText(text: string): {
  technicalSkills: string[];
  programmingLanguages: string[];
  frameworksAndTools: string[];
  softSkills: string[];
  allSkills: string[];
} {
  const normalized = text.toLowerCase();
  const buckets: Record<SkillCategoryKey, Set<string>> = {
    programmingLanguages: new Set<string>(),
    frameworksAndTools: new Set<string>(),
    technicalSkills: new Set<string>(),
    softSkills: new Set<string>(),
  };

  for (const skill of SKILL_TAXONOMY) {
    let matched = false;
    for (const alias of skill.aliases) {
      const escaped = escapeRegex(alias);
      // Use non-alphanumeric boundary checks so C++, C#, Node.js, CI/CD match reliably
      const pattern = new RegExp(`(^|[^a-z0-9+#.])${escaped}(?=$|[^a-z0-9+#.])`, 'i');
      if (pattern.test(normalized)) {
        matched = true;
        break;
      }
    }
    if (matched) {
      buckets[skill.category].add(skill.canonical);
    }
  }

  const programmingLanguages = Array.from(buckets.programmingLanguages);
  const frameworksAndTools = Array.from(buckets.frameworksAndTools);
  const technicalSkills = Array.from(buckets.technicalSkills);
  const softSkills = Array.from(buckets.softSkills);

  return {
    programmingLanguages,
    frameworksAndTools,
    technicalSkills,
    softSkills,
    allSkills: [...programmingLanguages, ...frameworksAndTools, ...technicalSkills, ...softSkills],
  };
}

export function extractResumeSections(resumeText: string): {
  education: string[];
  projects: string[];
  workExperience: string[];
} {
  const lines = resumeText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const education: string[] = [];
  const projects: string[] = [];
  const workExperience: string[] = [];

  type Section = 'none' | 'education' | 'projects' | 'experience';
  let current: Section = 'none';

  for (const line of lines) {
    const lower = line.toLowerCase();
    const isShortHeading = line.length <= 45;

    if (isShortHeading && /\b(education|academic|qualifications|degree)\b/.test(lower)) {
      current = 'education';
      continue;
    }
    if (isShortHeading && /\b(projects?|capstone|portfolio)\b/.test(lower)) {
      current = 'projects';
      continue;
    }
    if (
      isShortHeading &&
      /\b(experience|employment|work history|internships?|career)\b/.test(lower)
    ) {
      current = 'experience';
      continue;
    }
    if (
      isShortHeading &&
      /^(skills|technical skills|certifications|summary|objective|achievements|awards|languages|interests)\b/.test(
        lower
      )
    ) {
      current = 'none';
      continue;
    }

    const cleaned = line.replace(/^[-•*▪◦]\s*/, '').trim();
    if (cleaned.length < 6) continue;

    if (current === 'education' && education.length < 5) {
      education.push(cleaned);
    } else if (current === 'projects' && projects.length < 6) {
      projects.push(cleaned);
    } else if (current === 'experience' && workExperience.length < 6) {
      workExperience.push(cleaned);
    }
  }

  // Heuristic fallback if headings weren't explicit
  if (education.length === 0) {
    for (const line of lines) {
      if (/\b(b\.?tech|b\.?sc|bachelor|master|m\.?sc|m\.?tech|university|college|gpa|cgpa|computer science|data science)\b/i.test(line)) {
        education.push(line.replace(/^[-•*]\s*/, ''));
        if (education.length >= 3) break;
      }
    }
  }
  if (workExperience.length === 0) {
    for (const line of lines) {
      if (/\b(intern|engineer|developer|analyst|assistant|associate|lead|worked at)\b/i.test(line) && line.length > 18) {
        workExperience.push(line.replace(/^[-•*]\s*/, ''));
        if (workExperience.length >= 4) break;
      }
    }
  }

  return { education, projects, workExperience };
}

export function buildFallbackRecommendation(skillName: string): SkillRecommendation {
  const found = TAXONOMY_MAP.get(skillName.toLowerCase());
  if (found) {
    const categoryLabels: Record<SkillCategoryKey, string> = {
      programmingLanguages: 'Programming Language',
      frameworksAndTools: 'Framework & Tool',
      technicalSkills: 'Technical Skill',
      softSkills: 'Soft Skill',
    };
    return {
      skill: found.canonical,
      category: categoryLabels[found.category],
      whyItMatters: found.whyItMatters,
      learningTopics: found.learningTopics,
      roadmapSteps: found.roadmapSteps,
      estimatedWeeks: found.estimatedWeeks,
    };
  }

  return {
    skill: skillName,
    category: 'Role Requirement',
    whyItMatters: `${skillName} appears explicitly in the target job description as an expected capability for day-to-day deliverables.`,
    learningTopics: [
      `Core fundamentals of ${skillName}`,
      `Common production patterns using ${skillName}`,
      `Debugging & best practices in ${skillName}`,
      `Integrating ${skillName} into a portfolio project`,
    ],
    roadmapSteps: [
      `Read the official documentation and core terminology for ${skillName}.`,
      `Complete a focused hands-on tutorial covering practical ${skillName} workflows.`,
      `Build a small standalone mini-project demonstrating ${skillName} usage.`,
      `Document your implementation and measurable results on your resume.`,
    ],
    estimatedWeeks: 2,
  };
}

export function getSkillCategoryLabel(skillName: string): SkillCategoryKey {
  const def = TAXONOMY_MAP.get(skillName.toLowerCase());
  return def ? def.category : 'technicalSkills';
}
