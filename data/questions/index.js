export const categories = [
  {
    name: "SQL Server Foundations",
    icon: "database",
    color: "violet",
    description: "Querying, indexing, and relational fundamentals",
  },
  {
    name: "Python Backend Development",
    icon: "code",
    color: "blue",
    description: "Python language features and backend patterns",
  },
  {
    name: "REST APIs",
    icon: "api",
    color: "green",
    description: "HTTP semantics, API design, and reliability",
  },
  {
    name: "React Development",
    icon: "react",
    color: "cyan",
    description: "Rendering, state, and component architecture",
  },
  {
    name: "Architecture & Security",
    icon: "shield",
    color: "orange",
    description: "Scalable systems and secure design",
  },
  {
    name: "Git / Azure / Docker",
    icon: "cloud",
    color: "pink",
    description: "Delivery workflows and cloud fundamentals",
  },
  {
    name: "AI & LLMs",
    icon: "sparkles",
    color: "yellow",
    description: "Language models, retrieval, and evaluation",
  },
  {
    name: "Next.js Architecture",
    icon: "layers",
    color: "indigo",
    description:
      "Rendering strategies, caching, revalidation, and scalable Next.js platforms",
  },
  {
    name: "CMS & Design Systems",
    icon: "blocks",
    color: "emerald",
    description:
      "Headless CMS, Storybook, design systems, and live preview workflows",
  },
  {
    name: "Web Performance & SEO",
    icon: "zap",
    color: "amber",
    description:
      "Core Web Vitals, accessibility, technical SEO, and optimization",
  },
  {
    name: "Advanced Frontend Experiences",
    icon: "sparkles",
    color: "purple",
    description:
      "GSAP, Framer Motion, WebGL, Three.js, and immersive UI development",
  },
  {
    name: "Agentic AI Systems",
    icon: "bot",
    color: "rose",
    description:
      "LLM orchestration, tool calling, MCP, guardrails, and AI workflows",
  },
  {
    name: "QA Automation & Testing",
    icon: "bug",
    color: "red",
    description:
      "Manual testing, Playwright, Cypress, Selenium, and validation",
  },
  {
    name: "CI/CD & Test Automation",
    icon: "workflow",
    color: "sky",
    description:
      "GitLab pipelines, automated testing, release validation, and DevSecOps",
  },
  {
    name: "Data Validation & Database Testing",
    icon: "database-search",
    color: "teal",
    description:
      "SQL validation, reconciliation, ETL testing, and data integrity",
  },
  {
    name: "Frontend Fundamentals",
    icon: "code",
    color: "blue",
    description: "HTML, CSS, and Javascript Fundamentals",
  },
];

