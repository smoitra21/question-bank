// seed.mjs - Run with: node --experimental-sqlite seed.mjs
import path from 'path'
import { fileURLToPath } from 'url'

const { DatabaseSync } = await import('node:sqlite')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, 'prisma', 'dev.db')

const db = new DatabaseSync(DB_PATH)

// Create table
db.exec(`
  CREATE TABLE IF NOT EXISTS Question (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL,
    difficulty TEXT NOT NULL CHECK(difficulty IN ('Easy', 'Medium', 'Hard')),
    tags TEXT NOT NULL DEFAULT '',
    answer TEXT,
    explanation TEXT,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  )
`)

// Check if already seeded
const count = db.prepare('SELECT COUNT(*) as c FROM Question').get()
if (count.c > 0) {
  console.log(`Database already has ${count.c} questions. Skipping seed.`)
  db.close()
  process.exit(0)
}

const questions = [
  { title: 'What is the difference between value types and reference types in C#?', content: 'Explain the fundamental difference between value types and reference types in C#, and provide examples of each.', category: '.NET / C#', difficulty: 'Easy', tags: 'c#,types,memory,fundamentals', answer: 'Value types store data directly in memory (stack), while reference types store a reference to data on the heap.', explanation: 'Value types include int, bool, struct, enum. Reference types include class, string, array, delegate.' },
  { title: 'Explain async/await in .NET Core', content: 'Describe how async/await works in .NET Core and when you should use it.', category: '.NET / C#', difficulty: 'Medium', tags: 'c#,async,await,threading,dotnet-core', answer: 'async/await is syntactic sugar over Task-based asynchronous programming, allowing non-blocking I/O operations.', explanation: 'The compiler transforms async methods into state machines. Always use async all the way through to avoid deadlocks.' },
  { title: 'What are React Hooks and why were they introduced?', content: 'Explain the purpose of React Hooks, name the most common ones, and describe a scenario where you would use useEffect.', category: 'React / Frontend', difficulty: 'Medium', tags: 'react,hooks,useState,useEffect,javascript', answer: 'Hooks allow functional components to use state and side effects, replacing class components.', explanation: 'Introduced in React 16.8. useState manages local state, useEffect handles side effects like API calls.' },
  { title: 'Explain SQL Server indexing strategies', content: 'Describe clustered vs non-clustered indexes, when to use each, and the impact on query performance.', category: 'SQL Server', difficulty: 'Hard', tags: 'sql-server,indexing,performance,clustered,non-clustered', answer: 'Clustered index defines physical data order (one per table), non-clustered creates a separate structure with pointers.', explanation: 'Use clustered on the primary key or range-query column. Non-clustered for frequently filtered/sorted columns.' },
  { title: 'What is dependency injection in .NET Core?', content: 'Explain dependency injection, the built-in DI container in .NET Core, and the three service lifetimes.', category: '.NET / C#', difficulty: 'Medium', tags: 'dotnet-core,dependency-injection,ioc,services,lifetimes', answer: 'DI is a pattern where dependencies are provided externally. .NET Core has built-in IoC with Transient, Scoped, Singleton.', explanation: 'Transient = new instance per request. Scoped = per HTTP request. Singleton = shared for app lifetime.' },
  { title: 'How does Next.js handle server-side rendering (SSR)?', content: 'Describe how Next.js implements SSR, the difference between SSR, SSG, and ISR, and when to choose each.', category: 'Next.js', difficulty: 'Medium', tags: 'nextjs,ssr,ssg,isr,rendering', answer: 'Next.js renders pages on the server per request (SSR), at build time (SSG), or with periodic revalidation (ISR).', explanation: 'Use SSR for personalized/real-time data, SSG for static content, ISR for content that updates infrequently.' },
  { title: 'Explain LINQ in C# with examples', content: 'What is LINQ? Demonstrate query syntax vs method syntax, and explain deferred execution.', category: '.NET / C#', difficulty: 'Medium', tags: 'c#,linq,query,collections,deferred-execution', answer: 'LINQ (Language Integrated Query) provides a unified syntax for querying collections, databases, and XML.', explanation: 'Deferred execution means the query is not run until enumerated. Use .ToList() or .ToArray() to execute immediately.' },
  { title: 'What is a SQL Server execution plan?', content: 'Explain what execution plans are, how to read them, and common performance bottlenecks to look for.', category: 'SQL Server', difficulty: 'Hard', tags: 'sql-server,execution-plan,performance,query-optimization', answer: 'An execution plan shows how SQL Server executes a query, including operators, cost percentages, and row estimates.', explanation: 'Look for table scans, key lookups, and high-cost operators. Use SET STATISTICS IO ON for I/O statistics.' },
  { title: 'Describe the React component lifecycle', content: 'Explain the lifecycle of a React functional component using hooks, mapping to class lifecycle methods.', category: 'React / Frontend', difficulty: 'Medium', tags: 'react,lifecycle,hooks,useEffect,mounting', answer: 'Mount → useEffect([]), Update → useEffect([deps]), Unmount → cleanup function returned from useEffect.', explanation: 'componentDidMount = useEffect(() => {}, []). componentDidUpdate = useEffect(() => {}, [deps]).' },
  { title: 'What are design patterns? Name 3 commonly used in .NET.', content: 'Define design patterns and describe Repository, Factory, and Singleton patterns with .NET examples.', category: '.NET / C#', difficulty: 'Hard', tags: 'design-patterns,repository,factory,singleton,architecture', answer: 'Design patterns are reusable solutions to common problems. Repository abstracts data access, Factory creates objects, Singleton ensures one instance.', explanation: 'In .NET Core: Repository pattern with EF Core, Abstract Factory for creating service families, Singleton via DI registration.' },
  { title: 'How does JavaScript event loop work?', content: 'Explain the JavaScript event loop, call stack, microtask queue, and macrotask queue.', category: 'JavaScript', difficulty: 'Hard', tags: 'javascript,event-loop,async,promises,callbacks', answer: 'JS is single-threaded. The event loop processes the call stack, then microtasks (Promises), then macrotasks (setTimeout).', explanation: 'Microtasks: Promise.then, queueMicrotask. Macrotasks: setTimeout, setInterval, I/O. Microtasks always drain before macrotasks.' },
  { title: 'What is Entity Framework Core?', content: 'Describe EF Core, its key differences from EF 6, and best practices for migrations.', category: '.NET / C#', difficulty: 'Medium', tags: 'ef-core,entity-framework,orm,migrations,dotnet', answer: 'EF Core is a lightweight, cross-platform ORM. Key differences: no lazy loading by default, improved performance.', explanation: 'Use dotnet-ef for migrations. Code-First is preferred. Use AsNoTracking() for read-only queries.' },
  { title: 'Explain CSS Flexbox vs CSS Grid', content: 'Compare Flexbox and Grid layout systems, their use cases, and when to choose one over the other.', category: 'React / Frontend', difficulty: 'Easy', tags: 'css,flexbox,grid,layout,responsive', answer: 'Flexbox is 1-dimensional (row or column), Grid is 2-dimensional (rows and columns).', explanation: 'Use Flexbox for aligning items in one direction. Use Grid for complex 2D layouts. They can be combined.' },
  { title: 'What is SQL Server Always On Availability Groups?', content: 'Describe Always On AG, its benefits, and how it differs from SQL Server Failover Clustering.', category: 'SQL Server', difficulty: 'Hard', tags: 'sql-server,always-on,high-availability,failover', answer: 'Always On AG provides high availability by replicating databases to secondary replicas with automatic failover.', explanation: 'Unlike FCI, AG operates at the database level. Supports readable secondaries for offloading read queries.' },
  { title: 'How do you optimize a Next.js application?', content: 'List and explain key optimization techniques in Next.js: images, fonts, code splitting, and caching.', category: 'Next.js', difficulty: 'Hard', tags: 'nextjs,performance,optimization,images,code-splitting', answer: 'Use next/image for automatic optimization, next/font for FOUT prevention, dynamic imports for code splitting.', explanation: 'App Router has built-in caching. Use React Server Components to reduce client bundle.' },
  { title: 'What is the difference between PUT and PATCH HTTP methods?', content: 'Explain the semantic difference between PUT and PATCH, with examples in a REST API context.', category: 'General', difficulty: 'Easy', tags: 'http,rest,api,put,patch', answer: 'PUT replaces the entire resource. PATCH applies partial modifications to a resource.', explanation: 'PUT is idempotent and requires the full resource body. PATCH is more efficient for partial updates.' },
  { title: 'Explain C# generics and constraints', content: 'What are generics in C#? Explain type constraints and when you would use them.', category: '.NET / C#', difficulty: 'Medium', tags: 'c#,generics,constraints,type-safety', answer: 'Generics allow type-safe code reuse. Constraints (where T : class, IComparable) restrict the types that can be used.', explanation: 'Use generic methods and classes to avoid code duplication. Constraints enable calling specific methods on T.' },
  { title: 'What is JavaScript closure?', content: 'Define closures in JavaScript and give a practical example showing how they work.', category: 'JavaScript', difficulty: 'Medium', tags: 'javascript,closures,scope,functions', answer: 'A closure is a function that retains access to its outer scope even after the outer function has returned.', explanation: 'Classic example: factory functions, module pattern, event handlers that remember context.' },
  { title: 'Explain Next.js App Router vs Pages Router', content: 'Compare the App Router (Next.js 13+) with the older Pages Router, covering layouts, data fetching, and server components.', category: 'Next.js', difficulty: 'Medium', tags: 'nextjs,app-router,pages-router,server-components', answer: 'App Router uses React Server Components by default, nested layouts, and co-located loading/error UI.', explanation: 'Pages Router uses getServerSideProps/getStaticProps. App Router uses async/await in Server Components directly.' },
  { title: 'How do SQL Server transactions work?', content: 'Explain BEGIN TRANSACTION, COMMIT, ROLLBACK, and the ACID properties in SQL Server.', category: 'SQL Server', difficulty: 'Medium', tags: 'sql-server,transactions,acid,commit,rollback', answer: 'Transactions ensure ACID compliance: Atomicity, Consistency, Isolation, Durability for a unit of work.', explanation: 'Use TRY/CATCH with BEGIN TRAN and ROLLBACK in SQL Server for error-safe transactions.' },
]

const insert = db.prepare(`
  INSERT INTO Question (title, content, category, difficulty, tags, answer, explanation)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`)

for (const q of questions) {
  insert.run(q.title, q.content, q.category, q.difficulty, q.tags, q.answer ?? null, q.explanation ?? null)
}

console.log(`✅ Seeded ${questions.length} questions into ${DB_PATH}`)
db.close()
