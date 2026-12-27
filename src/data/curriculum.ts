import { SecurityModule } from '@/types/security';

export const SECURITY_MODULES: SecurityModule[] = [
  {
    id: 1,
    slug: 'security-mindset-and-recon',
    title: 'Security Testing Mindset & Recon for QA',
    subtitle: 'Shift from "does it work?" to "how can any input or request be abused?"',
    level: 'Beginner',
    estimatedTime: '10 min',
    category: 'Foundations',
    owaspRef: 'OWASP Testing Guide v4',
    whatItIs:
      'Functional QA verifies that valid inputs produce expected outputs. Security QA tests what happens when users send unexpected, malformed, unauthorized, or replayed requests—not just through the UI, but directly to the API.',
    whyQaCares:
      'Attackers do not use your React/Angular buttons. They open Browser DevTools, Postman, or Burp Suite and send raw HTTP requests. If validation only lives in frontend JavaScript, it is trivially bypassed.',
    howToTest: [
      {
        step: '1. Map the Attack Surface',
        detail:
          'List every entry point in the feature you are testing: URL query params, form inputs, file uploads, hidden fields, cookies, localStorage, and REST/GraphQL endpoints.',
        example: 'GET /api/users?role=member&orgId=42 -> both role and orgId are user-controlled inputs.',
      },
      {
        step: '2. Inspect Traffic in Browser DevTools',
        detail:
          'Open Network tab -> Fetch/XHR -> right-click any API call -> "Copy as cURL" or "Edit and Resend" to test what happens when you modify parameters outside the UI.',
      },
      {
        step: '3. Check Client vs. Server Validation',
        detail:
          'Disable a "disabled" button in DevTools Elements tab, or bypass HTML maxlength/required attributes, and submit the request to verify the backend rejects it.',
      },
      {
        step: '4. Inspect Client Storage',
        detail:
          'Check Application -> Local Storage, Session Storage, and Cookies for sensitive tokens, PII, or role flags like isAdmin=false.',
      },
    ],
    qaTestCases: [
      {
        id: 'SEC-01',
        title: 'Bypass frontend-only field validation',
        input: 'Send POST /api/profile with email="not-an-email" directly via cURL/Postman.',
        expectedSecure: 'Server returns 400 Bad Request with validation error.',
        redFlag: 'Server returns 200 OK and saves invalid data.',
      },
      {
        id: 'SEC-02',
        title: 'Sensitive data in browser storage',
        input: 'Inspect DevTools -> Application -> LocalStorage / Cookies after login.',
        expectedSecure: 'Session token is in HttpOnly cookie; no passwords or secrets in localStorage.',
        redFlag: 'API keys, passwords, or raw user SSNs stored in localStorage.',
      },
    ],
    payloads: [
      {
        label: 'Fuzzing String (Boundary + Special Chars)',
        value: `test'"<>\\/$%00`,
        note: 'Great quick smoke-test string for any text field to spot unescaped errors.',
      },
      {
        label: 'Long String Overflow Check',
        value: 'A'.repeat(100) + '...',
        note: 'Test 5,000+ characters on inputs without backend length limits.',
      },
    ],
    devFix: {
      summary: 'Always enforce validation, authorization, and business rules on the server—never rely on UI-only checks.',
      language: 'typescript',
      vulnerableCode: `// Frontend disables button, backend trusts input blindly
app.post('/api/update-plan', async (req, res) => {
  await db.users.update(req.user.id, { plan: req.body.plan });
  res.json({ ok: true });
});`,
      secureCode: `// Server validates allowed values & verifies payment/permission
const ALLOWED_PLANS = ['free', 'pro'] as const;
app.post('/api/update-plan', requireAuth, async (req, res) => {
  if (!ALLOWED_PLANS.includes(req.body.plan)) {
    return res.status(400).json({ error: 'Invalid plan' });
  }
  // Verify billing entitlement before upgrading...
  res.json({ ok: true });
});`,
    },
    quiz: {
      question: 'Why is frontend form validation (e.g. HTML5 required or JS regex) not enough for security?',
      options: [
        'Because browsers render CSS differently',
        'Because anyone can bypass the UI and send raw HTTP requests directly to the API',
        'Because JavaScript cannot validate email addresses',
        'Because HTTPS encrypts form fields',
      ],
      correctIndex: 1,
      explanation:
        'Attackers and QA testers can use DevTools, cURL, or Postman to send requests straight to your backend, completely skipping frontend JavaScript.',
    },
  },
  {
    id: 2,
    slug: 'authentication-and-sessions',
    title: 'Authentication, Sessions & JWT Testing',
    subtitle: 'Test login flows, password resets, cookie flags, and JWT token integrity.',
    level: 'Beginner',
    estimatedTime: '14 min',
    category: 'Auth & Access',
    owaspRef: 'OWASP A07:2021',
    playgroundLab: 'jwt',
    whatItIs:
      'Authentication proves who the user is; session management keeps them logged in safely. Weaknesses here let attackers hijack accounts, guess passwords without rate limits, or forge tokens.',
    whyQaCares:
      'QA engineers test login, signup, forgot-password, and logout in almost every sprint. Adding 5 minutes of security checks catches critical account-takeover bugs before production.',
    howToTest: [
      {
        step: '1. Test Account Enumeration',
        detail:
          'Try logging in or using "Forgot Password" with an existing email vs. a non-existent email. Compare the exact error message and HTTP response time.',
        example: 'Bad: "Password incorrect" vs "User not found". Good: "Invalid email or password."',
      },
      {
        step: '2. Test Brute-Force / Rate Limiting',
        detail:
          'Send 15–20 failed login or OTP attempts rapidly. Verify whether the app blocks, throttles (429 Too Many Requests), or triggers CAPTCHA/lockout.',
      },
      {
        step: '3. Inspect Session Cookie Flags',
        detail:
          'In DevTools -> Application -> Cookies, check the session cookie has HttpOnly (blocks JS access), Secure (HTTPS only), and SameSite=Lax/Strict.',
      },
      {
        step: '4. Test Logout & Token Invalidation',
        detail:
          'Copy the Authorization Bearer token or session cookie, click Logout, then replay the old token in Postman/cURL to see if it still works.',
      },
      {
        step: '5. Decode & Tamper with JWTs',
        detail:
          'If the app uses JWTs (eyJ...), decode the payload. Try changing role:"user" to role:"admin" without re-signing, or setting alg:"none".',
      },
    ],
    qaTestCases: [
      {
        id: 'AUTH-01',
        title: 'Replay session token after logout',
        input: 'Log out, then send GET /api/me with the previous session cookie or JWT.',
        expectedSecure: '401 Unauthorized (token revoked or blacklisted).',
        redFlag: '200 OK returns user profile after logout.',
      },
      {
        id: 'AUTH-02',
        title: 'OTP / Login brute force protection',
        input: 'Submit 20 wrong 6-digit OTPs in 10 seconds.',
        expectedSecure: '429 Too Many Requests or OTP invalidated after 3-5 tries.',
        redFlag: 'All 20 attempts return 400 Invalid OTP with no lockout.',
      },
    ],
    payloads: [
      {
        label: 'JWT alg:none Header',
        value: '{"alg":"none","typ":"JWT"}',
        note: 'Base64url encode this as header and strip signature to test if backend accepts unsigned JWTs.',
      },
      {
        label: 'Rate-Limit Bypass Header Test',
        value: 'X-Forwarded-For: 127.0.0.1',
        note: 'Check if login rate-limiter blindly trusts spoofable IP headers.',
      },
    ],
    devFix: {
      summary: 'Enforce strict JWT algorithm verification, short expiry, rate limiting, and generic auth error messages.',
      language: 'typescript',
      vulnerableCode: `// Accepts any algorithm & never checks expiry/revocation
const payload = jwt.decode(token);`,
      secureCode: `// Explicitly pin allowed algorithm & verify signature
const payload = jwt.verify(token, process.env.JWT_SECRET!, {
  algorithms: ['HS256'],
});`,
    },
    quiz: {
      question: 'Which cookie flag prevents client-side JavaScript (and XSS) from reading the session cookie via document.cookie?',
      options: ['SameSite=None', 'HttpOnly', 'Max-Age', 'Domain'],
      correctIndex: 1,
      explanation:
        'HttpOnly tells the browser not to expose the cookie to document.cookie, protecting session IDs even if an XSS bug exists.',
    },
  },
  {
    id: 3,
    slug: 'broken-access-control-idor',
    title: 'Broken Access Control & IDOR',
    subtitle: 'Catch unauthorized data access by tampering with IDs, roles, and API endpoints.',
    level: 'Beginner',
    estimatedTime: '15 min',
    category: 'Auth & Access',
    owaspRef: 'OWASP A01:2021 (#1 Risk)',
    playgroundLab: 'idor',
    whatItIs:
      'Broken Access Control happens when a user can access data or perform actions they should not be allowed to. The most common form is IDOR (Insecure Direct Object Reference): changing an ID in the URL or JSON body to view someone else’s record.',
    whyQaCares:
      'Access control is #1 on the OWASP Top 10 because automated scanners cannot easily understand your app’s roles (Admin vs. Manager vs. Customer). Human QA testers are the best line of defense.',
    howToTest: [
      {
        step: '1. Create Two Test Accounts (User A & User B)',
        detail:
          'Always test multi-user apps with at least two accounts in the same role (Horizontal) and one lower-privileged vs. Admin account (Vertical).',
      },
      {
        step: '2. Capture User A’s Resource ID',
        detail:
          'Log in as User A, open an invoice or profile (e.g. GET /api/invoices/1042), and note the ID.',
      },
      {
        step: '3. Replay as User B',
        detail:
          'Log in as User B (different cookie/JWT), but request User A’s ID (/api/invoices/1042) in GET, PUT, PATCH, and DELETE.',
        example: 'If User B receives User A’s invoice JSON, you found a Critical IDOR!',
      },
      {
        step: '4. Test Vertical Privilege Escalation',
        detail:
          'As a regular user, call admin-only endpoints (e.g. GET /api/admin/users or POST /api/users/invite) directly.',
      },
    ],
    qaTestCases: [
      {
        id: 'ACL-01',
        title: 'Horizontal IDOR on GET/PUT/DELETE',
        input: 'User B requests GET /api/orders/1042 (owned by User A).',
        expectedSecure: '403 Forbidden or 404 Not Found.',
        redFlag: '200 OK with User A’s order details.',
      },
      {
        id: 'ACL-02',
        title: 'Hidden Admin Endpoint Access',
        input: 'Standard user sends POST /api/admin/export-all.',
        expectedSecure: '403 Forbidden.',
        redFlag: '200 OK or export job starts.',
      },
    ],
    payloads: [
      {
        label: 'Numeric ID Enumeration',
        value: '/api/v1/invoices/1041',
        note: 'Increment/decrement sequential IDs by 1 to test ownership checks.',
      },
      {
        label: 'Parameter Pollution',
        value: '?userId=1042&userId=1001',
        note: 'Some frameworks use the first param for auth check and the last for DB query.',
      },
    ],
    devFix: {
      summary: 'Always scope database queries to the authenticated user (req.user.id) or verify ownership/role on every endpoint.',
      language: 'typescript',
      vulnerableCode: `// Fetches invoice by ID without checking who owns it
app.get('/api/invoices/:id', requireAuth, async (req, res) => {
  const invoice = await db.invoices.findById(req.params.id);
  res.json(invoice);
});`,
      secureCode: `// Enforces ownership in the query itself
app.get('/api/invoices/:id', requireAuth, async (req, res) => {
  const invoice = await db.invoices.findOne({
    id: req.params.id,
    ownerId: req.user.id,
  });
  if (!invoice) return res.status(404).json({ error: 'Not found' });
  res.json(invoice);
});`,
    },
    quiz: {
      question: 'User A is logged in and changes /api/profile/105 to /api/profile/106, seeing User B’s private phone number. What vulnerability is this?',
      options: ['Cross-Site Scripting (XSS)', 'IDOR (Broken Access Control)', 'CSRF', 'Clickjacking'],
      correctIndex: 1,
      explanation:
        'Insecure Direct Object Reference (IDOR) occurs when an application exposes a reference to an internal object (like an ID) without verifying the caller is authorized to access it.',
    },
  },
  {
    id: 4,
    slug: 'injection-flaws-sqli-nosqli',
    title: 'Injection Flaws (SQLi, NoSQLi & Command)',
    subtitle: 'Understand how untrusted input hijacks database queries and OS commands.',
    level: 'Intermediate',
    estimatedTime: '15 min',
    category: 'Injection & XSS',
    owaspRef: 'OWASP A03:2021',
    playgroundLab: 'sqli',
    whatItIs:
      'Injection happens when user input is concatenated directly into a database query (SQL/NoSQL) or system command instead of being treated as pure data. The attacker’s input changes the structure of the command.',
    whyQaCares:
      'A single SQL Injection in a login form or search bar can let anyone log in as Admin without a password or dump the entire customer database.',
    howToTest: [
      {
        step: '1. Probe with Quotes & Syntax Characters',
        detail:
          'Enter a single quote (\'), double quote ("), or semicolon (;) into search bars, login fields, sort-by dropdowns, and URL filters.',
        example: `Search for: laptop' -> if you see "500 Internal Server Error" or "SQL syntax error", it's a huge red flag.`,
      },
      {
        step: '2. Test Boolean Auth Bypass',
        detail:
          'In login or filter fields, test classic boolean conditions to see if the app returns all records or logs you in.',
      },
      {
        step: '3. Test NoSQL Injection in JSON APIs',
        detail:
          'If the backend uses MongoDB/NoSQL, replace string values in JSON bodies with operator objects like {"$ne": null}.',
        example: `{"email": {"$ne": null}, "password": {"$ne": null}}`,
      },
      {
        step: '4. Check Sort / OrderBy Parameters',
        detail:
          'Developers often parameterize WHERE clauses but forget ORDER BY ?sort=name. Try ?sort=name,1 or invalid column names.',
      },
    ],
    qaTestCases: [
      {
        id: 'INJ-01',
        title: 'SQLi quote error probe in search/filter',
        input: `GET /api/products?q=phone'`,
        expectedSecure: '200 OK with empty results (quote treated as literal text).',
        redFlag: '500 error or database syntax error leaked in response.',
      },
      {
        id: 'INJ-02',
        title: 'NoSQL operator injection on login',
        input: `POST /api/login with {"email":{"$gt":""},"password":{"$gt":""}}`,
        expectedSecure: '400 Bad Request (type validation rejects object).',
        redFlag: '200 OK logs in as the first user in the database.',
      },
    ],
    payloads: [
      {
        label: 'Classic SQLi Auth Bypass',
        value: `' OR '1'='1`,
        note: 'Turns WHERE email = \'\' into an always-true condition if unparameterized.',
      },
      {
        label: 'Comment-Out Password Check',
        value: `admin'--`,
        note: 'Comments out the rest of the SQL query after the username.',
      },
      {
        label: 'NoSQL Not-Equal Payload',
        value: `{"$ne": null}`,
        note: 'Matches any non-null value in MongoDB if JSON types are not validated.',
      },
    ],
    devFix: {
      summary: 'Always use parameterized queries (prepared statements) or ORM bindings, and validate input types.',
      language: 'typescript',
      vulnerableCode: `// String interpolation lets input alter SQL syntax
const sql = \`SELECT * FROM users WHERE email = '\${email}' AND password = '\${pass}'\`;
db.query(sql);`,
      secureCode: `// Parameterized query treats input strictly as data
const sql = 'SELECT * FROM users WHERE email = $1 AND password = $2';
db.query(sql, [email, pass]);`,
    },
    quiz: {
      question: 'What is the #1 defense against SQL Injection?',
      options: [
        'Hiding the search bar on mobile',
        'Using parameterized queries / prepared statements',
        'Base64 encoding the SQL query',
        'Using HTTPS',
      ],
      correctIndex: 1,
      explanation:
        'Parameterized queries separate SQL code from user data at the database driver level, so user input can never alter query logic.',
    },
  },
  {
    id: 5,
    slug: 'cross-site-scripting-xss',
    title: 'Cross-Site Scripting (XSS)',
    subtitle: 'Find Reflected, Stored, and DOM XSS across inputs, URLs, and rich text.',
    level: 'Intermediate',
    estimatedTime: '14 min',
    category: 'Injection & XSS',
    owaspRef: 'OWASP A03:2021',
    playgroundLab: 'xss',
    whatItIs:
      'XSS occurs when an application includes untrusted user input in a web page without proper escaping/encoding, causing the victim’s browser to execute malicious JavaScript.',
    whyQaCares:
      'With XSS, an attacker can steal session tokens (if not HttpOnly), perform actions as the victim, deface the UI, or redirect users to phishing sites.',
    howToTest: [
      {
        step: '1. Test Reflected XSS (Search, Error, URL Params)',
        detail:
          'Find anywhere your input is echoed back on the page (e.g. "You searched for: <input>"). Enter harmless HTML tags like <b>test</b> first to see if it renders bold.',
      },
      {
        step: '2. Test Stored XSS (Profiles, Comments, Names)',
        detail:
          'Save a payload in a persistent field (username, bio, ticket title, comment). Reload the page or view it from another user’s account.',
      },
      {
        step: '3. Test Attribute & URL Contexts',
        detail:
          'If input goes into an <a href="..."> or <img src="...">, test javascript:alert(1) or break out of quotes with "><svg onload=alert(1)>.',
      },
      {
        step: '4. Check Rich Text / Markdown / SVG Uploads',
        detail:
          'Rich text editors and uploaded .svg files often allow <script> or onload handlers if not sanitized with DOMPurify.',
      },
    ],
    qaTestCases: [
      {
        id: 'XSS-01',
        title: 'Reflected HTML/Script in search results',
        input: `<img src=x onerror=alert(1)>`,
        expectedSecure: 'Rendered as literal plain text: <img src=x onerror=alert(1)>.',
        redFlag: 'Broken image renders and JavaScript alert/event fires.',
      },
      {
        id: 'XSS-02',
        title: 'JavaScript URI in profile website link',
        input: `javascript:alert(document.domain)`,
        expectedSecure: 'Rejected by validation (only http:// and https:// allowed).',
        redFlag: 'Clicking the user’s website link executes JavaScript.',
      },
    ],
    payloads: [
      {
        label: 'Classic Script Tag',
        value: `<script>alert('XSS')</script>`,
        note: 'Tests raw HTML injection (note: innerHTML ignores <script>, use img/svg too).',
      },
      {
        label: 'Event Handler Payload (Works in innerHTML)',
        value: `<img src=x onerror=alert(1)>`,
        note: 'Fires immediately when inserted via innerHTML or unescaped templates.',
      },
      {
        label: 'Attribute Breakout',
        value: `"><svg onload=alert(1)>`,
        note: 'Breaks out of value="..." attributes.',
      },
    ],
    devFix: {
      summary: 'Use framework auto-escaping (React JSX), sanitize rich HTML with DOMPurify, and enforce a Content-Security-Policy (CSP).',
      language: 'tsx',
      vulnerableCode: `// Bypasses React escaping with raw HTML injection
<div dangerouslySetInnerHTML={{ __html: userBio }} />`,
      secureCode: `// Let React escape automatically, or sanitize with DOMPurify
<div>{userBio}</div>
// Or if HTML is required:
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(userBio) }} />`,
    },
    quiz: {
      question: 'Which XSS type happens when a malicious payload is saved in the database (e.g. a comment) and executes for every user who views it?',
      options: ['Reflected XSS', 'Stored XSS', 'Self XSS', 'CORS'],
      correctIndex: 1,
      explanation:
        'Stored (Persistent) XSS is saved on the server and served to other users later—making it especially dangerous.',
    },
  },
  {
    id: 6,
    slug: 'csrf-cors-and-clickjacking',
    title: 'CSRF, CORS & Clickjacking',
    subtitle: 'Test cross-origin trust boundaries, cookie behavior, and iframe protections.',
    level: 'Intermediate',
    estimatedTime: '12 min',
    category: 'Auth & Access',
    owaspRef: 'OWASP A01 / A05',
    playgroundLab: 'headers',
    whatItIs:
      'These three bugs abuse how browsers handle cross-site requests and framing: CSRF tricks a logged-in user’s browser into sending an unwanted action; CORS misconfigurations let evil sites read your API responses; Clickjacking hides your UI inside a transparent iframe.',
    whyQaCares:
      'They are easy to miss during normal testing because everything works fine on localhost/staging—until an attacker hosts a malicious page on another domain.',
    howToTest: [
      {
        step: '1. Check CSRF Protection on State-Changing Actions',
        detail:
          'Look at POST/PUT/DELETE requests (like Change Email or Transfer Funds). Is there an unpredictable X-CSRF-Token header/field, or SameSite=Strict/Lax on the session cookie?',
      },
      {
        step: '2. Test CORS Origin Reflection',
        detail:
          'Send a request with header Origin: https://evil.com. Inspect the response headers.',
        example: 'Red flag: Access-Control-Allow-Origin: https://evil.com AND Access-Control-Allow-Credentials: true.',
      },
      {
        step: '3. Test Clickjacking',
        detail:
          'Check response headers for X-Frame-Options: DENY / SAMEORIGIN or Content-Security-Policy: frame-ancestors \'none\'.',
      },
    ],
    qaTestCases: [
      {
        id: 'CORS-01',
        title: 'Arbitrary Origin reflection with credentials',
        input: 'curl -H "Origin: https://attacker.example" -I https://api.app.com/me',
        expectedSecure: 'No Access-Control-Allow-Origin header for untrusted origins.',
        redFlag: 'Reflects attacker.example with Allow-Credentials: true.',
      },
      {
        id: 'CLK-01',
        title: 'Sensitive page framed in iframe',
        input: 'Embed app URL inside <iframe src="https://app.com/settings">.',
        expectedSecure: 'Browser blocks framing via X-Frame-Options or CSP frame-ancestors.',
        redFlag: 'Page loads inside the external iframe.',
      },
    ],
    payloads: [
      {
        label: 'CORS Probe Header',
        value: 'Origin: https://evil-attacker.com',
        note: 'Add this header in Postman/cURL to see if the server trusts arbitrary origins.',
      },
      {
        label: 'Expected Anti-Clickjacking Header',
        value: `Content-Security-Policy: frame-ancestors 'self'`,
        note: 'Modern replacement for X-Frame-Options: SAMEORIGIN.',
      },
    ],
    devFix: {
      summary: 'Whitelist exact CORS origins, use SameSite cookies + anti-CSRF tokens, and set frame-ancestors.',
      language: 'typescript',
      vulnerableCode: `// Dangerous: trusts any origin with credentials
res.setHeader('Access-Control-Allow-Origin', req.headers.origin);
res.setHeader('Access-Control-Allow-Credentials', 'true');`,
      secureCode: `// Strict allowlist check
const ALLOWED = ['https://app.example.com'];
if (ALLOWED.includes(req.headers.origin ?? '')) {
  res.setHeader('Access-Control-Allow-Origin', req.headers.origin!);
  res.setHeader('Access-Control-Allow-Credentials', 'true');
}`,
    },
    quiz: {
      question: 'Which CORS header combination allows an untrusted website to read authenticated API responses from a victim’s browser?',
      options: [
        'X-Frame-Options: DENY',
        'Reflecting any Origin in Access-Control-Allow-Origin + Access-Control-Allow-Credentials: true',
        'Content-Type: application/json',
        'Strict-Transport-Security',
      ],
      correctIndex: 1,
      explanation:
        'If a server reflects arbitrary Origin headers while allowing credentials, any malicious site can make authenticated fetch() calls and read the response.',
    },
  },
  {
    id: 7,
    slug: 'api-security-and-business-logic',
    title: 'API Security & Business Logic Abuse',
    subtitle: 'Test Mass Assignment, Excessive Data Exposure, price tampering, and race conditions.',
    level: 'Intermediate',
    estimatedTime: '16 min',
    category: 'API & Logic',
    owaspRef: 'OWASP API Top 10',
    playgroundLab: 'logic',
    whatItIs:
      'Business logic flaws and API bugs happen when an app follows valid technical syntax, but violates real-world rules—like buying items for -$50, adding "isAdmin": true to a profile update, or applying a one-time coupon 5 times simultaneously.',
    whyQaCares:
      'Automated security scanners NEVER find business logic bugs because they don’t know what a "valid discount" or "checkout flow" means. QA engineers understand the business domain best!',
    howToTest: [
      {
        step: '1. Test Mass Assignment',
        detail:
          'On signup or profile update (PATCH /api/user), add extra fields like "role": "admin", "isVerified": true, or "credits": 9999 to the JSON body.',
      },
      {
        step: '2. Check Excessive Data Exposure',
        detail:
          'Inspect full JSON responses in Network tab. Does GET /api/users/123 return passwordHash, internal notes, or other users’ emails even though the UI hides them?',
      },
      {
        step: '3. Tamper with Prices, Quantities & Discounts',
        detail:
          'In checkout/cart APIs, try quantity: -5, quantity: 0.001, or price: 0.01. Check if the server recalculates totals from the database or trusts client values.',
      },
      {
        step: '4. Test Workflow Step Skipping & Race Conditions',
        detail:
          'Skip Step 2 (Payment) and call Step 3 (Confirm Order) directly. Also try sending 5 parallel requests for a single-use coupon or gift card.',
      },
    ],
    qaTestCases: [
      {
        id: 'BIZ-01',
        title: 'Negative quantity in shopping cart',
        input: 'POST /api/cart with {"itemId": "sku-1", "qty": -2}',
        expectedSecure: '400 Bad Request: quantity must be a positive integer.',
        redFlag: 'Cart total becomes negative or reduces overall order price.',
      },
      {
        id: 'API-01',
        title: 'Mass Assignment on profile update',
        input: 'PATCH /api/me with {"name": "Alex", "role": "admin"}',
        expectedSecure: 'Server ignores/rejects role field; user remains standard role.',
        redFlag: 'Response returns "role": "admin".',
      },
    ],
    payloads: [
      {
        label: 'Mass Assignment JSON Snippet',
        value: `{"name": "QA Tester", "role": "admin", "isAdmin": true, "balance": 10000}`,
        note: 'Append privileged fields to normal PATCH/POST payloads.',
      },
      {
        label: 'Negative / Float Quantity',
        value: `{"itemId": "pro-plan", "quantity": -1}`,
        note: 'Tests server-side numeric bounds.',
      },
    ],
    devFix: {
      summary: 'Explicitly pick allowed fields (DTO/schema allowlist), recalculate prices server-side, and use DB transactions for balances/coupons.',
      language: 'typescript',
      vulnerableCode: `// Trusts client price and spreads entire req.body into DB
await db.users.update(req.user.id, req.body);
const total = req.body.price * req.body.qty;`,
      secureCode: `// Allowlist fields & compute price from authoritative DB record
const { name, avatar } = req.body;
await db.users.update(req.user.id, { name, avatar });
const product = await db.products.findById(req.body.itemId);
if (req.body.qty < 1 || !Number.isInteger(req.body.qty)) throw new Error('Invalid qty');
const total = product.price * req.body.qty;`,
    },
    quiz: {
      question: 'A user sends PATCH /api/profile with {"bio": "hi", "isAdmin": true} and becomes an admin. What is this called?',
      options: ['SQL Injection', 'Mass Assignment', 'Clickjacking', 'Path Traversal'],
      correctIndex: 1,
      explanation:
        'Mass Assignment happens when an API binds raw request JSON directly to database models without filtering which fields a user is allowed to modify.',
    },
  },
  {
    id: 8,
    slug: 'file-upload-path-traversal-ssrf',
    title: 'File Uploads, Path Traversal & SSRF',
    subtitle: 'Test file upload restrictions, directory traversal, and URL-fetching features.',
    level: 'Advanced',
    estimatedTime: '14 min',
    category: 'API & Logic',
    owaspRef: 'OWASP A01 / A10',
    whatItIs:
      'File upload bugs let attackers upload executable scripts or XSS-laden SVGs; Path Traversal lets them read arbitrary server files (../../etc/passwd); SSRF tricks the server into making requests to internal cloud metadata or localhost services.',
    whyQaCares:
      'Any feature with "Upload Avatar", "Export PDF", "Import from URL", or "Webhook" is a prime target for these high-severity vulnerabilities.',
    howToTest: [
      {
        step: '1. Test File Upload Extension & Content-Type',
        detail:
          'Try uploading .html, .svg (with <script>), .php, or double extensions like avatar.php.jpg. Also intercept the upload and change Content-Type: image/png while keeping malicious content.',
      },
      {
        step: '2. Test Filename Path Traversal',
        detail:
          'In file download or upload endpoints (?file=report.pdf), test ../../etc/passwd or ..\\..\\Windows\\win.ini.',
      },
      {
        step: '3. Test SSRF on URL Inputs',
        detail:
          'Anywhere the app accepts a URL (webhooks, avatar URL, link preview), test http://127.0.0.1:80, http://localhost:3000, or http://169.254.169.254/latest/meta-data/.',
      },
    ],
    qaTestCases: [
      {
        id: 'FILE-01',
        title: 'SVG file with embedded script uploaded as image',
        input: 'Upload evil.svg containing <svg onload="alert(1)">.',
        expectedSecure: 'Rejected or served from isolated domain with Content-Disposition: attachment.',
        redFlag: 'Opening the uploaded SVG URL executes alert(1) on your app’s domain.',
      },
      {
        id: 'SSRF-01',
        title: 'Internal IP probe in webhook/URL fetcher',
        input: 'Submit http://127.0.0.1:8080/admin in "Import from URL".',
        expectedSecure: 'Blocked: private/loopback IP ranges are not allowed.',
        redFlag: 'App fetches internal service or reveals port open/closed via error timing.',
      },
    ],
    payloads: [
      {
        label: 'Path Traversal Probe',
        value: `../../../../etc/passwd`,
        note: 'Test in ?file=, ?template=, or ?download= query parameters.',
      },
      {
        label: 'SSRF Cloud Metadata Probe',
        value: `http://169.254.169.254/latest/meta-data/`,
        note: 'Standard AWS/GCP/Azure metadata endpoint that must be blocked from user URLs.',
      },
    ],
    devFix: {
      summary: 'Validate file magic bytes, rename uploaded files to random UUIDs, and block private/loopback IPs before server-side fetch.',
      language: 'typescript',
      vulnerableCode: `// Uses original filename directly and fetches any URL
const filePath = path.join('/uploads', req.query.file);
const data = await fetch(req.body.webhookUrl);`,
      secureCode: `// Sanitize basename, verify root, and block internal IP ranges
const safeName = path.basename(String(req.query.file));
const resolved = path.resolve('/uploads', safeName);
if (!resolved.startsWith('/uploads/')) throw new Error('Invalid path');`,
    },
    quiz: {
      question: 'Why can allowing users to upload .svg files be dangerous even if .js and .php are blocked?',
      options: [
        'SVG files are too large',
        'SVG is an XML format that can contain executable <script> and onload handlers',
        'SVG files corrupt PNG databases',
        'Browsers cannot render SVG files',
      ],
      correctIndex: 1,
      explanation:
        'If an SVG containing JavaScript is served inline on your app’s origin, opening it triggers Stored XSS.',
    },
  },
  {
    id: 9,
    slug: 'security-headers-and-misconfigurations',
    title: 'Security Headers & Misconfigurations',
    subtitle: 'Audit HTTP response headers, verbose errors, and exposed config files.',
    level: 'Beginner',
    estimatedTime: '10 min',
    category: 'Config & Ops',
    owaspRef: 'OWASP A05:2021',
    playgroundLab: 'headers',
    whatItIs:
      'Security misconfigurations include missing HTTP defense headers, stack traces leaked in production errors, default admin credentials, and publicly accessible .env or .git folders.',
    whyQaCares:
      'Checking headers and error responses takes less than 2 minutes in Browser DevTools and catches issues that harden the entire application.',
    howToTest: [
      {
        step: '1. Audit Response Headers in DevTools',
        detail:
          'Open any page request in Network tab -> Headers -> Response Headers. Check for Strict-Transport-Security, Content-Security-Policy, X-Content-Type-Options: nosniff, and X-Frame-Options.',
      },
      {
        step: '2. Trigger an Error to Check Information Leakage',
        detail:
          'Send malformed JSON or an invalid ID (/api/users/abc). Verify production does NOT return stack traces, SQL queries, or framework versions.',
      },
      {
        step: '3. Probe Common Exposed Paths',
        detail:
          'Check if /.env, /.git/config, /swagger-ui, or /actuator/env are accidentally exposed in production.',
      },
    ],
    qaTestCases: [
      {
        id: 'CFG-01',
        title: 'Stack trace exposure on 500 error',
        input: 'Send malformed JSON {bad_json to POST /api/orders.',
        expectedSecure: 'Generic 400/500 message like {"error": "Invalid JSON"}.',
        redFlag: 'Response includes file paths (/app/src/...), DB driver versions, or stack trace.',
      },
    ],
    payloads: [
      {
        label: 'Baseline Secure Headers',
        value: `X-Content-Type-Options: nosniff\nX-Frame-Options: DENY\nStrict-Transport-Security: max-age=31536000; includeSubDomains`,
        note: 'Minimum recommended headers for every web app.',
      },
    ],
    devFix: {
      summary: 'Use helmet (or Next.js headers config) and return generic error messages in production.',
      language: 'typescript',
      vulnerableCode: `app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message, stack: err.stack });
});`,
      secureCode: `app.use(helmet());
app.use((err, req, res, next) => {
  console.error(err); // Log internally only
  res.status(500).json({ error: 'Internal server error' });
});`,
    },
    quiz: {
      question: 'What does X-Content-Type-Options: nosniff protect against?',
      options: [
        'SQL Injection',
        'MIME-type sniffing (browsers executing a text/plain upload as JS/HTML)',
        'Brute force attacks',
        'Expired SSL certificates',
      ],
      correctIndex: 1,
      explanation:
        'nosniff forces the browser to strictly respect the declared Content-Type instead of guessing and executing disguised scripts.',
    },
  },
  {
    id: 10,
    slug: 'qa-security-workflow-and-tools',
    title: 'QA Security Workflow & Tooling',
    subtitle: 'Integrate OWASP ZAP, Burp Suite, npm audit, and the Pre-Release Checklist into sprints.',
    level: 'Beginner',
    estimatedTime: '10 min',
    category: 'Config & Ops',
    owaspRef: 'OWASP SAMM / DevSecOps',
    whatItIs:
      'You do not need to be a penetration tester to run effective security QA. Combining manual business-logic & access-control checks with lightweight tools like DevTools, Postman, and OWASP ZAP makes security part of every release.',
    whyQaCares:
      'Finding a vulnerability during QA costs 10x less to fix than after a production breach or customer report.',
    howToTest: [
      {
        step: '1. Sprint Ticket Security Smoke Test (5 mins)',
        detail:
          'For every new API/UI ticket: test Auth required (no token -> 401), Ownership check (User B -> 403), Bad input (quotes/negative numbers -> 400).',
      },
      {
        step: '2. Run Dependency Audits',
        detail:
          'Run npm audit (or pip-audit / snyk) in CI or locally to catch known CVEs in third-party packages.',
      },
      {
        step: '3. Automated Baseline Scan with OWASP ZAP',
        detail:
          'Point OWASP ZAP’s Baseline Scan at your staging URL in CI/CD to automatically flag missing headers, cookie flags, and common reflected XSS.',
      },
      {
        step: '4. Complete the Pre-Release QA Security Checklist',
        detail:
          'Use the interactive Checklist page in this app before sign-off on major releases.',
      },
    ],
    qaTestCases: [
      {
        id: 'OPS-01',
        title: 'Every new endpoint tested unauthenticated',
        input: 'Remove Authorization header / Cookie and call new endpoint.',
        expectedSecure: '401 Unauthorized (unless intentionally public).',
        redFlag: '200 OK returns data without authentication.',
      },
    ],
    payloads: [
      {
        label: 'Quick Dependency Audit Command',
        value: 'npm audit --audit-level=high',
        note: 'Run in project root or CI pipeline to catch high/critical dependency CVEs.',
      },
    ],
    devFix: {
      summary: 'Automate dependency & header checks in CI, and reserve manual QA time for IDOR, auth, and business logic.',
      language: 'yaml',
      vulnerableCode: `# CI only runs unit tests; no security checks`,
      secureCode: `# Add security gate in GitHub Actions
- name: Dependency Audit
  run: npm audit --audit-level=high`,
    },
    quiz: {
      question: 'Which security bugs are best caught by human QA engineers rather than automated scanners?',
      options: [
        'Missing HSTS header',
        'Outdated npm package version',
        'IDOR (accessing another user’s data) and Business Logic flaws (negative prices)',
        'Expired TLS certificate',
      ],
      correctIndex: 2,
      explanation:
        'Automated scanners excel at headers and known CVEs, while human QA engineers excel at understanding roles, ownership (IDOR), and business logic rules.',
    },
  },
  {
    id: 11,
    slug: 'ceh-footprinting-osint-recon',
    title: 'CEH Footprinting, OSINT & Subdomain Recon',
    subtitle: 'Master passive & active reconnaissance, Google Dorking, DNS/WHOIS, and subdomain discovery for CEH & Bug Bounty.',
    level: 'Beginner',
    estimatedTime: '15 min',
    category: 'CEH & Bug Bounty',
    owaspRef: 'CEH Module 02 / Recon',
    whatItIs:
      'Footprinting (CEH Phase 1) is gathering public intelligence about a target before touching it. In Bug Bounty, 70% of unique valid bugs are found on forgotten subdomains, exposed JS files, and staging servers discovered during recon.',
    whyQaCares:
      'As a QA engineer or bounty hunter, recon helps you discover shadow APIs, exposed staging/dev environments, and leaked secrets in client-side JavaScript bundles before attackers do.',
    howToTest: [
      {
        step: '1. Passive Subdomain Enumeration (crt.sh & Subfinder)',
        detail:
          'Query Certificate Transparency logs (crt.sh/?q=%.target.com) or run subfinder -d target.com to list every subdomain without sending a single packet to the target.',
        example: 'Look for dev-api.target.com, staging.target.com, admin-portal.target.com.',
      },
      {
        step: '2. Google Dorking for Exposed Files',
        detail:
          'Use search operators to find accidentally indexed config files, login portals, or error logs.',
        example: 'site:target.com ext:env OR ext:sql OR inurl:admin OR intitle:"index of"',
      },
      {
        step: '3. DNS & WHOIS Footprinting (CEH Core)',
        detail:
          'Inspect MX, TXT (SPF/DMARC), NS, and CNAME records with dig or nslookup. Dangling CNAMEs pointing to unclaimed S3/Heroku/GitHub Pages cause Subdomain Takeovers!',
      },
      {
        step: '4. Inspect Client-Side JS Bundles for Hidden Endpoints',
        detail:
          'Open DevTools Sources / Network -> filter .js files and search for /api/, internal tokens, or feature flags.',
      },
    ],
    qaTestCases: [
      {
        id: 'RECON-01',
        title: 'Dangling CNAME / Subdomain Takeover check',
        input: 'dig CNAME old-blog.target.com -> points to unclaimed SaaS/S3 bucket.',
        expectedSecure: 'DNS record removed when deprovisioning external services.',
        redFlag: '404 "NoSuchBucket" or "There isn\'t a GitHub Pages site here" error.',
      },
      {
        id: 'RECON-02',
        title: 'Exposed staging or debug subdomain',
        input: 'Visit staging.target.com found in crt.sh.',
        expectedSecure: 'Protected by VPN, IP allowlist, or SSO authentication.',
        redFlag: 'Staging app is publicly open with test/default admin credentials.',
      },
    ],
    payloads: [
      {
        label: 'Google Dork: Exposed Config & Backups',
        value: `site:example.com (ext:env OR ext:log OR ext:bak OR ext:sql)`,
        note: 'Passive OSINT query to check if search engines indexed sensitive files.',
      },
      {
        label: 'Subdomain Recon CLI',
        value: `subfinder -d example.com -silent | httpx -status-code -title`,
        note: 'Standard bug bounty one-liner to find live subdomains and their HTTP status.',
      },
    ],
    devFix: {
      summary: 'Restrict staging/dev environments behind VPN/Zero-Trust, clean up unused DNS CNAMEs, and block indexing with auth (not just robots.txt).',
      language: 'text',
      vulnerableCode: `# Relying on robots.txt to hide admin/staging
User-agent: *
Disallow: /admin-secret-panel`,
      secureCode: `# Enforce IP allowlist / SSO + remove dangling DNS CNAME records
# Never rely on robots.txt for security (attackers read robots.txt first!)`,
    },
    quiz: {
      question: 'In CEH & Bug Bounty recon, what is the difference between Passive and Active Footprinting?',
      options: [
        'Passive uses Nmap; Active uses Google',
        'Passive gathers info from public sources (WHOIS, crt.sh, Google) without directly touching target servers; Active interacts with the target directly',
        'Passive is illegal; Active is always legal',
        'There is no difference',
      ],
      correctIndex: 1,
      explanation:
        'Passive footprinting leaves zero logs on the target’s servers (e.g., Certificate Transparency, Shodan, Google Dorks), whereas active footprinting sends traffic directly to the target.',
    },
  },
  {
    id: 12,
    slug: 'ceh-scanning-enumeration-nmap-burp',
    title: 'Scanning, Enumeration & Burp Workflow',
    subtitle: 'CEH Phases 2 & 3: Nmap port/service scanning, directory fuzzing, and Burp Suite Repeater.',
    level: 'Intermediate',
    estimatedTime: '15 min',
    category: 'CEH & Bug Bounty',
    owaspRef: 'CEH Module 03 & 04',
    whatItIs:
      'Scanning discovers live hosts, open ports, and running services (CEH Phase 2). Enumeration extracts usernames, hidden endpoints, and API routes (CEH Phase 3). Burp Suite is the #1 proxy tool used by both QA engineers and bug bounty hunters.',
    whyQaCares:
      'Knowing how to check open ports, fuzz hidden endpoints (/api/v1/debug), and replay requests in Burp Repeater levels up your QA testing far beyond clicking UI buttons.',
    howToTest: [
      {
        step: '1. Port & Service Scanning with Nmap (CEH)',
        detail:
          'Scan authorized staging servers to verify only expected ports (80/443) are exposed—not databases (3306, 5432, 6379, 27017) or SSH (22) to the public internet.',
        example: 'nmap -sV -sC -p- --min-rate 1000 target.com',
      },
      {
        step: '2. Directory & API Endpoint Fuzzing',
        detail:
          'Use ffuf or gobuster with a wordlist to find unlinked endpoints like /swagger, /graphql, /metrics, or /backup.zip.',
        example: 'ffuf -u https://target.com/FUZZ -w common.txt -mc 200,301,403',
      },
      {
        step: '3. Burp Suite Proxy -> Repeater Workflow',
        detail:
          'Route browser traffic through Burp (127.0.0.1:8080), capture a request, press Ctrl+R (Send to Repeater), and rapidly test modified headers, IDs, and payloads.',
      },
    ],
    qaTestCases: [
      {
        id: 'SCAN-01',
        title: 'Database or Redis ports exposed publicly',
        input: 'nmap -p 3306,5432,6379,27017 staging.target.com',
        expectedSecure: 'Ports are filtered/closed from the public internet.',
        redFlag: 'Port 6379 (Redis) or 27017 (MongoDB) is open without auth.',
      },
    ],
    payloads: [
      {
        label: 'Nmap Service & Default Script Scan',
        value: `nmap -sV -sC -oN scan.txt target.com`,
        note: 'Classic CEH exam command: -sV detects service versions, -sC runs safe default scripts.',
      },
      {
        label: 'ffuf API/Directory Fuzzer',
        value: `ffuf -u https://target.com/FUZZ -w wordlist.txt -fc 404`,
        note: 'Filters out 404 responses to reveal hidden routes and admin panels.',
      },
    ],
    devFix: {
      summary: 'Close unnecessary ports at the firewall/Security Group level and disable debug/actuator/metrics endpoints in production.',
      language: 'text',
      vulnerableCode: `# Cloud Security Group allows 0.0.0.0/0 on port 5432 (Postgres) and 6379 (Redis)`,
      secureCode: `# Restrict DB/cache ports strictly to internal VPC subnet; expose only 443 via Load Balancer`,
    },
    quiz: {
      question: 'Which Nmap flag combination performs a TCP SYN (stealth) scan with service version detection?',
      options: ['nmap -sU -O', 'nmap -sS -sV', 'nmap -sn', 'nmap -A --ping-only'],
      correctIndex: 1,
      explanation:
        '-sS performs a half-open TCP SYN scan (classic CEH question), and -sV probes open ports to determine service/version info.',
    },
  },
  {
    id: 13,
    slug: 'graphql-websockets-oauth-bounty',
    title: 'GraphQL, WebSockets & OAuth 2.0 Testing',
    subtitle: 'Hunt high-impact bugs in modern SPAs: GraphQL introspection, OAuth redirect_uri, and WebSockets.',
    level: 'Intermediate',
    estimatedTime: '16 min',
    category: 'API & Logic',
    owaspRef: 'OWASP API Top 10 / Bounty',
    whatItIs:
      'Modern web apps heavily rely on GraphQL, WebSockets, and "Login with Google/GitHub" (OAuth 2.0). Each has unique bug bounty vulnerabilities that standard REST scanners miss.',
    whyQaCares:
      'OAuth account takeover and GraphQL data leaks are among the highest-paying bug bounty categories—and QA engineers test these flows every sprint.',
    howToTest: [
      {
        step: '1. Test GraphQL Introspection & Authorization',
        detail:
          'Send an introspection query to /graphql. If enabled in prod, it reveals every query, mutation, and hidden admin field. Also test IDOR on queries like user(id: 2).',
      },
      {
        step: '2. Test OAuth 2.0 redirect_uri Manipulation',
        detail:
          'During "Login with Google", intercept the /authorize?redirect_uri=... request. Try changing redirect_uri to https://evil.com or https://target.com.evil.com to steal the authorization code.',
      },
      {
        step: '3. Check OAuth state Parameter (Login CSRF)',
        detail:
          'Verify the OAuth flow includes an unpredictable state parameter and rejects requests if state is missing or modified.',
      },
      {
        step: '4. Test WebSocket Authentication & Origin',
        detail:
          'Connect to wss://target.com/ws without cookies or with Origin: https://evil.com (Cross-Site WebSocket Hijacking).',
      },
    ],
    qaTestCases: [
      {
        id: 'OAUTH-01',
        title: 'Open Redirect / Code Theft via redirect_uri',
        input: 'Change redirect_uri=https://app.com/cb to https://attacker.com',
        expectedSecure: 'OAuth provider rejects with "Invalid redirect_uri" (exact match required).',
        redFlag: 'Browser redirects to attacker.com with ?code=... or #access_token=... in URL.',
      },
      {
        id: 'GQL-01',
        title: 'GraphQL Introspection enabled in production',
        input: 'POST /graphql with {"query":"{__schema{types{name}}}"}',
        expectedSecure: 'Introspection disabled in production.',
        redFlag: 'Full internal API schema returned in JSON.',
      },
    ],
    payloads: [
      {
        label: 'GraphQL Introspection Probe',
        value: `{"query": "{ __schema { queryType { name } types { name fields { name } } } }"}`,
        note: 'Paste into POST /graphql body to check if schema introspection is exposed.',
      },
      {
        label: 'OAuth Bypass Tricks',
        value: `?redirect_uri=https://app.com@attacker.com`,
        note: 'Tests weak URL parser validation on OAuth callback allowlists.',
      },
    ],
    devFix: {
      summary: 'Enforce exact-match OAuth redirect_uri allowlists, require state, disable GraphQL introspection in prod, and authorize every resolver.',
      language: 'typescript',
      vulnerableCode: `// Weak substring check allows app.com.evil.com
if (redirectUri.startsWith('https://app.com')) { allow(); }`,
      secureCode: `// Exact match against registered callback URLs
const ALLOWED_CALLBACKS = new Set(['https://app.com/auth/callback']);
if (!ALLOWED_CALLBACKS.has(redirectUri)) throw new Error('Invalid redirect_uri');`,
    },
    quiz: {
      question: 'Why is a missing or unvalidated "state" parameter dangerous in an OAuth 2.0 login flow?',
      options: [
        'It makes the page load slower',
        'It enables Login CSRF, allowing an attacker to link their own account to a victim’s session',
        'It exposes the database password',
        'It disables HTTPS',
      ],
      correctIndex: 1,
      explanation:
        'Without a cryptographically random state parameter tied to the user’s session, an attacker can force a victim to complete an OAuth callback with the attacker’s code.',
    },
  },
  {
    id: 14,
    slug: 'xxe-ssti-deserialization',
    title: 'XXE, SSTI & Deserialization (P1 Bounty Bugs)',
    subtitle: 'Spot Remote Code Execution (RCE) & file-read flaws in XML parsers and template engines.',
    level: 'Advanced',
    estimatedTime: '15 min',
    category: 'Injection & XSS',
    owaspRef: 'OWASP A03 / A08',
    whatItIs:
      'These are classic P1/Critical bug bounty vulnerabilities: XXE (XML External Entity) reads server files via XML; SSTI (Server-Side Template Injection) executes code when user input is rendered inside Jinja2/Twig/Handlebars; Insecure Deserialization executes code from tampered serialized objects.',
    whyQaCares:
      'Any feature that imports XML/SVG/DOCX files, renders dynamic email/PDF templates, or passes base64-encoded serialized cookies/tokens is a prime candidate.',
    howToTest: [
      {
        step: '1. Probe for SSTI with Math Expressions',
        detail:
          'In fields rendered by server templates (profile name, email subject, invoice PDF), enter {{7*7}} or ${7*7}. If the output shows "49", you found SSTI!',
        example: 'Input: {{7*7}} -> Output: "Hello 49" = Confirmed Template Injection!',
      },
      {
        step: '2. Test XML Endpoints & File Uploads for XXE',
        detail:
          'Wherever the app accepts XML (or change Content-Type: application/json to application/xml), send a harmless DOCTYPE entity test to see if the XML parser resolves external entities.',
      },
      {
        step: '3. Spot Serialized Objects in Cookies/Params',
        detail:
          'Look for Java serialized objects (base64 starting with rO0AB), PHP serialized strings (O:4:"User":...), or Python Pickle payloads.',
      },
    ],
    qaTestCases: [
      {
        id: 'SSTI-01',
        title: 'Template expression evaluation in PDF/Email/Page',
        input: `{{7*7}} and \${7*7}`,
        expectedSecure: 'Rendered literally as "{{7*7}}".',
        redFlag: 'Evaluated to "49" (can escalate to Remote Code Execution!).',
      },
      {
        id: 'XXE-01',
        title: 'XML External Entity resolution',
        input: 'XML body with <!DOCTYPE foo [<!ENTITY xxe SYSTEM "file:///etc/passwd">]>',
        expectedSecure: '400 Bad Request: DOCTYPE / External Entities disabled.',
        redFlag: 'Contents of /etc/passwd returned in response.',
      },
    ],
    payloads: [
      {
        label: 'Universal SSTI Polyglot Probe',
        value: `\${{<%[%'"}},\\`,
        note: 'Causes a syntax error in vulnerable template engines; follow up with {{7*7}}.',
      },
      {
        label: 'Basic XXE File-Read Probe',
        value: `<?xml version="1.0"?><!DOCTYPE root [<!ENTITY test SYSTEM "file:///etc/hostname">]><root>&test;</root>`,
        note: 'Tests if XML parser resolves local system files.',
      },
    ],
    devFix: {
      summary: 'Disable DTDs/external entities in XML parsers, pass user data as template context variables (never concatenate into template strings), and use JSON instead of native object serialization.',
      language: 'python',
      vulnerableCode: `# SSTI: User input concatenated directly into template string
return render_template_string("Hello " + username)`,
      secureCode: `# Safe: Pass user input as a data variable
return render_template_string("Hello {{ name }}", name=username)`,
    },
    quiz: {
      question: 'You enter {{7*7}} into a "Custom Invoice Title" field, and the generated PDF displays "49". What vulnerability did you just find?',
      options: ['SQL Injection', 'Server-Side Template Injection (SSTI)', 'Clickjacking', 'CORS'],
      correctIndex: 1,
      explanation:
        'When a server-side template engine evaluates {{7*7}} as 49, it means user input is being executed as template code—often leading to RCE.',
    },
  },
  {
    id: 15,
    slug: 'race-conditions-and-2fa-bypass',
    title: 'Race Conditions, Rate-Limit & 2FA Bypasses',
    subtitle: 'Catch high-paying Bug Bounty logic flaws: double-spend coupons, OTP brute-force, and response tampering.',
    level: 'Advanced',
    estimatedTime: '14 min',
    category: 'Auth & Access',
    owaspRef: 'OWASP A04 / A07',
    whatItIs:
      'Race conditions happen when an app checks a rule ("has this coupon been used?") and updates the DB in two separate steps—allowing 10 simultaneous requests to all pass! 2FA/OTP bypasses happen when verification is enforced only in the UI or lacks rate limits.',
    whyQaCares:
      'QA engineers rarely send 10 concurrent requests at the exact same millisecond—yet this single check catches critical wallet/coupon/invite-limit bugs.',
    howToTest: [
      {
        step: '1. Test Race Conditions (Single-Use Coupons / Wallet Transfers)',
        detail:
          'Use Burp Suite Repeater ("Send group in parallel - single-packet attack") or a quick script sending 10 identical POST /api/apply-coupon requests at the exact same time.',
      },
      {
        step: '2. Test 2FA / OTP Response Manipulation',
        detail:
          'Enter a wrong OTP, intercept the JSON response in Burp, and change {"verified": false} to {"verified": true} (or 401 -> 200) to see if the frontend grants access without a real server session.',
      },
      {
        step: '3. Test Direct Navigation Past 2FA Step',
        detail:
          'After entering email+password (before entering the 2FA code), try navigating directly to /dashboard or calling GET /api/me with the pre-2FA cookie.',
      },
      {
        step: '4. Test Rate-Limit Bypass via IP Headers',
        detail:
          'If blocked after 5 OTP tries, resend with X-Forwarded-For: 1.2.3.4, X-Real-IP: 1.2.3.5, or add %20 / uppercase to the email.',
      },
    ],
    qaTestCases: [
      {
        id: 'RACE-01',
        title: 'Parallel single-use promo code redemption',
        input: 'Send 10 parallel POST /api/redeem requests with the same one-time code.',
        expectedSecure: 'Only 1 succeeds (200 OK); the other 9 fail (409 Conflict / 400).',
        redFlag: 'Multiple requests succeed and apply the discount/credit multiple times.',
      },
      {
        id: '2FA-01',
        title: 'Skip 2FA step by calling authenticated API directly',
        input: 'Log in with password, skip OTP screen, call GET /api/orders.',
        expectedSecure: '401/403 until 2FA verification completes.',
        redFlag: '200 OK returns full account data before 2FA is verified.',
      },
    ],
    payloads: [
      {
        label: 'Browser Console Parallel Race Test',
        value: `Promise.all(Array.from({length: 10}, () => fetch('/api/redeem', {method:'POST', credentials:'include'})))`,
        note: 'Quick DevTools Console snippet to test 10 concurrent requests using your active session.',
      },
    ],
    devFix: {
      summary: 'Use atomic database transactions / row-level locks (SELECT ... FOR UPDATE) or Redis distributed locks, and never issue full session tokens before 2FA completes.',
      language: 'sql',
      vulnerableCode: `-- Check and update in separate queries (Race window!)
SELECT used FROM coupons WHERE code = 'SAVE50';
UPDATE coupons SET used = true WHERE code = 'SAVE50';`,
      secureCode: `-- Atomic conditional update prevents double-redemption
UPDATE coupons SET used = true
WHERE code = 'SAVE50' AND used = false
RETURNING *;`,
    },
    quiz: {
      question: 'How should a developer prevent a single-use coupon from being redeemed 5 times via parallel requests?',
      options: [
        'Disable the Submit button in React after 1 click',
        'Use an atomic database update/lock (e.g., UPDATE ... WHERE used = false) inside a transaction',
        'Hide the coupon input field',
        'Add a 1-second setTimeout in JavaScript',
      ],
      correctIndex: 1,
      explanation:
        'UI button disabling does not stop parallel HTTP requests. Only an atomic DB operation or transaction lock guarantees single-use enforcement.',
    },
  },
  {
    id: 16,
    slug: 'bug-bounty-reporting-cvss-ceh-ethics',
    title: 'Bug Bounty Reporting, CVSS & CEH Ethics',
    subtitle: 'Stay legal, score severity with CVSS v3.1, and write clear P1/P2 reports that get triaged fast.',
    level: 'Beginner',
    estimatedTime: '12 min',
    category: 'CEH & Bug Bounty',
    owaspRef: 'CEH Module 01 / Triage',
    whatItIs:
      'Both CEH and Bug Bounty programs strictly require written authorization and adherence to Scope. Even a real bug will be rejected (or cause legal trouble) if tested out-of-scope or reported poorly without a clear impact and Proof of Concept (PoC).',
    whyQaCares:
      'QA engineers already excel at writing clear reproduction steps! Combining QA precision with security impact + CVSS scoring makes your Jira security tickets and HackerOne/Bugcrowd reports stand out.',
    howToTest: [
      {
        step: '1. Verify Scope & Rules of Engagement First (CEH Module 01)',
        detail:
          'Before testing any external target, read the program’s In-Scope domains, Out-of-Scope exclusions (e.g. No automated scanners, No DoS, No social engineering), and test-account rules.',
      },
      {
        step: '2. Prove Impact Without Causing Harm',
        detail:
          'For SQLi, show SELECT version() or a harmless boolean difference—NEVER dump real customer PII or drop tables. For XSS, use alert(document.domain), not cookie exfiltration.',
      },
      {
        step: '3. Structure a High-Signal Security Report',
        detail:
          'Include: (1) Clear Title ([Vulnerability] on [Endpoint] allows [Impact]), (2) Severity/CVSS, (3) Step-by-Step Reproduction + cURL, (4) Security Impact, (5) Recommended Fix.',
      },
    ],
    qaTestCases: [
      {
        id: 'RPT-01',
        title: 'Pre-submission Bug Bounty / Security Ticket check',
        input: 'Review your draft report before submitting.',
        expectedSecure: 'Target is In-Scope, PoC uses test accounts only, impact is clearly demonstrated.',
        redFlag: 'Testing production customer data, missing PoC steps, or reporting informational/theoretical bugs.',
      },
    ],
    payloads: [
      {
        label: 'Winning Bug Report Template',
        value: `Title: IDOR on GET /api/v1/invoices/{id} leaks other users' billing PII\nSeverity: High (CVSS 7.5)\nSteps to Reproduce:\n1. Log in as User A, note invoice ID 1041.\n2. Log in as User B and replay: curl -H "Cookie: ..." https://app.com/api/v1/invoices/1041\nImpact: Any authenticated user can enumerate and download all customer invoices.\nFix: Enforce invoice.ownerId === req.user.id on the server.`,
        note: 'Clean, concise, and immediately actionable for triage teams and developers.',
      },
    ],
    devFix: {
      summary: 'Maintain a clear security.txt / Vulnerability Disclosure Policy (VDP) and define severity SLAs for triaging incoming QA and researcher reports.',
      language: 'text',
      vulnerableCode: `# No security contact or VDP; researchers don't know where to report bugs`,
      secureCode: `# Host /.well-known/security.txt with Contact, Policy, and Preferred-Languages`,
    },
    quiz: {
      question: 'You find an IDOR on a Bug Bounty program. What is the ethical & safe way to prove it in your report?',
      options: [
        'Download 10,000 real customer records and attach the CSV',
        'Create two of your own test accounts (User A & User B) and show User B accessing User A’s test record',
        'Post the bug on social media first',
        'Delete User A’s account to prove write access',
      ],
      correctIndex: 1,
      explanation:
        'Always use your own test accounts to demonstrate impact safely—never access, download, or modify real users’ data.',
    },
  },
];