export const questions = [
  {
    id: "Q1",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Junior",
    question:
      "A query filters a large Orders table by CustomerId and CreatedAt. The table already has a clustered primary key on OrderId. Which index is the strongest starting point?",
    answers: [
      "A nonclustered composite index on (CustomerId, CreatedAt) with frequently selected columns included",
      "A second clustered index on (CustomerId, CreatedAt), replacing the primary key index",
      "A nonclustered index on CreatedAt alone, because date columns should lead filter indexes",
      "A unique index on CustomerId, since each customer should have one order record",
    ],
    correctAnswer: 0,
    explanation:
      "A composite nonclustered index can support the equality predicate on CustomerId followed by a range predicate on CreatedAt. Included columns can cover the query without widening the index key. Confirm the choice with actual execution plans and workload measurements.",
    wrongAnswerExplanations: {
      1: "A SQL Server table can have only one clustered index, and changing it has broad storage and access-path consequences.",
      2: "An index only on CreatedAt may scan many dates across all customers. Leading with the equality-filtered CustomerId is often more selective for this predicate shape.",
      3: "Customers commonly have many orders, so CustomerId is not unique at the order-row level.",
    },
  },
  {
    id: "Q2",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Junior",
    question:
      "A report must return every department, including departments that currently have no employees. Which query pattern preserves those departments?",
    answers: [
      "INNER JOIN Department to Employee on DepartmentId",
      "LEFT JOIN Department to Employee on DepartmentId, keeping employee filters in the join condition when appropriate",
      "RIGHT JOIN Employee to Department on DepartmentId",
      "CROSS JOIN Department to Employee, then filter on matching names",
    ],
    correctAnswer: 1,
    explanation:
      "A LEFT JOIN keeps every row from its left input and supplies NULLs for unmatched right-side columns. Filters on the optional side can accidentally eliminate those NULL-extended rows if placed in WHERE, so consider whether they belong in ON.",
    wrongAnswerExplanations: {
      0: "An INNER JOIN removes departments without a matching employee.",
      2: "A RIGHT JOIN with Employee on the left preserves employees, not all departments; reversing the inputs or using LEFT JOIN is clearer.",
      3: "A CROSS JOIN creates every possible pair and does not express a relationship match.",
    },
  },
  {
    id: "Q3",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Mid-Level",
    question:
      "Two sessions update the same account row at nearly the same time. One transaction reads a balance and then writes a new balance. Which approach best prevents a lost update?",
    answers: [
      "Use a transaction with an appropriate isolation or locking strategy, or perform an atomic conditional update",
      "Wrap the statements in a transaction using the default isolation level; this always serializes writers",
      "Add NOLOCK to the read so the transaction never waits",
      "Retry only when SQL Server returns a deadlock error",
    ],
    correctAnswer: 0,
    explanation:
      "A transaction alone at READ COMMITTED does not automatically make a read-modify-write sequence safe from every lost-update pattern. Use a suitable locking/isolation design, optimistic concurrency with a version column, or an atomic update such as SET Balance = Balance + @delta with validation.",
    wrongAnswerExplanations: {
      1: "The default isolation level does not necessarily hold a read lock through the later write, so another session can change the value in between.",
      2: "NOLOCK permits dirty and inconsistent reads; it does not prevent concurrent updates or lost writes.",
      3: "Lost updates are not necessarily reported as deadlocks, so deadlock retries do not address the core race.",
    },
  },
  {
    id: "Q4",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Mid-Level",
    question:
      "A stored procedure receives an optional @Status parameter. Queries are fast for some values but very slow for others after the first execution. What is a likely explanation?",
    answers: [
      "The parameter is being implicitly converted to XML",
      "The initial parameter value influenced a cached plan that is a poor fit for later values",
      "SQL Server never caches plans for stored procedures",
      "The clustered index is rebuilt automatically for every execution",
    ],
    correctAnswer: 1,
    explanation:
      "Parameter sniffing can make a plan compiled for one value perform poorly for a different distribution. Inspect actual plans and cardinality estimates; remedies include query or schema changes, recompilation, or carefully chosen plan strategies based on measured behavior.",
    wrongAnswerExplanations: {
      0: "An implicit conversion can hurt index usage, but there is no evidence here that the parameter is XML.",
      2: "SQL Server commonly caches and reuses stored procedure plans.",
      3: "Index rebuilds are not performed automatically on every procedure execution.",
    },
  },
  {
    id: "Q5",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Junior",
    question:
      "A Python service needs to read a large newline-delimited file without loading all records into memory. Which approach is most appropriate?",
    answers: [
      "Call readlines() and process the returned list one item at a time",
      "Iterate over the open file object inside a with statement",
      "Read the entire file with read() and split it after parsing",
      "Convert the file object to a list before starting the loop",
    ],
    correctAnswer: 1,
    explanation:
      "File objects are iterable and yield lines lazily, so a with block plus a for loop bounds memory use and ensures the file is closed. Each record can be processed and discarded as iteration advances.",
    wrongAnswerExplanations: {
      0: "readlines() materializes every line in memory before processing.",
      2: "read() creates one large string and split creates additional in-memory objects.",
      3: "list(file_object) eagerly consumes and stores all lines.",
    },
  },
  {
    id: "Q6",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Mid-Level",
    question:
      "A function builds a list of callbacks in a loop. Each callback should later return that iteration's value of i. Which implementation avoids late binding of the loop variable?",
    answers: [
      "Use lambda: i and rely on each loop iteration creating a separate scope",
      "Use lambda i=i: i to capture the current value as a default argument",
      "Use lambda: copy.copy(i) because all closures share the same object",
      "Use lambda: locals()['i'] so each callback gets its own local namespace",
    ],
    correctAnswer: 1,
    explanation:
      "Closures resolve the loop variable when called, after the loop has finished. Binding i as a default argument evaluates it when the lambda is created. A small factory function is another clear option.",
    wrongAnswerExplanations: {
      0: "A Python for-loop does not create a fresh lexical scope per iteration, so each lambda refers to the same binding.",
      2: "Copying inside the callback still reads i at call time, and immutable values do not need this kind of copy.",
      3: "locals() inside the lambda does not create an iteration-specific closure binding.",
    },
  },
  {
    id: "Q7",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Mid-Level",
    question:
      "An async Python endpoint must call a blocking third-party SDK. What is the safest way to avoid blocking the event loop while keeping the endpoint asynchronous?",
    answers: [
      "Call the blocking function directly and add await before its return value",
      "Run the blocking call in a worker thread, for example with asyncio.to_thread",
      "Increase the number of asyncio tasks that call the SDK concurrently",
      "Replace every await in the endpoint with time.sleep",
    ],
    correctAnswer: 1,
    explanation:
      "A synchronous blocking call occupies the event-loop thread. asyncio.to_thread (or a managed executor) moves the blocking work to a worker thread so other coroutines can continue. Prefer a native async SDK where available.",
    wrongAnswerExplanations: {
      0: "A synchronous function executes before returning, so adding await cannot make its blocking work asynchronous.",
      2: "More coroutines do not free an event loop blocked by synchronous code and may increase contention.",
      3: "time.sleep blocks the event loop; asyncio.sleep is the nonblocking alternative for a delay.",
    },
  },
  {
    id: "Q8",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Junior",
    question:
      "A service opens a database connection and must release it even when a query raises an exception. Which Python pattern is best?",
    answers: [
      "Use a context manager with the connection, assuming its API supports deterministic cleanup",
      "Call connection.close() only after the query succeeds",
      "Rely on garbage collection to close the connection promptly",
      "Catch every exception and return None without closing the connection",
    ],
    correctAnswer: 0,
    explanation:
      "A context manager expresses resource ownership and runs cleanup when control exits the block, including exceptional exits. Follow the database driver's documented connection and transaction semantics.",
    wrongAnswerExplanations: {
      1: "If the query raises, execution skips the close call and leaks the resource.",
      2: "Garbage collection timing is not a reliable resource-management strategy.",
      3: "Suppressing failures hides errors and still does not ensure cleanup.",
    },
  },
  {
    id: "Q9",
    category: "REST APIs",
    day: 3,
    careerLevel: "Junior",
    question:
      "A client sends the same payment request twice because the first response timed out. Which API design most directly prevents creating two charges?",
    answers: [
      "Use a POST endpoint that accepts an idempotency key and stores the outcome for that key",
      "Change the endpoint to GET so intermediaries can retry it automatically",
      "Return 200 for every request before processing begins",
      "Reject all requests that arrive within one second of a previous request",
    ],
    correctAnswer: 0,
    explanation:
      "An idempotency key lets the server recognize retries of the same logical operation and return the original result rather than creating a duplicate. Persist key handling atomically with the operation and define key scope and expiration.",
    wrongAnswerExplanations: {
      1: "GET should be safe and not create a charge; using it for a side effect violates HTTP semantics.",
      2: "Acknowledging before durable processing can lose payments and does not deduplicate retries.",
      3: "Time-window throttling may block legitimate requests and cannot reliably identify the same operation.",
    },
  },
  {
    id: "Q10",
    category: "REST APIs",
    day: 3,
    careerLevel: "Junior",
    question:
      "A client updates only a user's displayName and should not replace other user fields. Which HTTP method best communicates this partial update?",
    answers: [
      "PUT, with a representation containing only displayName",
      "PATCH, with a documented partial-update representation",
      "GET, with displayName encoded in a query parameter",
      "POST, because it is the only method that supports JSON",
    ],
    correctAnswer: 1,
    explanation:
      "PATCH is intended for partial modifications, with the exact patch-document format defined by the API. PUT generally represents replacement of the target resource and should have well-defined idempotent semantics.",
    wrongAnswerExplanations: {
      0: "A partial PUT can be ambiguous and may overwrite omitted fields depending on the API's semantics.",
      2: "GET is safe and should not mutate a resource.",
      3: "POST can carry JSON, but it does not specifically communicate a partial update and should not be chosen for that reason alone.",
    },
  },
  {
    id: "Q11",
    category: "React Development",
    day: 4,
    careerLevel: "Junior",
    question:
      "A component fetches search results when a query changes. Older requests can finish after newer ones and overwrite the latest results. What is a robust fix?",
    answers: [
      "Abort or ignore stale requests during effect cleanup, keyed to the query",
      "Move the fetch into render so the most recent query always runs last",
      "Use an empty dependency array so the effect runs once",
      "Add a random delay before updating state",
    ],
    correctAnswer: 0,
    explanation:
      "The effect should be associated with the query and clean up its prior work when that query changes or the component unmounts. AbortController or a stale-result guard prevents an older response from committing after a newer one.",
    wrongAnswerExplanations: {
      1: "Fetching during render causes side effects during rendering and can trigger repeated requests.",
      2: "An empty dependency array means later query changes will not trigger a new fetch.",
      3: "A delay is nondeterministic and does not guarantee response ordering.",
    },
  },
  {
    id: "Q12",
    category: "React Development",
    day: 4,
    careerLevel: "Mid-Level",
    question:
      "A parent renders a list of editable rows. After deleting the first row, the remaining rows display another row's input state. What is the most likely issue?",
    answers: [
      "The rows use array indexes as keys, so component state is associated with positions rather than stable items",
      "React requires every input to be uncontrolled",
      "The parent component should be declared async",
      "The list should be sorted alphabetically before every render",
    ],
    correctAnswer: 0,
    explanation:
      "Stable keys let React match rendered children to logical items across insertions and deletions. Index keys can cause state to follow an array position when the order changes; use a stable identifier from the data.",
    wrongAnswerExplanations: {
      1: "Controlled inputs are a normal React pattern; the issue is reconciliation identity, not controlled versus uncontrolled state.",
      2: "Making a component async does not fix list identity and is not the standard client-component solution.",
      3: "Sorting may change order but does not provide stable identity for React reconciliation.",
    },
  },
  {
    id: "Q13",
    category: "Architecture & Security",
    day: 5,
    careerLevel: "Mid-Level",
    question:
      "A service must remain available when one downstream dependency becomes slow. Which resilience pattern best limits resource exhaustion while allowing recovery?",
    answers: [
      "A circuit breaker combined with bounded timeouts and carefully controlled retries",
      "An unbounded retry loop so every request eventually succeeds",
      "A larger connection pool with no request deadlines",
      "A global lock around all downstream calls",
    ],
    correctAnswer: 0,
    explanation:
      "A circuit breaker temporarily rejects or short-circuits calls after repeated failures, allowing a dependency to recover. Bounded timeouts and retry budgets with backoff prevent slow calls from consuming resources indefinitely.",
    wrongAnswerExplanations: {
      1: "Unbounded retries amplify load and can keep the service unhealthy.",
      2: "More connections can increase pressure on an already slow dependency; missing deadlines allow work to pile up.",
      3: "A global lock serializes unrelated work and becomes a bottleneck rather than isolating failure.",
    },
  },
  {
    id: "Q14",
    category: "Architecture & Security",
    day: 5,
    careerLevel: "Mid-Level",
    question:
      "A web application needs to store user passwords for later authentication. Which approach is appropriate?",
    answers: [
      "Encrypt passwords with a reversible key so support staff can recover them",
      "Store a salted, deliberately slow password hash using a modern password-hashing algorithm",
      "Store a fast SHA-256 digest and rely on the database password for protection",
      "Base64-encode passwords before storing them",
    ],
    correctAnswer: 1,
    explanation:
      "Passwords should be verified with a purpose-built password hash such as Argon2id, bcrypt, or scrypt, using a unique salt and a tuned work factor. Use a maintained library and never store recoverable plaintext-equivalent passwords.",
    wrongAnswerExplanations: {
      0: "Reversible encryption means a key compromise exposes every password and password recovery should not require knowing the original.",
      2: "Fast general-purpose hashes are cheap to brute-force at scale and a database credential does not protect stolen hashes.",
      3: "Base64 is an encoding, not a cryptographic protection.",
    },
  },
  {
    id: "Q15",
    category: "Git / Azure / Docker",
    day: 6,
    careerLevel: "Mid-Level",
    question:
      "A team wants repeatable Docker builds and a smaller production image. Which approach is generally most effective?",
    answers: [
      "Use a multi-stage build, pin appropriate base-image versions, and copy only runtime artifacts into the final stage",
      "Install compilers and test tools in the final image so builds can be reproduced at runtime",
      "Use the latest tag for every base image and disable the build cache",
      "Copy the entire repository, including local build output and secrets, into every image layer",
    ],
    correctAnswer: 0,
    explanation:
      "Multi-stage builds separate compilation from runtime, keeping build-only tools out of the shipped image. Pinning image versions improves reproducibility, and a carefully scoped build context avoids shipping unnecessary files or secrets.",
    wrongAnswerExplanations: {
      1: "Build and test tooling usually does not belong in a production runtime image and increases its size and attack surface.",
      2: "The latest tag can change between builds; disabling cache does not make dependencies deterministic.",
      3: "Copying everything can bloat images and accidentally include sensitive files; use a suitable .dockerignore.",
    },
  },
  {
    id: "Q16",
    category: "Git / Azure / Docker",
    day: 6,
    careerLevel: "Mid-Level",
    question:
      "A Git feature branch has diverged from main, and the team wants a linear history before merging. Which action is appropriate if the branch is not shared?",
    answers: [
      "Rebase the feature commits onto the updated main branch, then merge according to team policy",
      "Force-push main to point at the feature branch",
      "Reset the feature branch to main and discard its commits",
      "Create a merge commit and describe the result as a linear history",
    ],
    correctAnswer: 0,
    explanation:
      "Rebasing replays the feature commits on top of the updated base, producing a linear history. It rewrites commit IDs, so it is appropriate for a private branch; coordinate before rewriting shared history.",
    wrongAnswerExplanations: {
      1: "Moving main to a feature branch can overwrite or bypass shared integration history and is unsafe.",
      2: "Resetting discards the feature work instead of integrating it.",
      3: "A merge commit preserves the branch topology rather than producing a strictly linear history.",
    },
  },
  {
    id: "Q17",
    category: "AI & LLMs",
    day: 7,
    careerLevel: "Mid-Level",
    question:
      "A retrieval-augmented generation system returns fluent answers that cite irrelevant passages. Which change most directly improves evidence relevance?",
    answers: [
      "Evaluate and tune retrieval using representative queries, chunking, and ranking; inspect retrieved passages before generation",
      "Increase the language model temperature so it chooses more relevant citations",
      "Add more unrelated documents to the index so retrieval has additional context",
      "Ask the model to cite sources without passing retrieved passages",
    ],
    correctAnswer: 0,
    explanation:
      "RAG answer quality depends heavily on retrieving relevant evidence. Use a representative evaluation set to assess retrieval, then tune chunk boundaries, embedding or hybrid search, metadata filters, and reranking before relying on generation.",
    wrongAnswerExplanations: {
      1: "Temperature changes output sampling, not which evidence the retriever found.",
      2: "More unrelated content can worsen retrieval noise rather than improve relevance.",
      3: "Without evidence in context, citations cannot be grounded in the indexed sources.",
    },
  },
  {
    id: "Q18",
    category: "AI & LLMs",
    day: 7,
    careerLevel: "Mid-Level",
    question:
      "An LLM feature must reliably return a JSON object matching a schema. Which design is strongest?",
    answers: [
      "Use schema-constrained output where supported, validate the result, and handle refusal or parse failures explicitly",
      "Tell the model to be careful and assume the output is valid JSON",
      "Remove punctuation from the response before calling JSON.parse",
      "Retry indefinitely until the model happens to return the expected fields",
    ],
    correctAnswer: 0,
    explanation:
      "Constrained decoding or a provider's structured-output feature reduces format errors, but the application should still validate the response and handle failures, refusals, and schema evolution explicitly.",
    wrongAnswerExplanations: {
      1: "Prompt instructions alone cannot guarantee valid syntax or schema compliance.",
      2: "Deleting punctuation corrupts valid JSON and does not make arbitrary text parseable.",
      3: "Unbounded retries waste resources and still provide no correctness guarantee.",
    },
  },
  {
    id: "Q19",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Junior",
    question:
      "A query repeatedly counts active orders for a date range. The underlying table is large and writes occur frequently. Which approach is a reasonable optimization after validating the access pattern?",
    answers: [
      "Create a filtered index or materialized summary tailored to the measured workload",
      "Add more indexes on every column to ensure that SQL Server chooses the fastest one",
      "Use NOLOCK to eliminate blocking from all count queries",
      "Store the count in application memory and never refresh it",
    ],
    correctAnswer: 0,
    explanation:
      "A targeted filtered index or summary table can improve a repeated, workload-specific query when it matches the predicate and maintenance cost is acceptable. Confirm benefits with execution plans and account for index-write and data-freshness tradeoffs.",
    wrongAnswerExplanations: {
      1: "Indexes have storage and write-maintenance costs, and unrelated indexes rarely improve the same query.",
      2: "NOLOCK can produce inaccurate counts and is not an indexing strategy.",
      3: "An application cache needs a correctness-aware invalidation or refresh strategy for changing data.",
    },
  },
  {
    id: "Q20",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Junior",
    question:
      "Which statement about SQL Server transactions and isolation levels is most accurate?",
    answers: [
      "Isolation levels only affect locking; they cannot change visibility of concurrent changes",
      "An isolation level can trade concurrency against read consistency, and the application may need explicit locking or atomic operations",
      "SERIALIZABLE always eliminates every possibility of blocking",
      "READ UNCOMMITTED guarantees that every row read is committed and consistent",
    ],
    correctAnswer: 1,
    explanation:
      "Isolation levels control aspects of concurrent visibility and consistency. Stronger guarantees may increase blocking or latency, so design transaction scope and concurrency patterns around the required invariants.",
    wrongAnswerExplanations: {
      0: "Isolation also determines visibility semantics, such as dirty reads and repeatable reads.",
      2: "Serializable can cause more blocking because it provides stronger concurrency guarantees.",
      3: "READ UNCOMMITTED can expose uncommitted or inconsistent data.",
    },
  },
  {
    id: "Q21",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Junior",
    question:
      "Which statement best describes Python's mutable default argument risk?",
    answers: [
      "Mutable defaults are recreated on every call",
      "A mutable default object is created once and is shared by calls that omit that argument",
      "Mutable defaults are always rejected by the Python interpreter",
      "Mutable defaults are copied automatically before every function invocation",
    ],
    correctAnswer: 1,
    explanation:
      "Default expressions are evaluated when the function is defined, so a shared list or dict can retain state across calls. Use None and create the mutable object inside the function unless sharing is intentional.",
    wrongAnswerExplanations: {
      0: "Python does not recreate a default object on every call.",
      2: "Python permits mutable defaults; their behavior is not inherently a syntax error.",
      3: "Python does not automatically deep-copy or copy mutable defaults before calls.",
    },
  },
  {
    id: "Q22",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Junior",
    question:
      "A CPU-heavy Python function is called concurrently by an async endpoint. What change is most appropriate?",
    answers: [
      "Run the function directly in the event-loop coroutine",
      "Move the CPU-bound work to a process pool or an appropriate worker service",
      "Add more await statements around the function call",
      "Replace list operations with duplicate tasks in the event loop",
    ],
    correctAnswer: 1,
    explanation:
      "The GIL can limit threads for CPU-bound Python code, so a process pool or separate worker service can provide actual parallelism. The endpoint remains responsive while awaiting the result and should apply limits and error handling.",
    wrongAnswerExplanations: {
      0: "Running CPU-heavy code on the event-loop thread delays unrelated async work.",
      2: "Adding await has no effect unless the work itself yields control asynchronously.",
      3: "Duplicating tasks increases CPU contention without creating more execution capacity.",
    },
  },
  {
    id: "Q23",
    category: "REST APIs",
    day: 3,
    careerLevel: "Junior",
    question:
      "Which status-code choice best represents an existing resource that cannot be created or completed because of a request's current state?",
    answers: [
      "409 Conflict",
      "301 Moved Permanently",
      "204 No Content",
      "101 Switching Protocols",
    ],
    correctAnswer: 0,
    explanation:
      "409 Conflict communicates that the request conflicts with the resource's current state. Pair it with a clear response body describing the conflict and any remediation path.",
    wrongAnswerExplanations: {
      1: "301 is a redirect status for resource location changes.",
      2: "204 means success with no response representation, not a current-state conflict.",
      3: "101 is a protocol upgrade status.",
    },
  },
  {
    id: "Q24",
    category: "REST APIs",
    day: 3,
    careerLevel: "Mid-Level",
    question:
      "An API page is large and may change while clients traverse it. Which pagination design is generally strongest for stable traversal?",
    answers: [
      "Cursor pagination based on a stable, indexed ordering key",
      "Returning all rows in every request to avoid offsets",
      "Using a random page number on each response",
      "Repeating the first 10 rows until the client stops",
    ],
    correctAnswer: 0,
    explanation:
      "Cursor pagination uses an opaque continuation position tied to a stable ordering, reducing skipped or duplicated rows as data changes. It also scales better than offset pagination for large or frequently changing datasets.",
    wrongAnswerExplanations: {
      1: "Returning everything defeats pagination and can cause high memory and transfer costs.",
      2: "Random page numbers do not provide an ordered continuation contract.",
      3: "Repeating rows is not a complete or stable traversal mechanism.",
    },
  },
  {
    id: "Q25",
    category: "React Development",
    day: 4,
    careerLevel: "Mid-Level",
    question:
      "A component's expensive derived value depends only on a large input array that rarely changes. Which React optimization is most appropriate?",
    answers: [
      "Wrap the derivation in useMemo with the array as a dependency",
      "Store the derived value in an index key",
      "Call setState once during every render",
      "Remove every dependency from useEffect",
    ],
    correctAnswer: 0,
    explanation:
      "useMemo can reuse an expensive calculation while the referenced dependencies remain unchanged. It is an optimization rather than a semantic guarantee, and the derivation itself should remain pure.",
    wrongAnswerExplanations: {
      1: "Keys identify rendered elements and do not cache calculations.",
      2: "Updating state during render can cause repeated renders or loops.",
      3: "Effect dependencies determine synchronization behavior and should reflect the effect's inputs.",
    },
  },
  {
    id: "Q26",
    category: "React Development",
    day: 4,
    careerLevel: "Mid-Level",
    question:
      "A child component receives an object prop constructed inline and a memoized callback, yet it still renders more often than expected. What should be checked first?",
    answers: [
      "Whether React.memo is using default shallow comparison and other props are new or mutated",
      "Whether every component is converted to a class component",
      "Whether keys are generated as random strings",
      "Whether useEffect has no cleanup function",
    ],
    correctAnswer: 0,
    explanation:
      "React.memo performs shallow prop comparison by default, so new object or array references will differ even when their contents look unchanged. Stabilize relevant values or provide a deliberate comparison function, and profile before optimizing broadly.",
    wrongAnswerExplanations: {
      1: "Converting components is unrelated to memoization and would not address the reference identity.",
      2: "Random keys destroy stable reconciliation and can force remounting.",
      3: "Cleanup prevents resource leaks but does not control prop memoization.",
    },
  },
  {
    id: "Q27",
    category: "Architecture & Security",
    day: 5,
    careerLevel: "Mid-Level",
    question:
      "A public API accepts a redirect target supplied by a client. What is the safest handling strategy?",
    answers: [
      "Allow redirects to any HTTPS or HTTP destination",
      "Validate the redirect against an allowlist or use a server-side mapping to a known destination",
      "Block only hosts containing the word localhost",
      "Encode the URL twice but otherwise accept it unchanged",
    ],
    correctAnswer: 1,
    explanation:
      "Open redirects and related SSRF risks occur when clients control destinations. Allowlisting trusted targets or mapping opaque IDs to approved URLs keeps untrusted input from selecting an arbitrary host.",
    wrongAnswerExplanations: {
      0: "Accepting arbitrary destinations can enable phishing redirects and server-side request forgery.",
      2: "A localhost substring check is bypassable and does not cover private networks or other unsafe hosts.",
      3: "Encoding changes representation but does not validate the decoded destination.",
    },
  },
  {
    id: "Q28",
    category: "Architecture & Security",
    day: 5,
    careerLevel: "Mid-Level",
    question:
      "Which is the strongest starting point for protecting a public API's authorization decisions?",
    answers: [
      "Hide sensitive endpoints by not documenting them",
      "Enforce server-side authorization for every operation, using resource and action identity",
      "Trust a client-side role flag because it is not visible to users",
      "Authenticate requests only once per calendar day",
    ],
    correctAnswer: 1,
    explanation:
      "The server must authorize each sensitive operation against the authenticated principal and target resource. Defense in depth can also include least privilege, audit logging, and secure policy administration.",
    wrongAnswerExplanations: {
      0: "Undocumented endpoints are still discoverable and security through obscurity is insufficient.",
      2: "Client-controlled role flags can be forged or modified.",
      3: "Authentication is required on each protected request or through a securely managed session or token lifecycle.",
    },
  },
  {
    id: "Q29",
    category: "Git / Azure / Docker",
    day: 6,
    careerLevel: "Mid-Level",
    question:
      "A containerized application needs a database password at runtime without baking it into the image or source control. Which approach is generally appropriate?",
    answers: [
      "Copy a .env file containing the secret into the final image",
      "Inject it through a managed secret store or platform secret mechanism at runtime",
      "Place the password in Docker build arguments and commit it to the Dockerfile",
      "Hard-code the password in a public JavaScript bundle",
    ],
    correctAnswer: 1,
    explanation:
      "Managed runtime secrets are delivered to an authorized workload without being persisted in source or image layers. Apply least privilege, auditing, rotation, and avoid exposing the secret to unnecessary processes or logs.",
    wrongAnswerExplanations: {
      0: "A file in the image can persist in layers and registry artifacts.",
      2: "Build arguments can be visible in build metadata and generally belong to build configuration, not secrets.",
      3: "Public client bundles are accessible to every user and cannot hold server secrets.",
    },
  },
  {
    id: "Q30",
    category: "Git / Azure / Docker",
    day: 6,
    careerLevel: "Mid-Level",
    question:
      "A deployment pipeline has separate build and deploy stages. Which practice is most consistent with reproducible delivery?",
    answers: [
      "Build a new package again in every environment",
      "Build and test an immutable artifact once, then promote that same artifact through environments",
      "Store environment secrets in the Git repository",
      "Deploy directly from an engineer's working directory",
    ],
    correctAnswer: 1,
    explanation:
      "Promoting the same immutable build artifact prevents environment-specific reconstruction from changing the tested application. Environment configuration should be injected at deployment while preserving build provenance.",
    wrongAnswerExplanations: {
      0: "Rebuilding can introduce dependencies or source differences between environments.",
      2: "Repository secrets are not securely scoped and are difficult to rotate safely.",
      3: "Deploying from a working directory lacks the provenance and repeatability of a pipeline artifact.",
    },
  },
  {
    id: "Q31",
    category: "AI & LLMs",
    day: 7,
    careerLevel: "Mid-Level",
    question:
      "A team wants to detect factual errors in an LLM-generated answer. Which evaluation design is strongest?",
    answers: [
      "Ask the model once whether its own answer is correct",
      "Use a held-out reference set and task-specific metrics or human review against authoritative evidence",
      "Measure only response word count",
      "Judge quality solely by whether the answer is fluent",
    ],
    correctAnswer: 1,
    explanation:
      "Automated similarity, fact-checking tools, or human adjudication against reliable references can expose unsupported claims. Use a representative held-out set and evaluate both retrieval and generation where relevant.",
    wrongAnswerExplanations: {
      0: "A model may reproduce or confidently restate the same unsupported facts.",
      2: "Length does not indicate factual correctness or usefulness.",
      3: "Fluency can coexist with hallucinated or irrelevant content.",
    },
  },
  {
    id: "Q32",
    category: "AI & LLMs",
    day: 7,
    careerLevel: "Mid-Level",
    question:
      "An embedding search index stores product descriptions and must support a new 'brand' filter. Which approach is generally appropriate?",
    answers: [
      "Store brand as metadata and apply filtering or hybrid retrieval as supported by the vector store",
      "Delete the embedding index and encode brand only by changing the temperature",
      "Append brand text only after retrieval has already selected results",
      "Replace similarity search with a random sample when brand is specified",
    ],
    correctAnswer: 0,
    explanation:
      "Metadata filtering keeps structured constraints out of semantic matching and can improve relevance before or alongside vector retrieval. The implementation should verify filter behavior and preserve consistent index metadata.",
    wrongAnswerExplanations: {
      1: "Temperature does not control indexed metadata or filtering.",
      2: "Filtering after an arbitrary retrieval step is too late if the needed results were not retrieved.",
      3: "Random sampling abandons relevant semantic ranking.",
    },
  },
  {
    id: "Q33",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Junior",
    question: "Which SQL statement is used to read rows from a table?",
    answers: ["SELECT", "INSERT", "UPDATE", "DELETE"],
    correctAnswer: 0,
    explanation:
      "SELECT retrieves rows from one or more tables or views without changing the stored data.",
    wrongAnswerExplanations: {
      1: "INSERT creates new rows.",
      2: "UPDATE changes existing rows.",
      3: "DELETE removes existing rows.",
    },
  },
  {
    id: "Q34",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Junior",
    question: "Which clause limits a query to matching rows?",
    answers: ["WHERE", "ORDER BY", "GROUP BY", "HAVING"],
    correctAnswer: 0,
    explanation: "WHERE filters rows before grouping or returning results.",
    wrongAnswerExplanations: {
      1: "ORDER BY sorts output.",
      2: "GROUP BY combines rows into groups.",
      3: "HAVING filters grouped results, not individual source rows.",
    },
  },
  {
    id: "Q35",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Mid-Level",
    question:
      "A query has WHERE YEAR(CreatedAt) = 2025. What is a common indexing concern?",
    answers: [
      "The function on CreatedAt can prevent efficient index range use",
      "YEAR guarantees the index is used",
      "The table becomes read-only",
      "Every row must have a unique CreatedAt value",
    ],
    correctAnswer: 0,
    explanation:
      "Wrapping an indexed column in a function often makes the predicate non-sargable. A bounded range such as CreatedAt >= and CreatedAt < can permit index seeks.",
    wrongAnswerExplanations: {
      1: "A function on the column does not guarantee or inherently improve index use.",
      2: "Querying does not change table permissions.",
      3: "CreatedAt values need not be unique.",
    },
  },
  {
    id: "Q36",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Junior",
    question: "What does a primary key normally guarantee for the key columns?",
    answers: [
      "Uniqueness and, under its table definition, non-null key values",
      "That the column is always encrypted",
      "That every table has only one row",
      "That joins are never required",
    ],
    correctAnswer: 0,
    explanation:
      "Primary keys identify rows uniquely. SQL Server primary-key columns do not permit NULL values.",
    wrongAnswerExplanations: {
      1: "Keys do not imply encryption.",
      2: "A primary key may identify many rows, one per row.",
      3: "Primary keys are often used in joins but do not eliminate them.",
    },
  },
  {
    id: "Q37",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Mid-Level",
    question: "When is a covering index especially useful?",
    answers: [
      "When it contains or includes the columns needed by a frequent query",
      "When it contains every column in every table",
      "Only when the table has no clustered index",
      "Only for DELETE statements",
    ],
    correctAnswer: 0,
    explanation:
      "A covering index lets SQL Server satisfy the query from the index without retrieving many underlying table rows. Include only useful columns because wider indexes cost storage and writes.",
    wrongAnswerExplanations: {
      1: "A blanket index is unnecessary and expensive.",
      2: "Covering applies to nonclustered indexes too, even when a clustered index exists.",
      3: "Covering indexes can help reads, writes, and constrained operations when appropriately designed.",
    },
  },
  {
    id: "Q38",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Junior",
    question: "Which Python keyword is used to handle an exception?",
    answers: ["try / except", "if / else", "for / in", "def / return"],
    correctAnswer: 0,
    explanation:
      "A try block contains code that may raise an exception, and except handles a matching exception type.",
    wrongAnswerExplanations: {
      1: "if and else perform conditional branching, not exception handling.",
      2: "for and in iterate.",
      3: "def and return define and exit functions.",
    },
  },
  {
    id: "Q39",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Junior",
    question:
      "Which syntax creates a list comprehension that doubles each number in values?",
    answers: [
      "[n * 2 for n in values]",
      "(n * 2 in values)",
      "{n: n * 2}",
      "n * 2 for n in values",
    ],
    correctAnswer: 0,
    explanation:
      "Square brackets make a list comprehension that evaluates the expression for each item selected by the loop.",
    wrongAnswerExplanations: {
      1: "That is not valid list-comprehension syntax.",
      2: "Curly braces create a dictionary comprehension when using key-value syntax.",
      3: "Without square brackets or parentheses, it is not a complete collection expression in this context.",
    },
  },
  {
    id: "Q40",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Mid-Level",
    question:
      "What is the main benefit of an async context manager around a network client?",
    answers: [
      "It provides deterministic setup and cleanup around async operations",
      "It makes all network calls CPU-parallel",
      "It converts every exception into an HTTP 200",
      "It removes the need for timeouts",
    ],
    correctAnswer: 0,
    explanation:
      "An async context manager executes async enter and exit logic, so it can open a client and close sessions or connections even when a block raises.",
    wrongAnswerExplanations: {
      1: "Async concurrency does not guarantee CPU parallelism.",
      2: "Context managers do not rewrite response semantics.",
      3: "Timeouts should still be explicit for remote operations.",
    },
  },
  {
    id: "Q41",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Mid-Level",
    question:
      "Why should limits be applied to asyncio worker pools for blocking work?",
    answers: [
      "To prevent unbounded threads or processes from exhausting host resources",
      "To make blocking functions execute without a worker",
      "To guarantee a faster event loop on every machine",
      "To disable backpressure entirely",
    ],
    correctAnswer: 0,
    explanation:
      "An executor with a sensible limit and queue strategy prevents a burst of blocking work from consuming all threads, memory, or process capacity.",
    wrongAnswerExplanations: {
      1: "Blocking functions still need a thread or process.",
      2: "Executor tuning depends on workloads and host capacity.",
      3: "Backpressure is important for protecting downstream resources.",
    },
  },
  {
    id: "Q42",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Junior",
    question: "Which statement is true about a Python dictionary?",
    answers: [
      "It stores key-to-value pairs",
      "It stores only sequential integer indexes",
      "It guarantees insertion order is random",
      "It cannot contain string keys",
    ],
    correctAnswer: 0,
    explanation:
      "Dictionaries provide named key lookup and are suitable for structured mappings.",
    wrongAnswerExplanations: {
      1: "Dictionaries are mapping types, unlike lists.",
      2: "Python dictionaries preserve insertion order as an implementation guarantee for modern Python.",
      3: "Strings are valid dictionary keys when hashable.",
    },
  },
  {
    id: "Q43",
    category: "REST APIs",
    day: 3,
    careerLevel: "Junior",
    question:
      "Which HTTP method is normally used to retrieve a resource without changing it?",
    answers: ["GET", "POST", "DELETE", "PATCH"],
    correctAnswer: 0,
    explanation:
      "GET is the standard retrieval method and should be safe and, for caching purposes, not change server state.",
    wrongAnswerExplanations: {
      1: "POST commonly creates or executes an operation.",
      2: "DELETE removes a resource.",
      3: "PATCH performs a partial modification.",
    },
  },
  {
    id: "Q44",
    category: "REST APIs",
    day: 3,
    careerLevel: "Junior",
    question: "What is a typical meaning of HTTP 404?",
    answers: [
      "The requested resource could not be found",
      "The request succeeded with no content",
      "The server requires authentication",
      "The server rejected a state conflict",
    ],
    correctAnswer: 0,
    explanation:
      "404 Not Found indicates that the target resource is unavailable or not exposed at that URI.",
    wrongAnswerExplanations: {
      1: "204 indicates success with no response body.",
      2: "401 indicates missing or invalid authentication.",
      3: "409 indicates a resource-state conflict.",
    },
  },
  {
    id: "Q45",
    category: "REST APIs",
    day: 3,
    careerLevel: "Mid-Level",
    question:
      "A large collection endpoint is offset-paginated. Why might page traversal become unstable after inserts?",
    answers: [
      "Inserts can shift offsets and cause rows to move between pages",
      "HTTP status codes change automatically",
      "GET responses are always uncacheable",
      "Offsets encrypt the response body",
    ],
    correctAnswer: 0,
    explanation:
      "Offset pagination identifies pages by row positions, so newly inserted earlier rows can shift which items appear on each page.",
    wrongAnswerExplanations: {
      1: "Status codes are set by the API, not by pagination itself.",
      2: "GET caching behavior is controlled by headers and semantics.",
      3: "Offsets do not alter response encryption.",
    },
  },
  {
    id: "Q46",
    category: "REST APIs",
    day: 3,
    careerLevel: "Mid-Level",
    question: "What should an idempotency key ideally protect?",
    answers: [
      "Retrying the same logical operation without repeating its side effect",
      "Every unrelated request from the same IP",
      "Passwords stored by the server",
      "Browser cache behavior only",
    ],
    correctAnswer: 0,
    explanation:
      "The key identifies a logical operation across retries so the server can store and replay the original outcome instead of repeating the operation.",
    wrongAnswerExplanations: {
      1: "An idempotency key is operation-scoped, not merely IP-scoped.",
      2: "Idempotency keys do not replace password storage controls.",
      3: "It is primarily server-side operation deduplication, not browser caching.",
    },
  },
  {
    id: "Q47",
    category: "REST APIs",
    day: 3,
    careerLevel: "Junior",
    question: "What belongs in a useful API error response?",
    answers: [
      "A machine-readable code and safe, actionable details",
      "Only a full server stack trace",
      "The API server's private key",
      "A random status code for every client",
    ],
    correctAnswer: 0,
    explanation:
      "Consistent error codes help clients handle failures while safe details explain remediation without exposing secrets or implementation internals.",
    wrongAnswerExplanations: {
      1: "Stack traces can expose internals and are usually logged server-side.",
      2: "Private keys must never be returned to clients.",
      3: "Random status codes make protocol behavior unreliable.",
    },
  },
  {
    id: "Q48",
    category: "React Development",
    day: 4,
    careerLevel: "Junior",
    question: "What does a React component return?",
    answers: [
      "A description of UI that React can render",
      "A SQL query result by default",
      "A background thread",
      "A CSS file string only",
    ],
    correctAnswer: 0,
    explanation:
      "A component is a reusable function or class that describes UI using JSX or a React element tree.",
    wrongAnswerExplanations: {
      1: "React components do not issue SQL automatically.",
      2: "Rendering components is not the same as starting a thread.",
      3: "A component can render UI and may reference CSS, but it is not inherently a CSS file string.",
    },
  },
  {
    id: "Q49",
    category: "React Development",
    day: 4,
    careerLevel: "Junior",
    question: "Which Hook adds state to a function component?",
    answers: ["useState", "useEffect", "useMemo", "useRef"],
    correctAnswer: 0,
    explanation:
      "useState creates a state value and an updater for a function component.",
    wrongAnswerExplanations: {
      1: "useEffect synchronizes effects after rendering.",
      2: "useMemo caches a derived value.",
      3: "useRef provides a persistent mutable reference or DOM handle.",
    },
  },
  {
    id: "Q50",
    category: "React Development",
    day: 4,
    careerLevel: "Mid-Level",
    question: "What should be specified in a useEffect dependency array?",
    answers: [
      "Reactive values read by the effect",
      "Every function defined in the module",
      "Only props whose names begin with data",
      "Nothing from the component scope",
    ],
    correctAnswer: 0,
    explanation:
      "Include values from the component that the effect reads so it reruns when their reactive identity or value changes.",
    wrongAnswerExplanations: {
      1: "Module constants are not usually needed unless read by the effect and changed reactively.",
      2: "Dependency selection is based on reads, not prop naming conventions.",
      3: "An effect that reads component state or props generally needs relevant dependencies.",
    },
  },
  {
    id: "Q51",
    category: "React Development",
    day: 4,
    careerLevel: "Mid-Level",
    question: "Why is a stable key important when editing a list of objects?",
    answers: [
      "It associates component state with the correct logical item across re-renders",
      "It converts objects to strings",
      "It prevents JavaScript from using memory",
      "It guarantees the array is sorted",
    ],
    correctAnswer: 0,
    explanation:
      "A key based on a stable item identifier lets React retain the correct local state and DOM association when rows move or disappear.",
    wrongAnswerExplanations: {
      1: "Keys are reconciliation hints, not conversions.",
      2: "Keys do not manage memory automatically.",
      3: "Sorting and key identity are separate concerns.",
    },
  },
  {
    id: "Q52",
    category: "React Development",
    day: 4,
    careerLevel: "Junior",
    question: "In React, what is a good use for a controlled input?",
    answers: [
      "Keep the input value synchronized with component state",
      "Prevent all user typing",
      "Load data from SQL directly",
      "Replace the DOM with a canvas",
    ],
    correctAnswer: 0,
    explanation:
      "A controlled input receives its value from state and updates state from change events, keeping UI and form state aligned.",
    wrongAnswerExplanations: {
      1: "Controlled inputs accept typing while updating state.",
      2: "React does not directly access SQL on the client.",
      3: "A normal input remains a text or form control unless another UI technology is used.",
    },
  },
  {
    id: "Q53",
    category: "Architecture & Security",
    day: 5,
    careerLevel: "Junior",
    question: "What does least-privilege access mean?",
    answers: [
      "Grant only the permissions needed for a role or task",
      "Give every user administrator access",
      "Share passwords between services",
      "Remove all logging",
    ],
    correctAnswer: 0,
    explanation:
      "Least privilege limits damage if credentials or components are compromised by granting only necessary actions and resources.",
    wrongAnswerExplanations: {
      1: "Broad administrator access increases risk.",
      2: "Credential sharing prevents reliable identity and accountability.",
      3: "Security logging is still needed for monitoring and investigation.",
    },
  },
  {
    id: "Q54",
    category: "Architecture & Security",
    day: 5,
    careerLevel: "Mid-Level",
    question: "Why are short timeouts useful for downstream service calls?",
    answers: [
      "They prevent slow calls from tying up threads or connections indefinitely",
      "They make every downstream call succeed",
      "They eliminate network latency",
      "They replace retries automatically",
    ],
    correctAnswer: 0,
    explanation:
      "Bounded timeouts return control to the application and limit resource exhaustion while callers apply recovery or degradation logic.",
    wrongAnswerExplanations: {
      1: "Timeouts detect failure; they do not guarantee success.",
      2: "Timeouts cannot remove physical or network latency.",
      3: "Retries are a separate, carefully limited policy.",
    },
  },
  {
    id: "Q55",
    category: "Architecture & Security",
    day: 5,
    careerLevel: "Mid-Level",
    question:
      "What is a good first validation step for untrusted redirect URLs?",
    answers: [
      "Resolve and validate the destination against trusted server-side rules",
      "Base64-encode the URL and trust the encoded text",
      "Check only whether the string is not empty",
      "Append localhost to the value",
    ],
    correctAnswer: 0,
    explanation:
      "Server-side validation should account for parsed hosts, redirects, schemes, private networks, and allowlisted destinations rather than trusting string encoding.",
    wrongAnswerExplanations: {
      1: "Encoding does not remove unsafe host values.",
      2: "A nonempty string may still contain an arbitrary destination.",
      3: "Appending text does not validate the original target and can create malformed URLs.",
    },
  },
  {
    id: "Q56",
    category: "Architecture & Security",
    day: 5,
    careerLevel: "Junior",
    question: "What is authentication?",
    answers: [
      "Establishing who a principal is",
      "Deciding whether that principal may perform an action",
      "Encrypting every database field",
      "Compressing an HTTP response",
    ],
    correctAnswer: 0,
    explanation:
      "Authentication verifies identity using credentials or tokens; authorization is the separate decision of what that identity may do.",
    wrongAnswerExplanations: {
      1: "That description is authorization.",
      2: "Encryption is a different security control.",
      3: "Compression is unrelated to identity.",
    },
  },
  {
    id: "Q57",
    category: "Architecture & Security",
    day: 5,
    careerLevel: "Mid-Level",
    question: "What is the security benefit of rotating secrets?",
    answers: [
      "It limits the lifetime and blast radius of an exposed credential",
      "It makes secrets visible in source control",
      "It removes the need for audit logs",
      "It guarantees that passwords are never stolen",
    ],
    correctAnswer: 0,
    explanation:
      "Regular, well-managed rotation reduces how long leaked credentials remain useful and should be combined with revocation and monitoring.",
    wrongAnswerExplanations: {
      1: "Secrets should not be committed to source control.",
      2: "Rotation does not replace auditing.",
      3: "No single control guarantees that theft cannot occur.",
    },
  },
  {
    id: "Q58",
    category: "Git / Azure / Docker",
    day: 6,
    careerLevel: "Junior",
    question:
      "Which Git command creates a new local branch and switches to it in a common workflow?",
    answers: [
      "git switch -c branch-name",
      "git commit -a",
      "git push origin main",
      "git stash clear",
    ],
    correctAnswer: 0,
    explanation:
      "git switch -c creates a branch and changes the working directory to that branch.",
    wrongAnswerExplanations: {
      1: "git commit records changes.",
      2: "git push sends commits to a remote.",
      3: "git stash clear deletes stashes.",
    },
  },
  {
    id: "Q59",
    category: "Git / Azure / Docker",
    day: 6,
    careerLevel: "Junior",
    question: "What is a Docker image?",
    answers: [
      "A packaged filesystem and configuration template used to create containers",
      "A running database process",
      "A Git remote repository",
      "A cloud virtual network only",
    ],
    correctAnswer: 0,
    explanation:
      "An image contains the layered application and runtime filesystem used when Docker creates a container.",
    wrongAnswerExplanations: {
      1: "A container may run a database, but an image is the packaged template.",
      2: "Docker images are not Git repositories.",
      3: "Networking is separate from the packaged filesystem.",
    },
  },
  {
    id: "Q60",
    category: "Git / Azure / Docker",
    day: 6,
    careerLevel: "Mid-Level",
    question: "What belongs in a .dockerignore file?",
    answers: [
      "Files and directories that should not enter the build context",
      "Every source file in the project",
      "Production environment variables",
      "Only Git tags",
    ],
    correctAnswer: 0,
    explanation:
      "A build context can include secrets or unnecessary data. .dockerignore excludes local caches, generated output, credentials, and other unneeded files.",
    wrongAnswerExplanations: {
      1: "Excluding all source would prevent normal application builds.",
      2: "Secrets should not be sent into the build context; manage them at runtime.",
      3: "Docker ignore rules are file patterns, not exclusively Git tags.",
    },
  },
  {
    id: "Q61",
    category: "Git / Azure / Docker",
    day: 6,
    careerLevel: "Mid-Level",
    question:
      "In a CI pipeline, why should an artifact be promoted instead of rebuilt for each environment?",
    answers: [
      "It ensures the tested immutable build is the one deployed everywhere",
      "It allows source code to differ per environment",
      "It removes the need for environment configuration",
      "It makes every build nondeterministic",
    ],
    correctAnswer: 0,
    explanation:
      "Promoting one tested artifact reduces drift and provenance gaps. Deployment configuration is applied at each environment without changing the application package.",
    wrongAnswerExplanations: {
      1: "Promoted artifacts reduce source and dependency drift.",
      2: "Environment-specific configuration is still required.",
      3: "Immutable promotion improves determinism.",
    },
  },
  {
    id: "Q62",
    category: "Git / Azure / Docker",
    day: 6,
    careerLevel: "Junior",
    question: "Which Git command stages a modified file for the next commit?",
    answers: ["git add", "git log", "git clone", "git merge"],
    correctAnswer: 0,
    explanation:
      "git add places the current version of selected changes in the staging area.",
    wrongAnswerExplanations: {
      1: "git log reviews history.",
      2: "git clone creates a local copy of a repository.",
      3: "git merge integrates histories or changes.",
    },
  },
  {
    id: "Q63",
    category: "AI & LLMs",
    day: 7,
    careerLevel: "Junior",
    question: "What is an LLM primarily trained to do?",
    answers: [
      "Predict likely text continuations from patterns in training data",
      "Guarantee every factual answer",
      "Execute SQL against a database automatically",
      "Browse the current internet by definition",
    ],
    correctAnswer: 0,
    explanation:
      "Large language models learn statistical patterns for generating text; outputs are probabilistic and require validation for factual or operational use.",
    wrongAnswerExplanations: {
      1: "Model fluency does not guarantee truth.",
      2: "An LLM has no automatic database authority unless connected to tools.",
      3: "A base model does not necessarily have live browsing.",
    },
  },
  {
    id: "Q64",
    category: "AI & LLMs",
    day: 7,
    careerLevel: "Junior",
    question: "What is a prompt?",
    answers: [
      "Instructions or context supplied to guide model output",
      "A compiled executable file",
      "A database index",
      "A JSON schema only",
    ],
    correctAnswer: 0,
    explanation:
      "Prompts provide the task, context, constraints, and examples that guide an LLM response.",
    wrongAnswerExplanations: {
      1: "A prompt is input text or content, not necessarily compiled code.",
      2: "Prompts are unrelated to database indexes.",
      3: "Prompts can request structured output, but are not only schemas.",
    },
  },
  {
    id: "Q65",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Mid-Level",
    question: "What is the primary difference between WHERE and HAVING?",
    answers: [
      "WHERE filters rows before grouping; HAVING filters groups after aggregation",
      "HAVING is faster than WHERE for all queries",
      "WHERE can use COUNT() directly while HAVING cannot",
      "They are interchangeable",
    ],
    correctAnswer: 0,
    explanation:
      "WHERE filters individual rows before grouping. HAVING filters grouped results after aggregate calculations occur.",
    wrongAnswerExplanations: {
      1: "Performance depends on query design, not the clause alone.",
      2: "Aggregate functions belong in HAVING, not WHERE.",
      3: "They operate at different stages of query processing.",
    },
  },
  {
    id: "Q66",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Mid-Level",
    question: "What is the main difference between a Python List and Tuple?",
    answers: [
      "Lists are mutable while tuples are immutable",
      "Tuples can only store strings",
      "Lists cannot contain objects",
      "Tuples always use less than half the memory",
    ],
    correctAnswer: 0,
    explanation: "Lists can be modified while tuples cannot after creation.",
    wrongAnswerExplanations: {
      1: "Tuples can store any object type.",
      2: "Lists can store any Python object.",
      3: "Tuples are often smaller but not guaranteed to be half the size.",
    },
  },
  {
    id: "Q67",
    category: "React Development",
    day: 4,
    careerLevel: "Mid-Level",
    question: "What happens when useEffect has an empty dependency array?",
    answers: [
      "Runs after every render",
      "Runs once after mount and cleanup on unmount",
      "Never runs",
      "Runs before rendering",
    ],
    correctAnswer: 1,
    explanation:
      "An empty dependency array means the effect runs on initial mount and cleanup runs during unmount.",
    wrongAnswerExplanations: {
      0: "That occurs when no dependency array is provided.",
      2: "Effects always run after mount unless prevented.",
      3: "Effects run after render commits.",
    },
  },
  {
    id: "Q68",
    category: "REST APIs",
    day: 3,
    careerLevel: "Mid-Level",
    question: "What is the difference between HTTP 401 and 403?",
    answers: [
      "401 means authentication failed or is missing; 403 means authenticated but forbidden",
      "403 means not found while 401 means server error",
      "401 is used only with JWT tokens",
      "They are effectively the same status code",
    ],
    correctAnswer: 0,
    explanation:
      "401 is an authentication problem. 403 means the user is authenticated but lacks permission.",
    wrongAnswerExplanations: {
      1: "404 and 500 represent those situations.",
      2: "401 applies to any missing or invalid authentication.",
      3: "The two represent different authorization stages.",
    },
  },
  {
    id: "Q69",
    category: "Next.js Architecture",
    day: 8,
    careerLevel: "Senior",
    question:
      "When should you prefer Server Components over Client Components in Next.js App Router?",
    answers: [
      "When rendering data-heavy content that doesn't require browser interactivity",
      "Whenever useState is required",
      "When accessing window.localStorage during render",
      "When browser APIs must be called",
    ],
    correctAnswer: 0,
    explanation:
      "Server Components reduce bundle size and move rendering work to the server.",
    wrongAnswerExplanations: {
      1: "useState requires Client Components.",
      2: "localStorage only exists in the browser.",
      3: "Browser APIs require Client Components.",
    },
  },
  {
    id: "Q70",
    category: "Next.js Architecture",
    day: 8,
    careerLevel: "Senior",
    question: "What problem does Incremental Static Regeneration (ISR) solve?",
    answers: [
      "Allows static pages to refresh without full redeployment",
      "Forces all pages to become client-side rendered",
      "Disables edge caching",
      "Runs React components only in the browser",
    ],
    correctAnswer: 0,
    explanation:
      "ISR updates static content through revalidation after deployment.",
    wrongAnswerExplanations: {
      1: "ISR maintains static generation.",
      2: "ISR commonly works with caching.",
      3: "ISR is unrelated to browser-only rendering.",
    },
  },
  {
    id: "Q71",
    category: "Next.js Architecture",
    day: 8,
    careerLevel: "Senior",
    question:
      "Which scenario is the strongest candidate for using the Edge Runtime?",
    answers: [
      "A lightweight personalization middleware that runs close to users globally",
      "A machine learning model requiring native Python libraries",
      "A large image processing pipeline with heavy CPU usage",
      "A batch ETL process running overnight",
    ],
    correctAnswer: 0,
    explanation:
      "The Edge Runtime is optimized for lightweight request processing near users and not heavy computation workloads.",
    wrongAnswerExplanations: {
      1: "Edge Runtime does not support arbitrary Python execution.",
      2: "Heavy CPU workloads are better suited for dedicated compute services.",
      3: "Batch jobs belong in scheduled backend infrastructure.",
    },
  },
  {
    id: "Q72",
    category: "Next.js Architecture",
    day: 8,
    careerLevel: "Senior",
    question: "What is the primary benefit of Next.js Route Handlers?",
    answers: [
      "They allow backend logic and API endpoints to be implemented within the application",
      "They replace React components and pages",
      "They eliminate the need for caching",
      "They execute only in the user's browser",
    ],
    correctAnswer: 0,
    explanation:
      "Route Handlers provide API functionality and server-side business logic directly within a Next.js application.",
    wrongAnswerExplanations: {
      1: "Pages and components remain core application building blocks.",
      2: "Caching remains important for performance.",
      3: "Route Handlers execute server-side.",
    },
  },
  {
    id: "Q73",
    category: "Next.js Architecture",
    day: 8,
    careerLevel: "Senior",
    question: "What advantage does Streaming SSR provide?",
    answers: [
      "Users can begin seeing page content before the entire response is rendered",
      "The browser downloads less HTML",
      "JavaScript execution is completely eliminated",
      "Streaming automatically improves database query speed",
    ],
    correctAnswer: 0,
    explanation:
      "Streaming SSR improves perceived performance by progressively sending rendered content as it becomes available.",
    wrongAnswerExplanations: {
      1: "Streaming changes delivery timing, not necessarily total HTML size.",
      2: "JavaScript may still be required depending on the page.",
      3: "Database performance is independent of rendering strategy.",
    },
  },
  {
    id: "Q74",
    category: "Next.js Architecture",
    day: 8,
    careerLevel: "Senior",
    question: "What is the purpose of revalidation tags in Next.js?",
    answers: [
      "Allow groups of cached content to be invalidated selectively",
      "Apply SEO keywords to rendered pages",
      "Define TypeScript interfaces for API routes",
      "Replace cache-control headers entirely",
    ],
    correctAnswer: 0,
    explanation:
      "Tag-based revalidation provides fine-grained control over cache invalidation without rebuilding unrelated content.",
    wrongAnswerExplanations: {
      1: "SEO metadata is unrelated to data-cache tags.",
      2: "TypeScript types do not control caching.",
      3: "Other cache mechanisms still remain important.",
    },
  },
  {
    id: "Q75",
    category: "Next.js Architecture",
    day: 8,
    careerLevel: "Senior",
    question:
      "A CMS publishes updated content every few hours. What caching strategy is most appropriate?",
    answers: [
      "Use ISR or on-demand revalidation triggered by content updates",
      "Disable all caching globally",
      "Use only client-side rendering",
      "Deploy the entire application after every content change",
    ],
    correctAnswer: 0,
    explanation:
      "ISR and on-demand revalidation efficiently update content while preserving performance benefits.",
    wrongAnswerExplanations: {
      1: "Disabling caching significantly reduces scalability.",
      2: "Client-side rendering creates unnecessary load and slower SEO performance.",
      3: "Full deployments for content updates are inefficient.",
    },
  },
  {
    id: "Q76",
    category: "Next.js Architecture",
    day: 8,
    careerLevel: "Senior",
    question: "What is a common use case for Next.js Middleware?",
    answers: [
      "Authentication, redirects, and request processing before page rendering",
      "Running React hooks globally",
      "Creating reusable CSS classes",
      "Rendering Three.js scenes",
    ],
    correctAnswer: 0,
    explanation:
      "Middleware executes before requests reach pages and is commonly used for auth, redirects, localization, and request rewriting.",
    wrongAnswerExplanations: {
      1: "Hooks run within React components.",
      2: "CSS classes belong to styling systems.",
      3: "Three.js rendering occurs within client-side UI.",
    },
  },
  {
    id: "Q77",
    category: "Next.js Architecture",
    day: 8,
    careerLevel: "Senior",
    question:
      "Which rendering strategy is generally best for highly personalized dashboard data?",
    answers: [
      "Dynamic rendering using server-side requests",
      "Static generation at build time",
      "Pure edge-cached HTML shared by all users",
      "Regenerate the dashboard once per week",
    ],
    correctAnswer: 0,
    explanation:
      "Personalized content typically requires request-time rendering using user-specific context.",
    wrongAnswerExplanations: {
      1: "Build-time rendering cannot predict individualized content.",
      2: "Shared cache output risks exposing incorrect user data.",
      3: "Dashboard data becomes stale quickly.",
    },
  },
  {
    id: "Q78",
    category: "Next.js Architecture",
    day: 8,
    careerLevel: "Senior",
    question: "What is the primary benefit of Vercel Edge Caching?",
    answers: [
      "Serving cached content from locations geographically closer to users",
      "Replacing all application databases",
      "Automatically converting server-side pages into static sites",
      "Eliminating the need for API optimization",
    ],
    correctAnswer: 0,
    explanation:
      "Edge caching reduces latency by delivering cached responses from globally distributed locations.",
    wrongAnswerExplanations: {
      1: "Caching does not replace data storage systems.",
      2: "Edge caching does not alter rendering architecture automatically.",
      3: "APIs still require optimization and efficient design.",
    },
  },
  {
    id: "Q79",
    category: "CMS & Design Systems",
    day: 8,
    careerLevel: "Senior",
    question:
      "What is the primary advantage of a block-based CMS architecture?",
    answers: [
      "Editors can build flexible page layouts using reusable content blocks",
      "Every page automatically shares identical content structures",
      "Developers no longer need to create React components",
      "SEO is automatically optimized for every page",
    ],
    correctAnswer: 0,
    explanation:
      "Block-based CMS systems enable content teams to compose pages from reusable components while maintaining consistency and flexibility.",
    wrongAnswerExplanations: {
      1: "Block systems encourage flexibility rather than forcing identical page structures.",
      2: "Developers still create and maintain the underlying components.",
      3: "SEO still requires technical implementation and optimization.",
    },
  },
  {
    id: "Q80",
    category: "CMS & Design Systems",
    day: 8,
    careerLevel: "Senior",
    question: "What is the primary purpose of Storybook in a design system?",
    answers: [
      "To develop, document, and test UI components in isolation",
      "To replace React component libraries entirely",
      "To automatically generate backend APIs",
      "To eliminate the need for design reviews",
    ],
    correctAnswer: 0,
    explanation:
      "Storybook provides a dedicated environment for developing, documenting, and validating reusable UI components.",
    wrongAnswerExplanations: {
      1: "Storybook works alongside component libraries rather than replacing them.",
      2: "Storybook focuses on frontend components, not API generation.",
      3: "Design reviews remain important even with Storybook.",
    },
  },
  {
    id: "Q81",
    category: "CMS & Design Systems",
    day: 8,
    careerLevel: "Senior",
    question: "What is the main goal of live preview functionality in a CMS?",
    answers: [
      "Allow content editors to review unpublished content before it goes live",
      "Automatically publish every content update immediately",
      "Remove the need for content approval workflows",
      "Replace production environments during testing",
    ],
    correctAnswer: 0,
    explanation:
      "Live preview provides a representation of unpublished content before publication.",
    wrongAnswerExplanations: {
      1: "Live preview usually exists before publication occurs.",
      2: "Approval workflows remain separate from preview capabilities.",
      3: "Preview environments complement production systems rather than replace them.",
    },
  },
  {
    id: "Q82",
    category: "CMS & Design Systems",
    day: 8,
    careerLevel: "Senior",
    question: "What are design tokens primarily used for?",
    answers: [
      "Creating reusable definitions for colors, spacing, typography, and visual styles",
      "Storing user authentication credentials",
      "Managing API rate limits",
      "Tracking CMS publishing activity",
    ],
    correctAnswer: 0,
    explanation:
      "Design tokens help ensure consistent styling across applications and components.",
    wrongAnswerExplanations: {
      1: "Authentication belongs to security systems.",
      2: "Rate limiting is unrelated to visual design systems.",
      3: "Publishing workflows use different tooling and metadata.",
    },
  },
  {
    id: "Q83",
    category: "CMS & Design Systems",
    day: 8,
    careerLevel: "Senior",
    question:
      "What is the biggest benefit of component composition in a design system?",
    answers: [
      "Complex interfaces can be assembled from smaller reusable building blocks",
      "Every UI component is forced into a single layout pattern",
      "Component testing becomes unnecessary",
      "Developers no longer need CSS",
    ],
    correctAnswer: 0,
    explanation:
      "Composition improves maintainability, reuse, and consistency across applications.",
    wrongAnswerExplanations: {
      1: "Composition increases flexibility rather than forcing a single structure.",
      2: "Testing remains essential.",
      3: "Styling is still required.",
    },
  },
  {
    id: "Q84",
    category: "CMS & Design Systems",
    day: 8,
    careerLevel: "Senior",
    question: "Why is content versioning important within a CMS?",
    answers: [
      "It allows teams to track, audit, and restore previous content changes",
      "It automatically improves website performance",
      "It removes the need for staging environments",
      "It eliminates content approval requirements",
    ],
    correctAnswer: 0,
    explanation:
      "Versioning provides historical tracking and rollback capabilities for content.",
    wrongAnswerExplanations: {
      1: "Versioning focuses on change management rather than performance.",
      2: "Staging environments still provide value for validation.",
      3: "Approval workflows remain independent.",
    },
  },
  {
    id: "Q85",
    category: "CMS & Design Systems",
    day: 8,
    careerLevel: "Senior",
    question: "What characteristic makes a content block highly reusable?",
    answers: [
      "It is configurable through structured inputs rather than hardcoded content",
      "It is tightly coupled to a single page template",
      "It contains embedded business logic for every application",
      "It allows direct HTML editing by all users",
    ],
    correctAnswer: 0,
    explanation:
      "Flexible configuration enables blocks to be reused across many use cases.",
    wrongAnswerExplanations: {
      1: "Tight coupling reduces reuse.",
      2: "Excessive embedded logic makes components harder to maintain.",
      3: "Direct HTML editing increases inconsistency and risk.",
    },
  },
  {
    id: "Q86",
    category: "CMS & Design Systems",
    day: 8,
    careerLevel: "Senior",
    question: "What is a primary benefit of a headless CMS architecture?",
    answers: [
      "Content management is separated from presentation and delivery layers",
      "Frontend frameworks are no longer required",
      "Every content request becomes statically generated",
      "All content automatically becomes SEO optimized",
    ],
    correctAnswer: 0,
    explanation:
      "Headless CMS platforms expose content through APIs while allowing independent frontend implementations.",
    wrongAnswerExplanations: {
      1: "Frontends are still needed to display content.",
      2: "Rendering strategy depends on application architecture.",
      3: "SEO remains a frontend concern.",
    },
  },
  {
    id: "Q87",
    category: "CMS & Design Systems",
    day: 8,
    careerLevel: "Senior",
    question: "Why should CMS content schemas include validation rules?",
    answers: [
      "To ensure content quality and prevent invalid data entry",
      "To improve CDN cache performance",
      "To reduce JavaScript bundle size",
      "To replace frontend form validation entirely",
    ],
    correctAnswer: 0,
    explanation:
      "Validation helps maintain structured, reliable content and prevents publishing errors.",
    wrongAnswerExplanations: {
      1: "Validation primarily targets content integrity.",
      2: "Schema validation does not directly impact bundle size.",
      3: "Validation should exist at multiple layers.",
    },
  },
  {
    id: "Q88",
    category: "CMS & Design Systems",
    day: 8,
    careerLevel: "Senior",
    question:
      "What is the strongest reason for implementing an approval workflow before publishing content?",
    answers: [
      "To ensure quality control, compliance, and stakeholder review",
      "To increase rendering speed",
      "To eliminate the need for content editors",
      "To reduce API response latency",
    ],
    correctAnswer: 0,
    explanation:
      "Approval workflows reduce publishing errors and support governance requirements.",
    wrongAnswerExplanations: {
      1: "Publishing workflows do not affect rendering performance.",
      2: "Editors remain essential for content creation.",
      3: "Workflow approval has no direct impact on API latency.",
    },
  },
  {
    id: "Q89",
    category: "Web Performance & SEO",
    day: 8,
    careerLevel: "Senior",
    question: "What does Largest Contentful Paint (LCP) primarily measure?",
    answers: [
      "How quickly the largest visible content element renders within the viewport",
      "The total number of JavaScript files downloaded",
      "The time required to complete all API requests on a page",
      "The amount of memory used by the browser tab",
    ],
    correctAnswer: 0,
    explanation:
      "LCP measures perceived loading performance by tracking when the largest visible content element becomes available to users.",
    wrongAnswerExplanations: {
      1: "JavaScript downloads can affect LCP but are not what LCP directly measures.",
      2: "API requests may contribute indirectly but are not the metric itself.",
      3: "Memory usage is unrelated to LCP.",
    },
  },
  {
    id: "Q90",
    category: "Web Performance & SEO",
    day: 8,
    careerLevel: "Senior",
    question:
      "What type of problem does Cumulative Layout Shift (CLS) identify?",
    answers: [
      "Unexpected visual movement of page elements during loading",
      "Slow API response times",
      "Large JavaScript bundle sizes",
      "Database lock contention",
    ],
    correctAnswer: 0,
    explanation:
      "CLS measures visual stability and tracks layout shifts that occur after content initially renders.",
    wrongAnswerExplanations: {
      1: "API latency affects responsiveness but not CLS directly.",
      2: "Bundle size affects loading performance rather than layout movement.",
      3: "Database issues do not measure visual instability.",
    },
  },
  {
    id: "Q91",
    category: "Web Performance & SEO",
    day: 8,
    careerLevel: "Senior",
    question: "What does the Interaction to Next Paint (INP) metric evaluate?",
    answers: [
      "How responsive a page remains after user interactions",
      "How many animations are present on a page",
      "The speed of the initial HTML download",
      "The number of React components rendered",
    ],
    correctAnswer: 0,
    explanation:
      "INP measures overall responsiveness by evaluating delays between user input and visual updates.",
    wrongAnswerExplanations: {
      1: "Animations may influence responsiveness but are not directly measured by INP.",
      2: "Initial download speed relates more to loading metrics.",
      3: "Component count does not directly determine INP.",
    },
  },
  {
    id: "Q92",
    category: "Web Performance & SEO",
    day: 8,
    careerLevel: "Senior",
    question:
      "What is the primary benefit of lazy loading images below the fold?",
    answers: [
      "Reduces initial page load work by deferring off-screen resources",
      "Improves database query performance",
      "Eliminates JavaScript execution completely",
      "Guarantees a perfect Core Web Vitals score",
    ],
    correctAnswer: 0,
    explanation:
      "Lazy loading delays image downloads until they're needed, reducing initial page weight.",
    wrongAnswerExplanations: {
      1: "Image loading does not directly affect database queries.",
      2: "JavaScript remains necessary for many applications.",
      3: "Performance optimization improves metrics but cannot guarantee scores.",
    },
  },
  {
    id: "Q93",
    category: "Web Performance & SEO",
    day: 8,
    careerLevel: "Senior",
    question: "Why is Next.js Image Optimization valuable?",
    answers: [
      "It automatically delivers appropriately sized images and modern formats when supported",
      "It removes the need for a CDN",
      "It converts all images into SVG format",
      "It guarantees SEO rankings improve",
    ],
    correctAnswer: 0,
    explanation:
      "Next.js Image Optimization reduces bandwidth usage through resizing, compression, and format optimization.",
    wrongAnswerExplanations: {
      1: "CDNs still provide significant performance advantages.",
      2: "Images are optimized into various formats, not exclusively SVG.",
      3: "SEO involves many factors beyond image optimization.",
    },
  },
  {
    id: "Q94",
    category: "Web Performance & SEO",
    day: 8,
    careerLevel: "Senior",
    question: "What is the primary purpose of structured data in SEO?",
    answers: [
      "Help search engines better understand page content and relationships",
      "Reduce JavaScript bundle size",
      "Increase server memory allocation",
      "Replace meta descriptions",
    ],
    correctAnswer: 0,
    explanation:
      "Structured data provides machine-readable context that enhances search engine understanding.",
    wrongAnswerExplanations: {
      1: "Structured data does not impact bundle size.",
      2: "Server resources are unrelated.",
      3: "Meta descriptions remain useful SEO elements.",
    },
  },
  {
    id: "Q95",
    category: "Web Performance & SEO",
    day: 8,
    careerLevel: "Senior",
    question: "What is the primary goal of WCAG accessibility guidelines?",
    answers: [
      "Ensure digital experiences are usable by people with varying abilities",
      "Improve database normalization",
      "Prevent API rate limiting",
      "Generate SEO metadata automatically",
    ],
    correctAnswer: 0,
    explanation:
      "WCAG provides standards for accessibility and inclusive digital experiences.",
    wrongAnswerExplanations: {
      1: "Database design and accessibility address different concerns.",
      2: "Rate limiting is unrelated to accessibility.",
      3: "Accessibility does not automatically create metadata.",
    },
  },
  {
    id: "Q96",
    category: "Web Performance & SEO",
    day: 8,
    careerLevel: "Senior",
    question: "Why is semantic HTML important for accessibility and SEO?",
    answers: [
      "It provides meaningful structure that assists both assistive technologies and search engines",
      "It removes the need for CSS styling",
      "It prevents JavaScript execution",
      "It forces pages to load statically",
    ],
    correctAnswer: 0,
    explanation:
      "Semantic elements communicate content purpose and hierarchy more effectively than generic containers.",
    wrongAnswerExplanations: {
      1: "Semantic HTML works alongside CSS rather than replacing it.",
      2: "JavaScript execution is independent of semantics.",
      3: "Semantic HTML does not dictate rendering strategy.",
    },
  },
  {
    id: "Q97",
    category: "Web Performance & SEO",
    day: 8,
    careerLevel: "Senior",
    question:
      "Which issue is most commonly associated with poor technical SEO?",
    answers: [
      "Search engines struggle to crawl, index, or understand important pages",
      "A website's typography choices appear inconsistent",
      "The database server uses normalized tables",
      "The application uses TypeScript",
    ],
    correctAnswer: 0,
    explanation:
      "Technical SEO focuses on crawlability, indexing, site structure, and discoverability.",
    wrongAnswerExplanations: {
      1: "Typography impacts design more than technical SEO.",
      2: "Database normalization has no direct SEO relationship.",
      3: "TypeScript does not negatively impact SEO.",
    },
  },
  {
    id: "Q98",
    category: "Web Performance & SEO",
    day: 8,
    careerLevel: "Senior",
    question: "What is the purpose of a canonical URL?",
    answers: [
      "Identify the preferred version of content when multiple URLs contain similar information",
      "Force browsers to bypass caching mechanisms",
      "Redirect all traffic to the homepage",
      "Increase JavaScript execution priority",
    ],
    correctAnswer: 0,
    explanation:
      "Canonical URLs help search engines consolidate ranking signals and avoid duplicate-content confusion.",
    wrongAnswerExplanations: {
      1: "Canonical tags affect indexing rather than browser caching behavior.",
      2: "Canonical URLs do not function as redirects.",
      3: "They are unrelated to JavaScript execution.",
    },
  },
  {
    id: "Q99",
    category: "Advanced Frontend Experiences",
    day: 8,
    careerLevel: "Senior",
    question:
      "When would Framer Motion typically be preferred over pure CSS animations?",
    answers: [
      "When animations depend on component state, gestures, or page transitions within React",
      "When animations must work without JavaScript execution",
      "When building SQL queries that require smooth transitions",
      "When reducing the amount of HTML generated on the page",
    ],
    correctAnswer: 0,
    explanation:
      "Framer Motion integrates directly with React state and lifecycle events, making it ideal for interactive and dynamic user experiences.",
    wrongAnswerExplanations: {
      1: "CSS-only solutions are generally more appropriate when JavaScript is unavailable.",
      2: "Animation libraries do not interact with SQL query generation.",
      3: "Animations affect user experience but do not directly reduce HTML output.",
    },
  },

  {
    id: "Q100",
    category: "Advanced Frontend Experiences",
    day: 8,
    careerLevel: "Senior",
    question:
      "What is the primary advantage of using a GSAP Timeline instead of individual animations?",
    answers: [
      "It provides centralized sequencing, synchronization, and control of multiple animations",
      "It automatically improves Core Web Vitals scores",
      "It eliminates the need for CSS styling",
      "It converts animations into static images",
    ],
    correctAnswer: 0,
    explanation:
      "GSAP Timelines make it easier to orchestrate complex animation sequences with precise timing relationships.",
    wrongAnswerExplanations: {
      1: "Timelines may improve organization but do not automatically improve performance metrics.",
      2: "CSS remains essential for layout and styling.",
      3: "Timelines control animations rather than converting them into images.",
    },
  },

  {
    id: "Q101",
    category: "Advanced Frontend Experiences",
    day: 8,
    careerLevel: "Senior",
    question: "What problem is GSAP ScrollTrigger designed to solve?",
    answers: [
      "Synchronizing animations with scroll position and viewport visibility",
      "Performing backend database pagination",
      "Controlling API request throttling",
      "Reducing image file sizes during deployment",
    ],
    correctAnswer: 0,
    explanation:
      "ScrollTrigger allows animations to respond dynamically to scrolling behavior and viewport entry conditions.",
    wrongAnswerExplanations: {
      1: "ScrollTrigger focuses on visual interactions rather than data retrieval.",
      2: "API throttling is unrelated to frontend animation libraries.",
      3: "Image optimization is a separate concern.",
    },
  },

  {
    id: "Q102",
    category: "Advanced Frontend Experiences",
    day: 8,
    careerLevel: "Senior",
    question: "What is the primary purpose of Three.js?",
    answers: [
      "Rendering and interacting with 3D scenes inside web applications",
      "Managing relational database schemas",
      "Generating static website routes",
      "Providing server-side authentication",
    ],
    correctAnswer: 0,
    explanation:
      "Three.js simplifies working with WebGL to create interactive 3D experiences in the browser.",
    wrongAnswerExplanations: {
      1: "Three.js does not interact with databases.",
      2: "Routing belongs to application frameworks.",
      3: "Authentication is handled through backend systems.",
    },
  },

  {
    id: "Q103",
    category: "Advanced Frontend Experiences",
    day: 8,
    careerLevel: "Senior",
    question:
      "What is a common cause of poor WebGL performance in complex 3D scenes?",
    answers: [
      "Excessive draw calls, geometry complexity, or large textures",
      "Using semantic HTML elements",
      "Adding too many API endpoints",
      "Using TypeScript instead of JavaScript",
    ],
    correctAnswer: 0,
    explanation:
      "Large numbers of draw calls, complex meshes, and oversized textures are common rendering bottlenecks.",
    wrongAnswerExplanations: {
      1: "Semantic HTML does not affect WebGL rendering performance.",
      2: "Backend endpoints do not directly impact GPU rendering workload.",
      3: "TypeScript transpiles to JavaScript and does not inherently affect WebGL performance.",
    },
  },

  {
    id: "Q104",
    category: "Advanced Frontend Experiences",
    day: 8,
    careerLevel: "Senior",
    question: "Why is requestAnimationFrame preferred for animation loops?",
    answers: [
      "It synchronizes updates with the browser's rendering cycle",
      "It guarantees exactly 60 FPS on every device",
      "It eliminates JavaScript execution overhead",
      "It automatically optimizes database queries",
    ],
    correctAnswer: 0,
    explanation:
      "requestAnimationFrame aligns updates with browser rendering, improving smoothness and reducing unnecessary work.",
    wrongAnswerExplanations: {
      1: "Actual frame rates depend on device capabilities and workload.",
      2: "JavaScript still executes during animation updates.",
      3: "Animation APIs are unrelated to databases.",
    },
  },

  {
    id: "Q105",
    category: "Advanced Frontend Experiences",
    day: 8,
    careerLevel: "Senior",
    question: "What is a major benefit of using Lottie animations?",
    answers: [
      "High-quality vector animations with relatively small file sizes",
      "Automatic accessibility compliance",
      "Native 3D rendering without WebGL",
      "Replacing all SVG assets automatically",
    ],
    correctAnswer: 0,
    explanation:
      "Lottie renders exported vector animations efficiently and usually requires less bandwidth than video.",
    wrongAnswerExplanations: {
      1: "Accessibility still requires proper implementation and testing.",
      2: "Lottie is not a 3D rendering engine.",
      3: "SVG assets and Lottie animations serve different purposes.",
    },
  },

  {
    id: "Q106",
    category: "Advanced Frontend Experiences",
    day: 8,
    careerLevel: "Senior",
    question:
      "How should accessibility be considered for motion-heavy experiences?",
    answers: [
      "Respect the user's prefers-reduced-motion setting and provide alternatives when appropriate",
      "Disable accessibility settings to maintain consistent animations",
      "Replace all animations with videos",
      "Require users to opt into accessibility manually",
    ],
    correctAnswer: 0,
    explanation:
      "Motion-sensitive users may require reduced-motion experiences, and modern accessibility standards support honoring this preference.",
    wrongAnswerExplanations: {
      1: "Accessibility settings should be respected rather than ignored.",
      2: "Videos can create similar accessibility concerns.",
      3: "Accessibility should be provided proactively.",
    },
  },

  {
    id: "Q107",
    category: "Advanced Frontend Experiences",
    day: 8,
    careerLevel: "Senior",
    question:
      "Why are transform and opacity commonly recommended for animations?",
    answers: [
      "They can often be GPU accelerated and avoid expensive layout recalculations",
      "They automatically reduce JavaScript bundle size",
      "They eliminate the need for responsive design",
      "They prevent browser caching",
    ],
    correctAnswer: 0,
    explanation:
      "Transform and opacity changes typically avoid triggering layout and paint operations, improving animation performance.",
    wrongAnswerExplanations: {
      1: "Animation properties do not directly affect bundle size.",
      2: "Responsive design remains essential.",
      3: "Caching behavior is unrelated.",
    },
  },

  {
    id: "Q108",
    category: "Advanced Frontend Experiences",
    day: 8,
    careerLevel: "Senior",
    question:
      "What is one of the most effective ways to optimize a 3D experience before deployment?",
    answers: [
      "Reduce texture sizes, simplify geometry, and lazy-load heavy assets",
      "Increase JavaScript bundle size to improve rendering quality",
      "Disable browser caching completely",
      "Render every 3D model on initial page load regardless of visibility",
    ],
    correctAnswer: 0,
    explanation:
      "Asset optimization and lazy loading significantly reduce bandwidth requirements and improve loading performance.",
    wrongAnswerExplanations: {
      1: "Larger bundles generally hurt performance.",
      2: "Caching improves load times rather than harming them.",
      3: "Rendering everything immediately increases startup cost and loading delays.",
    },
  },
  {
    id: "Q109",
    category: "Agentic AI Systems",
    day: 8,
    careerLevel: "Senior",
    question:
      "What is the primary purpose of function calling in an LLM-powered system?",
    answers: [
      "Allow the model to invoke external tools and APIs using structured arguments",
      "Increase the model's context window automatically",
      "Reduce token costs by removing prompts",
      "Replace retrieval systems such as vector databases",
    ],
    correctAnswer: 0,
    explanation:
      "Function calling allows a model to generate structured inputs for external tools, APIs, calculations, databases, or business processes, enabling reliable interactions with real-world systems.",
    wrongAnswerExplanations: {
      1: "Function calling does not change the model's available context window.",
      2: "Prompts are still required and token usage is not automatically reduced.",
      3: "Function calling complements retrieval systems rather than replacing them.",
    },
  },

  {
    id: "Q110",
    category: "Agentic AI Systems",
    day: 8,
    careerLevel: "Senior",
    question:
      "What problem does the Model Context Protocol (MCP) primarily address?",
    answers: [
      "Providing a standardized way for AI systems to interact with external tools and data sources",
      "Increasing GPU performance during model training",
      "Compressing vector embeddings for storage",
      "Converting prompts into JSON automatically",
    ],
    correctAnswer: 0,
    explanation:
      "MCP creates a consistent interface between AI models and external systems, reducing custom integration complexity.",
    wrongAnswerExplanations: {
      1: "MCP focuses on integrations, not hardware optimization.",
      2: "Embedding storage is unrelated to MCP's purpose.",
      3: "JSON formatting alone does not define MCP.",
    },
  },

  {
    id: "Q111",
    category: "Agentic AI Systems",
    day: 8,
    careerLevel: "Senior",
    question:
      "What is one of the main benefits of using an agent with tool access instead of a standalone chatbot?",
    answers: [
      "The agent can retrieve live information and take actions using external systems",
      "The agent automatically knows all future information",
      "The agent no longer requires prompts",
      "The agent permanently eliminates hallucinations",
    ],
    correctAnswer: 0,
    explanation:
      "Tool-enabled agents can interact with APIs, databases, search systems, and business workflows to accomplish tasks beyond text generation.",
    wrongAnswerExplanations: {
      1: "Agents still rely on available information sources.",
      2: "Prompts remain necessary for task instructions.",
      3: "Hallucinations can still occur and require mitigation.",
    },
  },

  {
    id: "Q112",
    category: "Agentic AI Systems",
    day: 8,
    careerLevel: "Senior",
    question: "What is the purpose of guardrails in an AI system?",
    answers: [
      "Enforce safety, compliance, and business constraints on model outputs and actions",
      "Increase token generation speed",
      "Replace authentication and authorization systems",
      "Automatically improve model accuracy",
    ],
    correctAnswer: 0,
    explanation:
      "Guardrails restrict unsafe behavior, policy violations, and unintended actions while improving trustworthiness.",
    wrongAnswerExplanations: {
      1: "Safety controls do not directly improve inference speed.",
      2: "Security systems remain necessary.",
      3: "Guardrails help reduce risk but do not guarantee accuracy.",
    },
  },

  {
    id: "Q113",
    category: "Agentic AI Systems",
    day: 8,
    careerLevel: "Senior",
    question:
      "Why are evaluations (evals) important in AI application development?",
    answers: [
      "They provide measurable ways to assess performance, reliability, and quality",
      "They eliminate the need for user testing",
      "They automatically fine-tune models during deployment",
      "They replace monitoring and observability systems",
    ],
    correctAnswer: 0,
    explanation:
      "Evaluations help teams objectively measure whether AI systems meet business and technical requirements.",
    wrongAnswerExplanations: {
      1: "User testing remains valuable even with strong evaluation frameworks.",
      2: "Evaluation and model training are separate activities.",
      3: "Monitoring remains necessary in production.",
    },
  },

  {
    id: "Q114",
    category: "Agentic AI Systems",
    day: 8,
    careerLevel: "Senior",
    question: "What is the primary goal of human-in-the-loop workflows?",
    answers: [
      "Allow humans to review, approve, or modify AI-generated outcomes before execution",
      "Completely eliminate automation",
      "Increase response latency intentionally",
      "Replace all evaluation processes",
    ],
    correctAnswer: 0,
    explanation:
      "Human oversight helps improve accuracy, compliance, and trust in high-impact workflows.",
    wrongAnswerExplanations: {
      1: "Human-in-the-loop augments automation rather than removing it.",
      2: "Latency may increase, but that is not the objective.",
      3: "Evaluations remain important even with human review.",
    },
  },

  {
    id: "Q115",
    category: "Agentic AI Systems",
    day: 8,
    careerLevel: "Senior",
    question: "What is multi-agent orchestration?",
    answers: [
      "Coordinating multiple AI agents that specialize in different tasks to solve a larger workflow",
      "Running multiple copies of the same prompt simultaneously",
      "Training several language models on identical datasets",
      "Combining SQL databases into a single schema",
    ],
    correctAnswer: 0,
    explanation:
      "Multi-agent systems can divide responsibilities such as planning, research, validation, and execution across specialized agents.",
    wrongAnswerExplanations: {
      1: "Parallel prompts alone do not constitute orchestration.",
      2: "Training procedures are separate from orchestration.",
      3: "Database architecture is unrelated.",
    },
  },

  {
    id: "Q116",
    category: "Agentic AI Systems",
    day: 8,
    careerLevel: "Senior",
    question:
      "Why is memory management important in long-running agent workflows?",
    answers: [
      "It helps agents maintain relevant context while avoiding excessive token usage",
      "It guarantees that no hallucinations occur",
      "It removes the need for vector databases",
      "It permanently stores every conversation forever",
    ],
    correctAnswer: 0,
    explanation:
      "Effective memory strategies balance context retention with cost, performance, and relevance.",
    wrongAnswerExplanations: {
      1: "Hallucinations remain possible regardless of memory design.",
      2: "Retrieval systems still provide value.",
      3: "Unlimited memory storage is usually impractical.",
    },
  },

  {
    id: "Q117",
    category: "Agentic AI Systems",
    day: 8,
    careerLevel: "Senior",
    question: "What is prompt chaining?",
    answers: [
      "Breaking a complex task into multiple sequential prompts and processing steps",
      "Combining all prompts into a single extremely long instruction",
      "Replacing APIs with static content",
      "Training a new foundation model from scratch",
    ],
    correctAnswer: 0,
    explanation:
      "Prompt chaining decomposes complicated problems into smaller, more manageable reasoning stages.",
    wrongAnswerExplanations: {
      1: "Very long prompts can reduce maintainability and reliability.",
      2: "Prompt chaining still works alongside APIs.",
      3: "Prompt design is unrelated to model pretraining.",
    },
  },

  {
    id: "Q118",
    category: "Agentic AI Systems",
    day: 8,
    careerLevel: "Senior",
    question:
      "What is one of the strongest use cases for workflow automation platforms such as n8n or Zapier?",
    answers: [
      "Connecting multiple services and automating business workflows with minimal custom code",
      "Training large language models from raw datasets",
      "Replacing relational databases entirely",
      "Rendering complex Three.js scenes",
    ],
    correctAnswer: 0,
    explanation:
      "Workflow automation platforms simplify integrations between applications and support event-driven business processes.",
    wrongAnswerExplanations: {
      1: "Model training requires dedicated AI infrastructure.",
      2: "Databases remain necessary for application data storage.",
      3: "Visual rendering is unrelated to workflow automation.",
    },
  },

  {
    id: "Q119",
    category: "Agentic AI Systems",
    day: 8,
    careerLevel: "Senior",
    question:
      "A content-generation agent can publish blog articles automatically. Which architecture is safest?",
    answers: [
      "Require evaluation checks and human approval before publishing to production",
      "Allow direct publishing whenever the model generates content",
      "Disable logging to improve publishing speed",
      "Store API keys in frontend JavaScript for easier access",
    ],
    correctAnswer: 0,
    explanation:
      "Publishing workflows benefit from validation, evaluations, and human approval steps to prevent errors and policy violations.",
    wrongAnswerExplanations: {
      1: "Fully autonomous publishing can introduce significant risk.",
      2: "Logging is critical for troubleshooting and auditing.",
      3: "Secrets should never be exposed to client applications.",
    },
  },

  {
    id: "Q120",
    category: "Agentic AI Systems",
    day: 8,
    careerLevel: "Senior",
    question:
      "When building an AI-powered SEO auditing agent, what should the agent do before recommending fixes?",
    answers: [
      "Gather evidence from the website, validate findings, and explain reasoning behind recommendations",
      "Assume all pages have identical SEO issues",
      "Recommend fixes without collecting data to reduce processing time",
      "Make website changes automatically without verification",
    ],
    correctAnswer: 0,
    explanation:
      "Reliable AI systems collect evidence, validate observations, and provide traceable reasoning before taking action.",
    wrongAnswerExplanations: {
      1: "SEO issues vary significantly between pages and websites.",
      2: "Data collection is necessary for informed recommendations.",
      3: "Automated changes without validation increase operational risk.",
    },
  },

  {
    id: "Q121",
    category: "QA Automation & Testing",
    day: 9,
    careerLevel: "Senior",
    question: "What is the primary objective of regression testing?",
    answers: [
      "Verify that new code changes have not broken existing functionality",
      "Improve application performance under peak load",
      "Validate database backups can be restored successfully",
      "Confirm new requirements have been defined correctly",
    ],
    correctAnswer: 0,
    explanation:
      "Regression testing ensures previously working features continue functioning after changes, bug fixes, or enhancements are introduced.",
    wrongAnswerExplanations: {
      1: "Load and performance testing focus on scalability, not regression validation.",
      2: "Backup restoration testing is a disaster recovery activity.",
      3: "Requirements validation occurs earlier in the software lifecycle.",
    },
  },

  {
    id: "Q122",
    category: "QA Automation & Testing",
    day: 9,
    careerLevel: "Senior",
    question: "What distinguishes integration testing from unit testing?",
    answers: [
      "Integration testing verifies interactions between components, while unit testing focuses on isolated code units",
      "Integration testing only validates UI layouts while unit testing validates APIs",
      "Integration testing requires production data while unit testing does not",
      "Integration testing replaces the need for end-to-end testing",
    ],
    correctAnswer: 0,
    explanation:
      "Integration tests validate how multiple system components communicate and behave together after individual unit testing has succeeded.",
    wrongAnswerExplanations: {
      1: "Integration testing extends beyond UI validation and frequently includes APIs and databases.",
      2: "Production data is not a requirement for integration testing.",
      3: "End-to-end testing validates complete workflows and still provides unique value.",
    },
  },

  {
    id: "Q123",
    category: "QA Automation & Testing",
    day: 9,
    careerLevel: "Senior",
    question: "What is the primary purpose of end-to-end (E2E) testing?",
    answers: [
      "Validate complete user workflows across integrated systems",
      "Measure application CPU utilization",
      "Verify individual methods within a single class",
      "Replace manual exploratory testing entirely",
    ],
    correctAnswer: 0,
    explanation:
      "E2E testing verifies that business processes function correctly from the user's perspective across multiple services and interfaces.",
    wrongAnswerExplanations: {
      1: "Performance metrics are evaluated through performance testing.",
      2: "Method-level validation belongs to unit testing.",
      3: "Exploratory testing continues to provide additional value.",
    },
  },

  {
    id: "Q124",
    category: "QA Automation & Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "Why is Playwright becoming popular for modern web automation testing?",
    answers: [
      "It provides reliable cross-browser automation with built-in waiting and modern testing capabilities",
      "It only supports Chromium-based browsers",
      "It completely eliminates flaky test scenarios",
      "It replaces API testing tools such as Postman",
    ],
    correctAnswer: 0,
    explanation:
      "Playwright supports Chromium, Firefox, and WebKit while offering advanced automation, tracing, and auto-wait functionality.",
    wrongAnswerExplanations: {
      1: "Playwright supports multiple browser engines.",
      2: "No testing framework can completely eliminate all flakiness.",
      3: "API testing tools still serve important purposes.",
    },
  },

  {
    id: "Q125",
    category: "QA Automation & Testing",
    day: 9,
    careerLevel: "Senior",
    question: "When is Cypress often preferred for frontend testing?",
    answers: [
      "When focusing on developer-friendly testing of modern web applications within the browser environment",
      "When testing native mobile applications exclusively",
      "When running large distributed database migration jobs",
      "When generating SQL execution plans automatically",
    ],
    correctAnswer: 0,
    explanation:
      "Cypress provides an excellent developer experience for browser-based testing and debugging.",
    wrongAnswerExplanations: {
      1: "Cypress is designed primarily for web applications.",
      2: "Database migrations are unrelated to browser automation.",
      3: "SQL execution plans are generated by database systems.",
    },
  },

  {
    id: "Q126",
    category: "QA Automation & Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "What is a major advantage of Selenium in enterprise environments?",
    answers: [
      "It has broad browser support and a mature ecosystem across multiple programming languages",
      "It only works with Java applications",
      "It automatically fixes failing tests using AI",
      "It requires no driver configuration",
    ],
    correctAnswer: 0,
    explanation:
      "Selenium remains widely adopted due to its flexibility, language support, and ecosystem maturity.",
    wrongAnswerExplanations: {
      1: "Selenium supports many programming languages.",
      2: "Test maintenance still requires engineering effort.",
      3: "Browser drivers and related configuration are often required.",
    },
  },

  {
    id: "Q127",
    category: "QA Automation & Testing",
    day: 9,
    careerLevel: "Senior",
    question: "What should be validated during API testing?",
    answers: [
      "Status codes, response payloads, business rules, headers, and error handling behavior",
      "Only the HTTP status code",
      "Only database indexes behind the API",
      "Only frontend CSS rendering",
    ],
    correctAnswer: 0,
    explanation:
      "Comprehensive API testing verifies functionality, validation rules, security, contracts, and failure scenarios.",
    wrongAnswerExplanations: {
      1: "Status codes alone do not guarantee correctness.",
      2: "Backend implementation details are only part of validation.",
      3: "CSS rendering belongs to UI testing.",
    },
  },

  {
    id: "Q128",
    category: "QA Automation & Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "What is the primary purpose of a requirements traceability matrix (RTM)?",
    answers: [
      "Map requirements to test cases, defects, and validation results",
      "Generate production database schemas",
      "Store application source code versions",
      "Manage deployment pipelines",
    ],
    correctAnswer: 0,
    explanation:
      "An RTM demonstrates test coverage and verifies requirements are properly validated during testing and releases.",
    wrongAnswerExplanations: {
      1: "Database schema management is unrelated to traceability.",
      2: "Source control systems manage code versions.",
      3: "CI/CD systems manage deployment automation.",
    },
  },

  {
    id: "Q129",
    category: "QA Automation & Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "What is the typical lifecycle of a software defect after discovery?",
    answers: [
      "Open, Assigned, Fixed, Retested, Verified, Closed",
      "Open, Ignored, Deleted",
      "Created, Released, Archived",
      "Investigated, Deployed, Approved",
    ],
    correctAnswer: 0,
    explanation:
      "Most defect-management processes follow a structured lifecycle from identification through verification and closure.",
    wrongAnswerExplanations: {
      1: "Ignoring defects is not a standard defect management process.",
      2: "Software releases are not equivalent to defect workflows.",
      3: "Those states do not fully represent defect tracking best practices.",
    },
  },

  {
    id: "Q130",
    category: "QA Automation & Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "A test repeatedly fails due to timing issues and inconsistent page loading. What should be investigated first?",
    answers: [
      "Synchronization and waiting strategies within the automation framework",
      "Replacing all automated tests with manual testing",
      "Disabling assertions to reduce failures",
      "Increasing server hardware without analysis",
    ],
    correctAnswer: 0,
    explanation:
      "Flaky tests are frequently caused by synchronization issues, race conditions, or improper waiting logic within automated tests.",
    wrongAnswerExplanations: {
      1: "Manual testing alone does not solve root automation issues.",
      2: "Removing assertions defeats the purpose of automation testing.",
      3: "Infrastructure upgrades may not address timing-related test failures.",
    },
  },

  {
    id: "Q131",
    category: "CI/CD & Test Automation",
    day: 9,
    careerLevel: "Senior",
    question: "What is the primary purpose of a CI/CD pipeline?",
    answers: [
      "Automate building, testing, and deploying software changes consistently",
      "Replace source control systems such as Git",
      "Eliminate the need for testing before deployment",
      "Allow developers to bypass code reviews",
    ],
    correctAnswer: 0,
    explanation:
      "CI/CD pipelines automate validation and deployment processes, helping teams deliver software safely, consistently, and frequently.",
    wrongAnswerExplanations: {
      1: "Source control remains essential and works alongside CI/CD systems.",
      2: "Testing is typically a critical stage within a CI/CD pipeline.",
      3: "Code reviews often remain an important quality gate.",
    },
  },

  {
    id: "Q132",
    category: "CI/CD & Test Automation",
    day: 9,
    careerLevel: "Senior",
    question:
      "Why should automated tests be integrated into a GitLab CI/CD pipeline?",
    answers: [
      "To detect defects early and prevent broken code from reaching later environments",
      "To eliminate the need for manual testing entirely",
      "To reduce application memory usage automatically",
      "To make code reviews unnecessary",
    ],
    correctAnswer: 0,
    explanation:
      "Automated testing helps identify issues quickly and prevents unstable code from progressing through the release process.",
    wrongAnswerExplanations: {
      1: "Manual testing and exploratory testing still provide value.",
      2: "Test automation does not directly impact memory utilization.",
      3: "Code reviews provide insights beyond automated testing.",
    },
  },

  {
    id: "Q133",
    category: "CI/CD & Test Automation",
    day: 9,
    careerLevel: "Senior",
    question: "What is the primary benefit of shift-left testing?",
    answers: [
      "Identifying defects earlier in the development lifecycle when they are less expensive to fix",
      "Moving all testing activities into production",
      "Replacing developers with automation engineers",
      "Avoiding the need for requirements reviews",
    ],
    correctAnswer: 0,
    explanation:
      "Shift-left testing emphasizes earlier validation, reducing cost and improving software quality before release.",
    wrongAnswerExplanations: {
      1: "Testing in production may still occur but is not the goal of shift-left testing.",
      2: "Development and testing roles remain complementary.",
      3: "Requirements reviews help prevent defects before implementation.",
    },
  },

  {
    id: "Q134",
    category: "CI/CD & Test Automation",
    day: 9,
    careerLevel: "Senior",
    question: "What is the purpose of a quality gate within a CI/CD pipeline?",
    answers: [
      "Prevent code from progressing if validation criteria are not met",
      "Automatically deploy every commit regardless of test results",
      "Increase build times to reduce deployment frequency",
      "Store production secrets in source control",
    ],
    correctAnswer: 0,
    explanation:
      "Quality gates enforce standards such as code coverage, security scans, and test success before deployment continues.",
    wrongAnswerExplanations: {
      1: "Failing tests should normally stop progression through the pipeline.",
      2: "Quality gates focus on software quality rather than slowing delivery.",
      3: "Secrets should be managed using secure secret-management systems.",
    },
  },

  {
    id: "Q135",
    category: "CI/CD & Test Automation",
    day: 9,
    careerLevel: "Senior",
    question:
      "Why are dependency vulnerability scans commonly included in CI/CD pipelines?",
    answers: [
      "To identify known security risks in third-party libraries before release",
      "To improve SQL query execution speed",
      "To automatically generate unit tests",
      "To replace penetration testing efforts completely",
    ],
    correctAnswer: 0,
    explanation:
      "Dependency scanning detects publicly disclosed vulnerabilities in software packages and libraries.",
    wrongAnswerExplanations: {
      1: "Security scanning does not optimize database performance.",
      2: "Dependency scanners identify risks rather than create tests.",
      3: "Security testing requires multiple complementary approaches.",
    },
  },

  {
    id: "Q136",
    category: "CI/CD & Test Automation",
    day: 9,
    careerLevel: "Senior",
    question:
      "What is the purpose of artifact promotion in a deployment pipeline?",
    answers: [
      "Move the exact same validated build artifact through environments without rebuilding it",
      "Recompile the application separately in every environment",
      "Allow production servers to modify application source code",
      "Eliminate environment-specific configuration management",
    ],
    correctAnswer: 0,
    explanation:
      "Artifact promotion improves consistency by ensuring the tested build is the same one deployed to production.",
    wrongAnswerExplanations: {
      1: "Rebuilding introduces opportunities for unintended differences.",
      2: "Source code changes should occur before builds are produced.",
      3: "Configuration management remains important.",
    },
  },

  {
    id: "Q137",
    category: "CI/CD & Test Automation",
    day: 9,
    careerLevel: "Senior",
    question:
      "What is the primary advantage of a blue-green deployment strategy?",
    answers: [
      "It reduces risk by allowing traffic to switch between two identical environments",
      "It removes the need for rollback procedures",
      "It guarantees applications contain no defects",
      "It doubles database storage automatically",
    ],
    correctAnswer: 0,
    explanation:
      "Blue-green deployments allow rapid rollback by maintaining separate environments and controlling traffic routing.",
    wrongAnswerExplanations: {
      1: "Rollback planning remains essential.",
      2: "Deployment strategies cannot eliminate software defects.",
      3: "Storage requirements depend on implementation.",
    },
  },

  {
    id: "Q138",
    category: "CI/CD & Test Automation",
    day: 9,
    careerLevel: "Senior",
    question: "How does a canary deployment reduce deployment risk?",
    answers: [
      "It exposes a small subset of users to changes before full rollout",
      "It deploys only during non-business hours",
      "It prevents monitoring from detecting errors",
      "It removes the need for load testing",
    ],
    correctAnswer: 0,
    explanation:
      "Canary deployments allow teams to validate production behavior on limited traffic before broad release.",
    wrongAnswerExplanations: {
      1: "Timing alone does not define a canary deployment.",
      2: "Monitoring becomes even more important during canary releases.",
      3: "Pre-release testing remains important.",
    },
  },

  {
    id: "Q139",
    category: "CI/CD & Test Automation",
    day: 9,
    careerLevel: "Senior",
    question: "What is a test harness?",
    answers: [
      "A framework or supporting code used to execute, monitor, and validate automated tests",
      "A database backup mechanism",
      "A cloud-hosted application monitoring platform",
      "A security policy document",
    ],
    correctAnswer: 0,
    explanation:
      "A test harness provides utilities, execution logic, mock services, and validation components used by automated tests.",
    wrongAnswerExplanations: {
      1: "Backups are unrelated to automated testing frameworks.",
      2: "Monitoring tools have a different purpose.",
      3: "Policies complement testing but are not test harnesses.",
    },
  },

  {
    id: "Q140",
    category: "CI/CD & Test Automation",
    day: 9,
    careerLevel: "Senior",
    question:
      "Which activity most directly supports release readiness validation?",
    answers: [
      "Reviewing test results, quality metrics, unresolved defects, and deployment readiness criteria",
      "Deploying software immediately after compilation succeeds",
      "Disabling failing tests to achieve a passing pipeline",
      "Skipping regression testing when schedules are compressed",
    ],
    correctAnswer: 0,
    explanation:
      "Release readiness reviews assess quality, risk, testing outcomes, and operational preparedness before deployment approval.",
    wrongAnswerExplanations: {
      1: "Compilation success alone does not confirm release quality.",
      2: "Disabling tests hides risk rather than addressing it.",
      3: "Regression testing helps identify unintended side effects before release.",
    },
  },

  {
    id: "Q141",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question: "What is the primary purpose of data reconciliation testing?",
    answers: [
      "Verify that source and target systems contain consistent and expected data after movement or transformation",
      "Improve database query performance by creating indexes",
      "Generate synthetic data for load testing automatically",
      "Replace business-user acceptance testing",
    ],
    correctAnswer: 0,
    explanation:
      "Data reconciliation testing validates that records, totals, and business-critical values match between source and target systems after ETL processes, migrations, or integrations.",
    wrongAnswerExplanations: {
      1: "Index creation improves performance but does not validate data accuracy.",
      2: "Test data generation is a separate testing activity.",
      3: "Reconciliation testing complements rather than replaces user acceptance testing.",
    },
  },

  {
    id: "Q142",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "When validating an ETL process, what is the most reliable approach for verifying transformed values?",
    answers: [
      "Compare transformed records against independently calculated expected results",
      "Confirm the ETL job completed successfully without warnings",
      "Verify row counts match between source and destination only",
      "Review the ETL developer's implementation notes",
    ],
    correctAnswer: 0,
    explanation:
      "Business transformations should be independently validated to ensure calculations and mappings produce expected results.",
    wrongAnswerExplanations: {
      1: "Successful execution does not guarantee correct data transformation.",
      2: "Matching row counts do not validate business logic accuracy.",
      3: "Documentation is useful but cannot replace data validation.",
    },
  },

  {
    id: "Q143",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question: "What is the purpose of referential integrity testing?",
    answers: [
      "Verify relationships between parent and child records remain valid",
      "Measure transaction performance under concurrent load",
      "Validate API authentication tokens",
      "Check dashboard rendering performance",
    ],
    correctAnswer: 0,
    explanation:
      "Referential integrity testing ensures foreign-key relationships remain accurate and related records are properly linked.",
    wrongAnswerExplanations: {
      1: "Performance testing serves a different purpose.",
      2: "Authentication token validation belongs to API security testing.",
      3: "Dashboard rendering is unrelated to relational integrity.",
    },
  },

  {
    id: "Q144",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "A source table contains 50,000 rows, while the target contains 49,950 rows after loading. What should be done first?",
    answers: [
      "Investigate missing records and determine whether business filtering rules explain the difference",
      "Immediately reload all target data",
      "Assume duplicate records were removed correctly",
      "Increase server memory allocation",
    ],
    correctAnswer: 0,
    explanation:
      "Differences must be reconciled to determine whether records were intentionally excluded or if a defect exists.",
    wrongAnswerExplanations: {
      1: "Reloading data without investigation can repeat the same issue.",
      2: "Assumptions about data quality should never replace validation.",
      3: "Memory allocation does not explain missing business records.",
    },
  },

  {
    id: "Q145",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "What is the strongest validation technique for a financial report?",
    answers: [
      "Reconcile report totals against trusted source system calculations",
      "Validate that all report pages load successfully",
      "Verify database indexes exist on reporting tables",
      "Compare font formatting to development standards",
    ],
    correctAnswer: 0,
    explanation:
      "Financial reports must be validated against authoritative systems to ensure accuracy and compliance.",
    wrongAnswerExplanations: {
      1: "Page rendering does not confirm data accuracy.",
      2: "Indexes may improve performance but not correctness.",
      3: "Formatting validation does not verify calculations.",
    },
  },

  {
    id: "Q146",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question: "What does data completeness testing verify?",
    answers: [
      "All required records and mandatory fields are present after processing",
      "The database server has sufficient storage capacity",
      "Every query executes in under one second",
      "The application meets accessibility standards",
    ],
    correctAnswer: 0,
    explanation:
      "Completeness testing ensures expected data arrives correctly and that required attributes are populated.",
    wrongAnswerExplanations: {
      1: "Storage utilization is an infrastructure concern.",
      2: "Performance requirements are separate from completeness validation.",
      3: "Accessibility testing addresses usability rather than data quality.",
    },
  },

  {
    id: "Q147",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "When testing Apache Superset dashboards, what should be validated beyond visual appearance?",
    answers: [
      "Filters, calculations, permissions, dataset mappings, and displayed metrics",
      "Only chart colors and branding consistency",
      "The number of dashboards deployed to production",
      "Browser cache expiration settings exclusively",
    ],
    correctAnswer: 0,
    explanation:
      "BI dashboard testing requires validating data accuracy, security, calculations, filtering behavior, and user permissions.",
    wrongAnswerExplanations: {
      1: "Visual validation alone cannot ensure correct reporting.",
      2: "Quantity does not validate quality.",
      3: "Caching is only one small aspect of dashboard delivery.",
    },
  },

  {
    id: "Q148",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "A database migration moves data from SQL Server to Amazon Aurora. What should be validated after migration?",
    answers: [
      "Data integrity, application compatibility, reconciliation results, and regression behavior",
      "Only whether migration scripts completed successfully",
      "Only whether all tables exist in the destination",
      "Only database backup schedules in the new environment",
    ],
    correctAnswer: 0,
    explanation:
      "Successful migrations require comprehensive validation of data, functionality, and application behavior.",
    wrongAnswerExplanations: {
      1: "Migration success alone does not guarantee correct data.",
      2: "Table existence does not validate contents.",
      3: "Backups are important but do not prove migration correctness.",
    },
  },

  {
    id: "Q149",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "Why is transaction testing important when validating business-critical workflows?",
    answers: [
      "It confirms multi-step operations succeed completely or rollback safely when failures occur",
      "It automatically improves query performance",
      "It eliminates the need for integration testing",
      "It reduces storage requirements for historical data",
    ],
    correctAnswer: 0,
    explanation:
      "Transaction testing verifies consistency, rollback behavior, and proper enforcement of ACID principles.",
    wrongAnswerExplanations: {
      1: "Transactions focus on data integrity rather than optimization.",
      2: "Integration testing still remains necessary.",
      3: "Storage requirements are independent of transaction validation.",
    },
  },

  {
    id: "Q150",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question: "What is the primary purpose of data profiling during testing?",
    answers: [
      "Understand data distributions, patterns, anomalies, and quality characteristics before validation",
      "Automatically generate production-ready indexes",
      "Replace reconciliation testing completely",
      "Deploy BI dashboards automatically",
    ],
    correctAnswer: 0,
    explanation:
      "Data profiling helps testers understand expected data characteristics and identify potential quality issues before validation begins.",
    wrongAnswerExplanations: {
      1: "Index recommendations may result from analysis, but profiling is broader.",
      2: "Profiling supports, but does not replace, reconciliation efforts.",
      3: "Dashboard deployment is unrelated to data profiling.",
    },
  },

  {
    id: "Q151",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Mid-Level",
    question:
      "You need to return states that have more than 100 customers. Which query pattern is correct?",
    answers: [
      "Use GROUP BY State and HAVING COUNT(*) > 100",
      "Use WHERE COUNT(*) > 100 before GROUP BY",
      "Use ORDER BY COUNT(*) > 100",
      "Use DISTINCT COUNT(*) > 100",
    ],
    correctAnswer: 0,
    explanation:
      "HAVING filters grouped results after aggregations are calculated.",
    wrongAnswerExplanations: {
      1: "Aggregate functions cannot be used directly in a WHERE clause.",
      2: "ORDER BY sorts results and does not filter them.",
      3: "DISTINCT removes duplicates but does not filter grouped totals.",
    },
  },
  {
    id: "Q152",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Mid-Level",
    question: "Which statement best describes normalization?",
    answers: [
      "Structuring tables to reduce redundancy and data anomalies",
      "Creating indexes on every column",
      "Converting all columns to VARCHAR",
      "Storing all business data in a single table",
    ],
    correctAnswer: 0,
    explanation:
      "Normalization organizes data into related tables while reducing duplication.",
    wrongAnswerExplanations: {
      1: "Indexing improves performance but is unrelated to normalization.",
      2: "Data types should match business requirements.",
      3: "Large single tables often increase redundancy and anomalies.",
    },
  },
  {
    id: "Q153",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Mid-Level",
    question: "Which query is considered non-sargable?",
    answers: [
      "WHERE YEAR(OrderDate) = 2026",
      "WHERE OrderDate >= '2026-01-01' AND OrderDate < '2027-01-01'",
      "WHERE CustomerId = 10",
      "WHERE Status IN ('Open','Pending')",
    ],
    correctAnswer: 0,
    explanation:
      "Functions applied to indexed columns often prevent efficient index seeks.",
    wrongAnswerExplanations: {
      1: "This allows SQL Server to seek directly using the date index.",
      2: "Equality predicates are typically highly efficient.",
      3: "IN conditions can still utilize indexes.",
    },
  },
  {
    id: "Q154",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Mid-Level",
    question: "Why might you choose a tuple instead of a list?",
    answers: [
      "The data should not change after creation",
      "Tuples can only store primitive values",
      "Lists cannot be used inside functions",
      "Tuples automatically sort themselves",
    ],
    correctAnswer: 0,
    explanation:
      "Tuples are immutable and useful when values should remain unchanged.",
    wrongAnswerExplanations: {
      1: "Tuples can store any Python object.",
      2: "Lists are commonly used within functions.",
      3: "Tuples do not automatically sort.",
    },
  },
  {
    id: "Q155",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Mid-Level",
    question:
      "What is an advantage of using a generator instead of returning a list?",
    answers: [
      "Generators produce values lazily and use less memory",
      "Generators always execute faster",
      "Generators can only return integers",
      "Generators automatically run in parallel",
    ],
    correctAnswer: 0,
    explanation:
      "Generators compute values as needed instead of allocating the entire collection.",
    wrongAnswerExplanations: {
      1: "Performance depends on workload.",
      2: "Generators can return any object type.",
      3: "Generators do not provide parallel execution.",
    },
  },
  {
    id: "Q156",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Mid-Level",
    question: "What is the average lookup complexity of a Python dictionary?",
    answers: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    correctAnswer: 0,
    explanation:
      "Python dictionaries use hash tables, allowing near-constant lookup times.",
    wrongAnswerExplanations: {
      1: "Linear search occurs in lists, not dictionaries.",
      2: "Balanced trees provide O(log n), not Python dictionaries.",
      3: "Quadratic complexity is incorrect for normal dictionary lookups.",
    },
  },
  {
    id: "Q157",
    category: "REST APIs",
    day: 3,
    careerLevel: "Mid-Level",
    question:
      "A request contains an invalid JWT token. Which status code is most appropriate?",
    answers: [
      "401 Unauthorized",
      "403 Forbidden",
      "404 Not Found",
      "409 Conflict",
    ],
    correctAnswer: 0,
    explanation:
      "401 indicates authentication credentials are missing or invalid.",
    wrongAnswerExplanations: {
      1: "403 indicates authentication succeeded but authorization failed.",
      2: "404 means the resource cannot be located.",
      3: "409 indicates a conflict with current resource state.",
    },
  },
  {
    id: "Q158",
    category: "REST APIs",
    day: 3,
    careerLevel: "Mid-Level",
    question:
      "An authenticated user attempts to access an admin-only endpoint. Which response is correct?",
    answers: ["403 Forbidden", "401 Unauthorized", "201 Created", "200 OK"],
    correctAnswer: 0,
    explanation:
      "The user is authenticated but does not have sufficient permissions.",
    wrongAnswerExplanations: {
      1: "Authentication already succeeded.",
      2: "The request was not successful.",
      3: "The operation should not be allowed.",
    },
  },
  {
    id: "Q159",
    category: "REST APIs",
    day: 3,
    careerLevel: "Mid-Level",
    question: "What makes a REST API stateless?",
    answers: [
      "Each request contains all information needed to be processed",
      "The server stores every user's session indefinitely",
      "Only GET requests are allowed",
      "The database is disconnected between requests",
    ],
    correctAnswer: 0,
    explanation:
      "REST requires requests to contain sufficient context without relying on server-managed session state.",
    wrongAnswerExplanations: {
      1: "Persistent session storage violates REST stateless principles.",
      2: "REST supports multiple HTTP methods.",
      3: "Database connectivity is unrelated.",
    },
  },
  {
    id: "Q160",
    category: "React Development",
    day: 4,
    careerLevel: "Mid-Level",
    question: "When does the cleanup function returned by useEffect execute?",
    answers: [
      "Before the effect reruns and when the component unmounts",
      "Only on the first render",
      "Only when a state update fails",
      "Before every render regardless of dependencies",
    ],
    correctAnswer: 0,
    explanation:
      "React runs cleanup before rerunning an effect and during component unmount.",
    wrongAnswerExplanations: {
      1: "Cleanup occurs throughout the lifecycle.",
      2: "State failures do not trigger cleanup.",
      3: "Cleanup timing depends on effect execution.",
    },
  },
  {
    id: "Q161",
    category: "React Development",
    day: 4,
    careerLevel: "Mid-Level",
    question:
      "What happens if useEffect is declared without a dependency array?",
    answers: [
      "It runs after every render",
      "It runs only once",
      "It never executes",
      "It runs before rendering",
    ],
    correctAnswer: 0,
    explanation:
      "An effect without dependencies executes after every completed render.",
    wrongAnswerExplanations: {
      1: "An empty dependency array causes this behavior.",
      2: "useEffect always executes unless removed.",
      3: "Effects execute after rendering completes.",
    },
  },
  {
    id: "Q162",
    category: "React Development",
    day: 4,
    careerLevel: "Mid-Level",
    question: "Why is a dependency array important for useEffect?",
    answers: [
      "It controls when React reruns the effect",
      "It prevents state from changing",
      "It guarantees better performance",
      "It replaces useState",
    ],
    correctAnswer: 0,
    explanation:
      "Dependencies determine when React should rerun the effect based on value changes.",
    wrongAnswerExplanations: {
      1: "State updates still occur normally.",
      2: "Incorrect dependencies can still hurt performance.",
      3: "useEffect and useState serve different purposes.",
    },
  },
  {
    id: "Q163",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "A source system contains 125,432 customer records and the target data warehouse contains 125,410 records after an ETL load. What should be done first?",
    answers: [
      "Perform data reconciliation to identify missing records and determine whether the difference is expected",
      "Assume duplicates were removed and approve the load",
      "Add missing rows manually to match the count",
      "Rebuild all indexes before investigating",
    ],
    correctAnswer: 0,
    explanation:
      "The first step is to reconcile source and target data to determine whether the discrepancy is expected, filtered, rejected, or caused by a defect.",
    wrongAnswerExplanations: {
      1: "Record count differences require validation before assumptions are made.",
      2: "Manually modifying data can hide root causes and introduce additional errors.",
      3: "Indexes may affect performance but do not explain missing records.",
    },
  },
  {
    id: "Q164",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "Which SQL query is typically used to verify duplicate customer records exist in a table?",
    answers: [
      "SELECT CustomerId, COUNT(*) FROM Customers GROUP BY CustomerId HAVING COUNT(*) > 1",
      "SELECT DISTINCT CustomerId FROM Customers",
      "SELECT TOP 1 * FROM Customers",
      "SELECT * FROM Customers ORDER BY CustomerId",
    ],
    correctAnswer: 0,
    explanation:
      "Grouping and filtering with HAVING COUNT(*) > 1 identifies duplicate values.",
    wrongAnswerExplanations: {
      1: "DISTINCT removes duplicates but does not reveal whether duplicates exist.",
      2: "TOP 1 retrieves a single record and cannot identify duplicates.",
      3: "Sorting records does not detect duplicate values.",
    },
  },
  {
    id: "Q165",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question: "What is the primary purpose of referential integrity testing?",
    answers: [
      "Verify foreign-key relationships remain valid between related tables",
      "Measure database response times under load",
      "Detect application memory leaks",
      "Validate CSS styling consistency",
    ],
    correctAnswer: 0,
    explanation:
      "Referential integrity testing ensures child records correctly reference parent records.",
    wrongAnswerExplanations: {
      1: "Performance testing measures speed rather than data relationships.",
      2: "Memory leak testing is unrelated to database integrity.",
      3: "CSS testing is unrelated to relational database validation.",
    },
  },
  {
    id: "Q166",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "Which validation best confirms an ETL transformation calculated revenue correctly?",
    answers: [
      "Compare transformed results against independently calculated expected values",
      "Verify the ETL completed without errors",
      "Confirm the destination table exists",
      "Check server CPU utilization during execution",
    ],
    correctAnswer: 0,
    explanation:
      "Transformation logic should be independently verified against known expected outputs.",
    wrongAnswerExplanations: {
      1: "A successful execution does not guarantee correct calculations.",
      2: "Table existence does not validate data accuracy.",
      3: "Infrastructure metrics do not verify transformation correctness.",
    },
  },
  {
    id: "Q167",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "When validating financial reports, which testing approach provides the strongest confidence?",
    answers: [
      "Reconcile report totals against trusted source system data",
      "Review only a few randomly selected records",
      "Validate column names match specifications",
      "Verify the report loads within acceptable performance thresholds",
    ],
    correctAnswer: 0,
    explanation:
      "Financial reports should be reconciled to authoritative source systems to ensure accuracy.",
    wrongAnswerExplanations: {
      1: "Sampling helps but does not fully validate totals.",
      2: "Metadata validation cannot verify business calculations.",
      3: "Performance does not guarantee data correctness.",
    },
  },
  {
    id: "Q168",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "A dashboard displays 1,500 sales but the source query returns 1,725 sales. What is the best next step?",
    answers: [
      "Investigate dashboard filters, joins, permissions, and aggregation logic",
      "Refresh the browser repeatedly",
      "Restart the database server",
      "Increase dashboard font size for visibility",
    ],
    correctAnswer: 0,
    explanation:
      "Differences often result from filters, joins, role permissions, or calculation logic.",
    wrongAnswerExplanations: {
      1: "Refreshing does not identify the root cause.",
      2: "Infrastructure changes rarely explain calculation discrepancies.",
      3: "Presentation settings do not affect underlying data.",
    },
  },
  {
    id: "Q169",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question: "What is data completeness testing?",
    answers: [
      "Verifying all required records and fields were successfully loaded",
      "Testing whether users can edit data",
      "Checking database backup schedules",
      "Validating REST API authentication",
    ],
    correctAnswer: 0,
    explanation:
      "Completeness testing ensures expected records and required fields are present.",
    wrongAnswerExplanations: {
      1: "User editing is functional testing.",
      2: "Backup validation is an operational activity.",
      3: "Authentication testing focuses on security.",
    },
  },
  {
    id: "Q170",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "A transaction inserts a row into Orders but fails to insert a related row into OrderDetails. Which database concept should prevent partial completion?",
    answers: [
      "ACID transaction consistency and rollback",
      "Index fragmentation management",
      "Database caching",
      "Query optimization",
    ],
    correctAnswer: 0,
    explanation:
      "Transactions ensure all related operations succeed or the entire set is rolled back.",
    wrongAnswerExplanations: {
      1: "Fragmentation impacts performance, not transactional integrity.",
      2: "Caching does not guarantee consistency.",
      3: "Query optimization affects speed, not rollback behavior.",
    },
  },
  {
    id: "Q171",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question: "Which test best validates role-based reporting permissions?",
    answers: [
      "Validate report access and visible data using accounts with different roles",
      "Execute the report only as an administrator",
      "Check dashboard colors and themes",
      "Verify report performance during peak hours",
    ],
    correctAnswer: 0,
    explanation:
      "Role-based testing ensures each user sees only authorized reports and data.",
    wrongAnswerExplanations: {
      1: "Administrator testing alone cannot verify restricted permissions.",
      2: "Visual styling does not validate security.",
      3: "Performance testing does not confirm authorization rules.",
    },
  },
  {
    id: "Q172",
    category: "Data Validation & Database Testing",
    day: 9,
    careerLevel: "Senior",
    question:
      "Which validation strategy provides the strongest assurance after migrating a database to a cloud platform such as Amazon Aurora?",
    answers: [
      "Execute regression, reconciliation, integrity, and functional validation tests against the migrated environment",
      "Verify the migration completed successfully and stop testing",
      "Compare database storage size only",
      "Restart all application servers after migration",
    ],
    correctAnswer: 0,
    explanation:
      "Cloud migrations require comprehensive validation of functionality, integrity, reconciliation, and compatibility.",
    wrongAnswerExplanations: {
      1: "Successful migration does not prove application behavior remains correct.",
      2: "Storage size alone cannot validate accuracy.",
      3: "Server restarts do not validate migrated data or functionality.",
    },
  },

  {
    id: "Q173",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Mid-Level",
    question: "What is the primary difference between WHERE and HAVING in SQL?",
    answers: [
      "WHERE filters rows before grouping, while HAVING filters groups after aggregation",
      "HAVING is always faster than WHERE because it runs later",
      "WHERE can filter aggregate functions directly while HAVING cannot",
      "WHERE is only used with JOINs while HAVING works with all queries",
    ],
    correctAnswer: 0,
    explanation:
      "WHERE filters individual rows before grouping occurs. HAVING filters grouped results after aggregate calculations such as COUNT, SUM, or AVG have been performed.",
    wrongAnswerExplanations: {
      1: "Performance depends on query design and indexes, not simply the clause used.",
      2: "Aggregate functions are typically used with HAVING, not WHERE.",
      3: "WHERE can be used in many query types beyond JOIN operations.",
    },
  },

  {
    id: "Q174",
    category: "SQL Server Foundations",
    day: 1,
    careerLevel: "Mid-Level",
    question:
      "Which query correctly returns states with more than 100 customers?",
    answers: [
      "SELECT State FROM Customers GROUP BY State HAVING COUNT(*) > 100",
      "SELECT State FROM Customers WHERE COUNT(*) > 100 GROUP BY State",
      "SELECT State FROM Customers ORDER BY COUNT(*) > 100",
      "SELECT DISTINCT State FROM Customers WHERE COUNT(*) > 100",
    ],
    correctAnswer: 0,
    explanation:
      "HAVING is evaluated after grouping and can filter aggregated results such as COUNT(*).",
    wrongAnswerExplanations: {
      1: "Aggregate functions cannot be used directly in a WHERE clause.",
      2: "ORDER BY sorts results rather than filtering them.",
      3: "DISTINCT does not support aggregate filtering.",
    },
  },

  {
    id: "Q175",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Mid-Level",
    question: "What is the key difference between a Python list and tuple?",
    answers: [
      "Lists are mutable while tuples are immutable",
      "Tuples can only contain primitive values",
      "Lists cannot be passed to functions",
      "Tuples are always stored in less memory than lists",
    ],
    correctAnswer: 0,
    explanation:
      "Lists can be modified after creation, whereas tuples cannot be changed once created.",
    wrongAnswerExplanations: {
      1: "Tuples can store any Python object type.",
      2: "Lists are regularly passed as function arguments.",
      3: "Tuples are often more memory efficient, but not always by a guaranteed amount.",
    },
  },

  {
    id: "Q176",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Mid-Level",
    question: "When would a tuple generally be preferred over a list?",
    answers: [
      "When the collection should remain unchanged after creation",
      "When frequent modifications are required",
      "When working with asynchronous functions",
      "When storing dictionary values",
    ],
    correctAnswer: 0,
    explanation:
      "Tuples are useful when values represent fixed data that should not change.",
    wrongAnswerExplanations: {
      1: "Lists are generally better for frequent modifications.",
      2: "Async programming does not require tuples.",
      3: "Lists and tuples can both be stored inside dictionaries.",
    },
  },

  {
    id: "Q177",
    category: "Python Backend Development",
    day: 2,
    careerLevel: "Mid-Level",
    question:
      "Why might a tuple be chosen as a dictionary key instead of a list?",
    answers: [
      "Tuples are immutable and hashable when their contents are hashable",
      "Tuples execute faster than dictionaries",
      "Lists cannot contain strings",
      "Tuples automatically guarantee uniqueness",
    ],
    correctAnswer: 0,
    explanation:
      "Dictionary keys must be hashable. Lists are mutable and therefore cannot serve as dictionary keys.",
    wrongAnswerExplanations: {
      1: "Dictionary behavior is unrelated to tuple execution speed.",
      2: "Lists can absolutely contain strings.",
      3: "Tuple values themselves are not guaranteed to be unique.",
    },
  },

  {
    id: "Q178",
    category: "REST APIs",
    day: 3,
    careerLevel: "Mid-Level",
    question: "What is the difference between HTTP 401 and HTTP 403?",
    answers: [
      "401 indicates authentication is missing or invalid, while 403 means authentication succeeded but access is denied",
      "401 means the resource does not exist, while 403 means authentication failed",
      "401 and 403 are interchangeable and depend on developer preference",
      "401 is used only for APIs while 403 is used only for websites",
    ],
    correctAnswer: 0,
    explanation:
      "HTTP 401 indicates an authentication issue. HTTP 403 indicates authorization failure despite valid authentication.",
    wrongAnswerExplanations: {
      1: "404 represents a missing resource, not 401.",
      2: "These status codes represent distinct situations.",
      3: "Both status codes apply to APIs and websites.",
    },
  },

  {
    id: "Q179",
    category: "REST APIs",
    day: 3,
    careerLevel: "Mid-Level",
    question:
      "A valid user attempts to access an administrator-only endpoint. Which response is most appropriate?",
    answers: [
      "403 Forbidden",
      "401 Unauthorized",
      "404 Not Found",
      "201 Created",
    ],
    correctAnswer: 0,
    explanation:
      "The user is authenticated but lacks authorization to access the protected resource.",
    wrongAnswerExplanations: {
      1: "Authentication already succeeded.",
      2: "The endpoint exists; access is simply restricted.",
      3: "The request was not successful and no resource was created.",
    },
  },

  {
    id: "Q180",
    category: "REST APIs",
    day: 3,
    careerLevel: "Mid-Level",
    question:
      "A request contains no authentication token at all. Which status code is generally most appropriate?",
    answers: [
      "401 Unauthorized",
      "403 Forbidden",
      "409 Conflict",
      "204 No Content",
    ],
    correctAnswer: 0,
    explanation:
      "401 is used when authentication credentials are missing or invalid.",
    wrongAnswerExplanations: {
      1: "403 indicates authenticated users without sufficient privileges.",
      2: "409 indicates a conflict with the current resource state.",
      3: "204 indicates a successful request with no response body.",
    },
  },

  {
    id: "Q181",
    category: "React Development",
    day: 4,
    careerLevel: "Mid-Level",
    question:
      "What happens when useEffect is declared with an empty dependency array?",
    answers: [
      "It runs once after the component mounts and cleanup runs during unmount",
      "It runs after every render",
      "It executes before the component renders",
      "It never executes",
    ],
    correctAnswer: 0,
    explanation:
      "An empty dependency array causes the effect to run once after the initial render and cleanup on unmount.",
    wrongAnswerExplanations: {
      1: "That behavior occurs when no dependency array is provided.",
      2: "Effects execute after rendering, not before.",
      3: "useEffect always executes unless removed.",
    },
  },

  {
    id: "Q182",
    category: "React Development",
    day: 4,
    careerLevel: "Mid-Level",
    question: "When does the cleanup function returned from useEffect execute?",
    answers: [
      "Before the effect reruns and when the component unmounts",
      "Only when a state update fails",
      "Only once during the initial render",
      "Immediately after the effect finishes executing",
    ],
    correctAnswer: 0,
    explanation:
      "Cleanup functions prevent memory leaks by removing subscriptions, event listeners, and other resources before reruns or unmounting.",
    wrongAnswerExplanations: {
      1: "Cleanup is unrelated to failed state updates.",
      2: "Cleanup can occur multiple times throughout a component lifecycle.",
      3: "Cleanup waits until rerun or unmount events.",
    },
  },

  {
    id: "Q183",
    category: "React Development",
    day: 4,
    careerLevel: "Mid-Level",
    question:
      "What happens when useEffect is declared without a dependency array?",
    answers: [
      "The effect runs after every completed render",
      "The effect runs only once",
      "The effect runs before rendering begins",
      "The effect executes only during state updates",
    ],
    correctAnswer: 0,
    explanation:
      "Without dependencies, React runs the effect after every render cycle.",
    wrongAnswerExplanations: {
      1: "An empty dependency array causes single execution behavior.",
      2: "Effects always run after rendering.",
      3: "Effects run after every render, not just state changes.",
    },
  },

  {
    id: "Q184",
    category: "React Development",
    day: 4,
    careerLevel: "Mid-Level",
    question: "Why is the dependency array important in useEffect?",
    answers: [
      "It controls when React should rerun an effect based on value changes",
      "It prevents state from updating inside components",
      "It guarantees performance improvements in all scenarios",
      "It replaces the need for event handlers",
    ],
    correctAnswer: 0,
    explanation:
      "Dependencies inform React which values should trigger effect re-execution when they change.",
    wrongAnswerExplanations: {
      1: "Component state updates continue to work normally.",
      2: "Incorrect dependency management can still lead to performance issues.",
      3: "Effects and event handlers solve different problems.",
    },
  },

  {
    id: "Q185",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Junior",
    question:
      "What is the primary difference between var and let in JavaScript?",
    answers: [
      "let has block scope while var has function scope",
      "var can store strings while let cannot",
      "let is asynchronous while var is synchronous",
      "var is only available in ES6 and later",
    ],
    correctAnswer: 0,
    explanation:
      "The key difference is scope. let is limited to the block in which it is declared, while var is scoped to the containing function.",
    wrongAnswerExplanations: {
      1: "Both var and let can store strings and other JavaScript data types.",
      2: "Scope and execution behavior are unrelated concepts.",
      3: "let was introduced in ES6, while var existed since the beginning of JavaScript.",
    },
  },

  {
    id: "Q186",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Junior",
    question: "How does hoisting differ between var and let?",
    answers: [
      "var is hoisted and initialized to undefined, while let is hoisted but cannot be accessed before initialization",
      "Neither var nor let are hoisted",
      "Both var and let are initialized to undefined and behave identically",
      "let is hoisted but var is not",
    ],
    correctAnswer: 0,
    explanation:
      "Both are hoisted, but let exists in the temporal dead zone until initialized, preventing access before declaration.",
    wrongAnswerExplanations: {
      1: "Both declarations are hoisted by JavaScript.",
      2: "Their initialization behavior differs significantly.",
      3: "var is also hoisted.",
    },
  },

  {
    id: "Q187",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Junior",
    question: "What is the difference between == and ===?",
    answers: [
      "== compares values after type coercion, while === compares both type and value",
      "=== only works with numbers",
      "== compares type while === compares only values",
      "There is no difference in modern JavaScript",
    ],
    correctAnswer: 0,
    explanation:
      "=== is the strict equality operator and does not perform type conversion before comparison.",
    wrongAnswerExplanations: {
      1: "=== works with all JavaScript types.",
      2: "The descriptions of == and === are reversed.",
      3: "The difference remains important and frequently tested.",
    },
  },

  {
    id: "Q188",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Junior",
    question: "What is the primary difference between let and const?",
    answers: [
      "let variables can be reassigned while const variables cannot",
      "const variables must always contain strings",
      "let variables are block-scoped and const variables are function-scoped",
      "const variables cannot hold objects or arrays",
    ],
    correctAnswer: 0,
    explanation: "A const variable cannot be reassigned after declaration.",
    wrongAnswerExplanations: {
      1: "const can store any JavaScript data type.",
      2: "Both let and const use block scope.",
      3: "Objects and arrays can be assigned to const variables.",
    },
  },

  {
    id: "Q189",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Junior",
    question: "What is the difference between undefined and null?",
    answers: [
      "undefined usually represents a missing value assigned by JavaScript, while null is an intentional empty value",
      "Both values are completely identical",
      "null means the variable was never declared",
      "undefined is only used in arrays",
    ],
    correctAnswer: 0,
    explanation:
      "undefined often means a value has not been assigned, while null intentionally represents the absence of a value.",
    wrongAnswerExplanations: {
      1: "They are different primitive values.",
      2: "Undeclared variables throw a ReferenceError.",
      3: "undefined appears in many situations outside arrays.",
    },
  },

  {
    id: "Q190",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Mid-Level",
    question: "Which action would most likely improve website performance?",
    answers: [
      "Lazy loading images and components that are not immediately needed",
      "Increasing image resolution beyond display requirements",
      "Loading every component during initial page render",
      "Disabling browser caching",
    ],
    correctAnswer: 0,
    explanation:
      "Lazy loading reduces the amount of work required during the initial page load.",
    wrongAnswerExplanations: {
      1: "Larger images increase page weight.",
      2: "Loading unnecessary code initially hurts performance.",
      3: "Caching generally improves performance.",
    },
  },

  {
    id: "Q191",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Mid-Level",
    question: "In JavaScript, what does the 'this' keyword typically refer to?",
    answers: [
      "The object that owns or invokes the current function",
      "The function's return value",
      "The global DOM tree",
      "The most recently declared variable",
    ],
    correctAnswer: 0,
    explanation:
      "The value of this depends on how a function is called and the execution context.",
    wrongAnswerExplanations: {
      1: "this is unrelated to return values.",
      2: "this may refer to various objects, not the entire DOM.",
      3: "Variable declarations do not control this.",
    },
  },

  {
    id: "Q192",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Mid-Level",
    question: "How do arrow functions differ from regular functions?",
    answers: [
      "Arrow functions do not have their own this binding",
      "Arrow functions can only return primitive values",
      "Arrow functions are always asynchronous",
      "Arrow functions cannot accept parameters",
    ],
    correctAnswer: 0,
    explanation:
      "Arrow functions inherit this from the surrounding lexical scope.",
    wrongAnswerExplanations: {
      1: "Arrow functions can return any type.",
      2: "Arrow functions can be synchronous or asynchronous.",
      3: "Arrow functions support parameters.",
    },
  },

  {
    id: "Q193",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Mid-Level",
    question:
      "What is a key difference between a function declaration and a function expression?",
    answers: [
      "Function declarations are fully hoisted, while function expressions behave like variable assignments",
      "Function expressions cannot accept arguments",
      "Function declarations only work inside classes",
      "Function expressions automatically execute when defined",
    ],
    correctAnswer: 0,
    explanation:
      "Function declarations may be called before they appear in code due to hoisting.",
    wrongAnswerExplanations: {
      1: "Function expressions support parameters normally.",
      2: "Function declarations work throughout JavaScript.",
      3: "Function expressions require invocation.",
    },
  },

  {
    id: "Q194",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Mid-Level",
    question:
      "What is the output of this code?\n\nsetTimeout(() => console.log('a'), 0);\nconsole.log('b');\nconsole.log('c');",
    answers: ["b, c, a", "a, b, c", "b, a, c", "c, b, a"],
    correctAnswer: 0,
    explanation:
      "The timeout callback enters the event queue and executes after the synchronous code has completed.",
    wrongAnswerExplanations: {
      1: "setTimeout does not execute immediately.",
      2: "The event loop processes callbacks after synchronous code completes.",
      3: "console.log('b') executes first.",
    },
  },

  {
    id: "Q195",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Junior",
    question: "What is included in the CSS Box Model?",
    answers: [
      "Content, padding, border, and margin",
      "Content, grid, flexbox, and border",
      "HTML, CSS, JavaScript, and DOM",
      "Width, height, color, and display",
    ],
    correctAnswer: 0,
    explanation:
      "The box model describes how an element's space is calculated on the page.",
    wrongAnswerExplanations: {
      1: "Grid and flexbox are layout systems, not box model components.",
      2: "Those are web technologies, not box model parts.",
      3: "These are CSS properties, not box model layers.",
    },
  },

  {
    id: "Q196",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Junior",
    question: "What is CSS specificity?",
    answers: [
      "A weighting system used to determine which styles are applied",
      "A browser's rendering speed",
      "A method of compressing CSS files",
      "A replacement for media queries",
    ],
    correctAnswer: 0,
    explanation:
      "Specificity determines which CSS rule wins when multiple rules target the same element.",
    wrongAnswerExplanations: {
      1: "Specificity influences styling decisions, not rendering speed.",
      2: "CSS minification is unrelated.",
      3: "Media queries and specificity serve different purposes.",
    },
  },

  {
    id: "Q197",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Junior",
    question:
      "What is a common Flexbox approach for centering a div horizontally and vertically?",
    answers: [
      "display:flex; justify-content:center; align-items:center;",
      "display:block; margin-left:auto;",
      "position:fixed; right:0;",
      "overflow:hidden;",
    ],
    correctAnswer: 0,
    explanation: "Flexbox provides simple horizontal and vertical centering.",
    wrongAnswerExplanations: {
      1: "This does not center vertically.",
      2: "Positioning alone does not center content.",
      3: "Overflow controls clipping rather than alignment.",
    },
  },

  {
    id: "Q198",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Junior",
    question:
      "What is the primary difference between a div and a section element?",
    answers: [
      "section has semantic meaning while div is primarily a generic container",
      "div supports CSS while section does not",
      "section is only allowed once per page",
      "div elements cannot contain headings",
    ],
    correctAnswer: 0,
    explanation:
      "section provides semantic meaning about related content while div serves as a generic grouping element.",
    wrongAnswerExplanations: {
      1: "Both support CSS styling.",
      2: "Multiple section elements can appear on a page.",
      3: "div elements can contain headings.",
    },
  },

  {
    id: "Q199",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Junior",
    question:
      "What is the difference between display:block and display:inline?",
    answers: [
      "Block elements start on a new line while inline elements continue within the current line",
      "Inline elements are always larger than block elements",
      "Block elements cannot contain other elements",
      "Inline elements automatically use Flexbox",
    ],
    correctAnswer: 0,
    explanation:
      "Block elements occupy the full available width while inline elements flow within text content.",
    wrongAnswerExplanations: {
      1: "Element size depends on styling and content.",
      2: "Block elements frequently contain other elements.",
      3: "Display types and Flexbox are different concepts.",
    },
  },

  {
    id: "Q200",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Mid-Level",
    question:
      "Which position value keeps an element fixed on screen even while scrolling?",
    answers: ["fixed", "relative", "static", "absolute"],
    correctAnswer: 0,
    explanation:
      "Fixed elements remain attached to the viewport and do not move during scrolling.",
    wrongAnswerExplanations: {
      1: "Relative positioning remains in normal document flow.",
      2: "Static is the default positioning mode.",
      3: "Absolute positioning depends on a positioned ancestor.",
    },
  },

  {
    id: "Q201",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Mid-Level",
    question:
      "What is the difference between visibility:hidden and display:none?",
    answers: [
      "visibility:hidden keeps the element in layout while display:none removes it from layout flow",
      "Both behave exactly the same",
      "display:none only works on images",
      "visibility:hidden removes the element from the DOM",
    ],
    correctAnswer: 0,
    explanation:
      "visibility:hidden keeps layout space reserved while display:none removes the element from the page layout.",
    wrongAnswerExplanations: {
      1: "Their layout behavior is significantly different.",
      2: "display:none works on all HTML elements.",
      3: "The element still exists in the DOM.",
    },
  },

  {
    id: "Q202",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Mid-Level",
    question: "How is a CSS triangle commonly created?",
    answers: [
      "Using zero width/height and manipulating element borders",
      "Using only a border-radius property",
      "Using display:flex and justify-content:center",
      "Using z-index without borders",
    ],
    correctAnswer: 0,
    explanation:
      "CSS triangles are generally created by using transparent borders and a visible border side.",
    wrongAnswerExplanations: {
      1: "border-radius creates curves rather than triangles.",
      2: "Flexbox controls layout rather than shape creation.",
      3: "z-index controls stacking order.",
    },
  },

  {
    id: "Q203",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Mid-Level",
    question: "What are CSS pseudo-elements commonly used for?",
    answers: [
      "Adding styled content before or after elements without modifying HTML",
      "Creating JavaScript event listeners",
      "Replacing semantic HTML elements",
      "Executing backend business logic",
    ],
    correctAnswer: 0,
    explanation:
      "Pseudo-elements such as ::before and ::after provide decorative or supplemental content.",
    wrongAnswerExplanations: {
      1: "Pseudo-elements are not JavaScript features.",
      2: "They do not replace semantic structure.",
      3: "Backend logic cannot be executed through CSS.",
    },
  },

  {
    id: "Q204",
    category: "Frontend Fundamentals",
    day: 10,
    careerLevel: "Mid-Level",
    question: "What are HTML data attributes primarily used for?",
    answers: [
      "Storing custom metadata that can be accessed by JavaScript or CSS",
      "Replacing localStorage",
      "Executing database queries",
      "Improving CSS specificity automatically",
    ],
    correctAnswer: 0,
    explanation:
      "Data attributes allow developers to store custom information directly on HTML elements.",
    wrongAnswerExplanations: {
      1: "localStorage serves a different purpose.",
      2: "Data attributes do not interact directly with databases.",
      3: "Specificity calculation is unaffected by data attributes.",
    },
  },
];

export function slugifyCategory(category) {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getCategoryBySlug(slug) {
  return categories.find((category) => slugifyCategory(category.name) === slug);
}
