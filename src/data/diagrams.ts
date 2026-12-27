import { PlaygroundLabId } from '@/types/security';

export type NodeIconKind =
  | 'browser'
  | 'attacker'
  | 'proxy'
  | 'api'
  | 'db'
  | 'cloud'
  | 'mail'
  | 'file'
  | 'victim'
  | 'dns';

export interface DiagramNode {
  label: string;
  sub: string;
  icon: NodeIconKind;
}

export type DiagramVariant =
  | 'client-bypass'
  | 'token-forge'
  | 'keycard-idor'
  | 'syntax-split'
  | 'triangle-xss'
  | 'cross-origin-csrf'
  | 'price-tamper'
  | 'pivot-ssrf'
  | 'shield-stack'
  | 'pipeline-gate'
  | 'fanout-recon'
  | 'radar-ports'
  | 'oauth-fork'
  | 'ssti-eval'
  | 'parallel-race'
  | 'otp-burst'
  | 'triage-flow'
  | 'mitm-proxy';

export interface DiagramSpec {
  id: string;
  variant: DiagramVariant;
  title: string;
  caption: string;
  trustLeftLabel: string;
  trustRightLabel: string;
  leftNode: DiagramNode;
  middleNode: DiagramNode;
  rightNode: DiagramNode;
  packetLabel: string;
  packetSub?: string;
  barrierName: string;
  vulnerableOutcome: {
    badge: string;
    detail: string;
    arrowLabel: string;
  };
  secureOutcome: {
    badge: string;
    detail: string;
    blockCode: string;
    arrowLabel: string;
  };
  multiPacket?: boolean;
  returnPath?: boolean;
}

export const MODULE_DIAGRAMS: Record<string, DiagramSpec> = {
  'security-mindset-and-recon': {
    id: 'security-mindset-and-recon',
    variant: 'client-bypass',
    title: 'Client Validation Bypass vs. Server Enforcement',
    caption: 'Frontend checks only protect the UI. Sending raw HTTP skips the browser rules completely.',
    trustLeftLabel: 'Untrusted Client',
    trustRightLabel: 'Trusted Backend',
    leftNode: { label: 'Raw HTTP / cURL', sub: 'Skips UI buttons', icon: 'attacker' },
    middleNode: { label: 'POST /api/profile', sub: 'API Gateway', icon: 'api' },
    rightNode: { label: 'Database', sub: 'User Plan State', icon: 'db' },
    packetLabel: 'plan="pro" (no UI)',
    barrierName: 'Server Validation',
    vulnerableOutcome: {
      badge: 'BYPASSED',
      detail: 'Server skips check and saves invalid/unauthorized data.',
      arrowLabel: 'Trusts client blindly',
    },
    secureOutcome: {
      badge: 'BLOCKED',
      detail: 'Schema & entitlement verified server-side before write.',
      blockCode: '400 Bad Request',
      arrowLabel: 'Rejected at server',
    },
  },
  'authentication-and-sessions': {
    id: 'authentication-and-sessions',
    variant: 'token-forge',
    title: 'JWT Tampering & Signature Verification Flow',
    caption: 'A JWT payload is just Base64 text. Only cryptographic verification stops forged roles.',
    trustLeftLabel: 'Client Token',
    trustRightLabel: 'Auth Middleware',
    leftNode: { label: 'Browser / Postman', sub: 'Bearer JWT', icon: 'attacker' },
    middleNode: { label: 'JWT Middleware', sub: '/api/admin', icon: 'api' },
    rightNode: { label: 'Admin Data', sub: 'Protected Resource', icon: 'db' },
    packetLabel: 'role:"admin" · alg:none',
    barrierName: 'jwt.verify(HS256)',
    vulnerableOutcome: {
      badge: 'FORGED',
      detail: 'jwt.decode() reads payload without checking signature.',
      arrowLabel: 'Signature ignored',
    },
    secureOutcome: {
      badge: 'VERIFIED',
      detail: 'Signature mismatch or alg:"none" rejected immediately.',
      blockCode: '401 Unauthorized',
      arrowLabel: 'Invalid signature',
    },
  },
  'broken-access-control-idor': {
    id: 'broken-access-control-idor',
    variant: 'keycard-idor',
    title: 'IDOR — Horizontal Object Tampering',
    caption: 'Authentication proves who you are (User #1042); Authorization proves which records you own.',
    trustLeftLabel: 'User #1042 Session',
    trustRightLabel: 'Tenant Data',
    leftNode: { label: 'User #1042', sub: 'Valid Token', icon: 'browser' },
    middleNode: { label: 'GET /invoices/1041', sub: 'Object Endpoint', icon: 'api' },
    rightNode: { label: 'Invoice #1041', sub: 'Owner: User #1041', icon: 'db' },
    packetLabel: 'id: 1042 → 1041',
    barrierName: 'ownerId === req.user.id',
    vulnerableOutcome: {
      badge: 'DATA LEAK',
      detail: 'Fetches by ID only—returns another customer’s invoice.',
      arrowLabel: 'No ownership check',
    },
    secureOutcome: {
      badge: 'PROTECTED',
      detail: 'Query checks ownership and blocks cross-account read.',
      blockCode: '403 Forbidden',
      arrowLabel: 'Owner mismatch',
    },
    returnPath: true,
  },
  'injection-flaws-sqli-nosqli': {
    id: 'injection-flaws-sqli-nosqli',
    variant: 'syntax-split',
    title: 'SQL Injection — String Concat vs. Parameterized Query',
    caption: 'When quotes break out of data context, user text becomes executable database logic.',
    trustLeftLabel: 'Untrusted Input',
    trustRightLabel: 'Database Engine',
    leftNode: { label: 'Login Form', sub: 'POST /api/login', icon: 'attacker' },
    middleNode: { label: 'Query Builder', sub: 'App Backend', icon: 'api' },
    rightNode: { label: 'SQL Database', sub: 'users table', icon: 'db' },
    packetLabel: `' OR '1'='1'--`,
    barrierName: 'Prepared Statement ($1)',
    vulnerableOutcome: {
      badge: 'AUTH BYPASS',
      detail: 'WHERE always evaluates TRUE—logs in as first admin row.',
      arrowLabel: 'Executed as SQL logic',
    },
    secureOutcome: {
      badge: 'CONTAINED',
      detail: 'Bound parameter treats quotes strictly as literal characters.',
      blockCode: '401 Invalid Login',
      arrowLabel: 'Treated as pure text',
    },
  },
  'cross-site-scripting-xss': {
    id: 'cross-site-scripting-xss',
    variant: 'triangle-xss',
    title: 'Stored XSS — Script Injection to Victim Browser',
    caption: 'Unescaped HTML saved by an attacker executes silently inside every victim’s browser.',
    trustLeftLabel: 'Attacker Payload',
    trustRightLabel: 'Victim Browser',
    leftNode: { label: 'Comment Form', sub: 'POST /comments', icon: 'attacker' },
    middleNode: { label: 'App Server & DB', sub: 'Stores & Renders', icon: 'db' },
    rightNode: { label: 'Victim Browser', sub: 'DOM Execution', icon: 'victim' },
    packetLabel: '<img src=x onerror=…>',
    barrierName: 'HTML Escape + CSP',
    vulnerableOutcome: {
      badge: 'JS EXECUTED',
      detail: 'Browser parses tag as code inside victim’s active session.',
      arrowLabel: 'Raw innerHTML render',
    },
    secureOutcome: {
      badge: 'ESCAPED',
      detail: 'Converts < and > to &lt; &gt;—renders harmless text.',
      blockCode: 'Safe Plain Text',
      arrowLabel: 'Auto-escaped output',
    },
  },
  'csrf-cors-and-clickjacking': {
    id: 'csrf-cors-and-clickjacking',
    variant: 'cross-origin-csrf',
    title: 'CSRF — Forged Cross-Site Request via Ambient Cookie',
    caption: 'Browsers auto-attach cookies to cross-site forms unless SameSite or anti-CSRF tokens stop them.',
    trustLeftLabel: 'Third-Party Origin',
    trustRightLabel: 'Your App Origin',
    leftNode: { label: 'evil-site.com', sub: 'Hidden HTML Form', icon: 'attacker' },
    middleNode: { label: 'Victim Browser', sub: 'Sends Cookie', icon: 'victim' },
    rightNode: { label: 'POST /email', sub: 'Changes Account', icon: 'api' },
    packetLabel: 'Cookie: session=abc',
    barrierName: 'SameSite + CSRF Token',
    vulnerableOutcome: {
      badge: 'HIJACKED',
      detail: 'Cookie sent automatically—attacker updates victim’s email.',
      arrowLabel: 'No origin/token check',
    },
    secureOutcome: {
      badge: 'STOPPED',
      detail: 'Browser withholds cookie & server requires X-CSRF-Token.',
      blockCode: '403 Forbidden',
      arrowLabel: 'Missing CSRF token',
    },
  },
  'api-security-and-business-logic': {
    id: 'api-security-and-business-logic',
    variant: 'price-tamper',
    title: 'Business Logic — Client Price & Role Tampering',
    caption: 'Even syntactically valid JSON can break business rules when the server trusts client totals.',
    trustLeftLabel: 'Tampered Checkout',
    trustRightLabel: 'Order Service',
    leftNode: { label: 'Intercepted JSON', sub: 'Burp / Postman', icon: 'attacker' },
    middleNode: { label: 'POST /checkout', sub: 'API Endpoint', icon: 'api' },
    rightNode: { label: 'Billing DB', sub: 'Real Price: $99', icon: 'db' },
    packetLabel: 'unitPrice: 0.01 · qty: -2',
    barrierName: 'DB Price + DTO Allowlist',
    vulnerableOutcome: {
      badge: 'UNDERPAID',
      detail: 'Server multiplies tampered client values and confirms $0.01.',
      arrowLabel: 'Trusts req.body.price',
    },
    secureOutcome: {
      badge: 'ENFORCED',
      detail: 'Server ignores client price, reads $99 from DB, validates qty.',
      blockCode: '400 / Charged $99',
      arrowLabel: 'Server-side calc',
    },
  },
  'file-upload-path-traversal-ssrf': {
    id: 'file-upload-path-traversal-ssrf',
    variant: 'pivot-ssrf',
    title: 'SSRF & Path Traversal — Pivoting Inside the Network',
    caption: 'Trick the public web server into fetching private cloud metadata or reading local disk files.',
    trustLeftLabel: 'Public Internet',
    trustRightLabel: 'Private Internal Net',
    leftNode: { label: 'User URL Input', sub: 'Webhook / Avatar', icon: 'attacker' },
    middleNode: { label: 'App Server', sub: 'Fetches URL', icon: 'api' },
    rightNode: { label: '169.254.169.254', sub: 'IAM / /etc/passwd', icon: 'cloud' },
    packetLabel: 'http://169.254.169.254',
    barrierName: 'IP Allowlist + basename()',
    vulnerableOutcome: {
      badge: 'INTERNAL LEAK',
      detail: 'Server returns cloud credentials or OS files in response.',
      arrowLabel: 'Unrestricted fetch',
    },
    secureOutcome: {
      badge: 'BLOCKED',
      detail: 'Private/loopback IP ranges and ../ segments rejected.',
      blockCode: '403 Disallowed IP',
      arrowLabel: 'Blocked by egress guard',
    },
  },
  'security-headers-and-misconfigurations': {
    id: 'security-headers-and-misconfigurations',
    variant: 'shield-stack',
    title: 'Hardened HTTP Headers vs. Leaky Error Responses',
    caption: 'Baseline response headers instruct the browser how to defend itself against framing & sniffing.',
    trustLeftLabel: 'Browser Client',
    trustRightLabel: 'Web App / Config',
    leftNode: { label: 'User Browser', sub: 'Enforces Policy', icon: 'browser' },
    middleNode: { label: 'HTTP Response', sub: 'Headers & Body', icon: 'proxy' },
    rightNode: { label: 'App Server', sub: 'Error Handler', icon: 'api' },
    packetLabel: 'CSP · HSTS · nosniff',
    barrierName: 'Helmet + Safe Errors',
    vulnerableOutcome: {
      badge: 'EXPOSED',
      detail: 'Allows iframe framing & leaks full Node/SQL stack traces.',
      arrowLabel: 'Missing headers',
    },
    secureOutcome: {
      badge: 'HARDENED',
      detail: 'Sets CSP/HSTS/nosniff/DENY and returns generic 500 JSON.',
      blockCode: '100/100 Headers',
      arrowLabel: 'Policies enforced',
    },
    returnPath: true,
  },
  'qa-security-workflow-and-tools': {
    id: 'qa-security-workflow-and-tools',
    variant: 'pipeline-gate',
    title: 'DevSecOps QA Pipeline — Catching Bugs Before Prod',
    caption: 'Combine automated CI checks (headers, CVEs) with manual QA checks (IDOR, auth, logic).',
    trustLeftLabel: 'Every Sprint PR',
    trustRightLabel: 'Production Release',
    leftNode: { label: 'QA + Dev Commit', sub: 'Feature Branch', icon: 'browser' },
    middleNode: { label: 'CI + ZAP + QA', sub: '5-Min Smoke Gate', icon: 'proxy' },
    rightNode: { label: 'Production', sub: 'Hardened Release', icon: 'cloud' },
    packetLabel: '401 · 403 · npm audit',
    barrierName: 'Release Security Gate',
    vulnerableOutcome: {
      badge: 'SHIPPED BUG',
      detail: 'No security gate—auth/CVE bugs discovered by customers.',
      arrowLabel: 'Skipped checks',
    },
    secureOutcome: {
      badge: 'VERIFIED',
      detail: 'Blocked in staging before deployment, 10x cheaper to fix.',
      blockCode: 'Passed Gate',
      arrowLabel: 'Verified in CI/QA',
    },
  },
  'ceh-footprinting-osint-recon': {
    id: 'ceh-footprinting-osint-recon',
    variant: 'fanout-recon',
    title: 'Passive OSINT & Subdomain Discovery Map',
    caption: 'Passive footprinting finds forgotten staging servers and dangling CNAMEs without touching target.',
    trustLeftLabel: 'Public Sources',
    trustRightLabel: 'Shadow Assets',
    leftNode: { label: 'crt.sh / Dorks', sub: 'Zero packets sent', icon: 'dns' },
    middleNode: { label: 'Subdomain List', sub: 'subfinder / dig', icon: 'proxy' },
    rightNode: { label: 'staging-api.co', sub: 'Dangling / Open', icon: 'cloud' },
    packetLabel: 'CNAME → unclaimed S3',
    barrierName: 'VPN + DNS Cleanup',
    vulnerableOutcome: {
      badge: 'TAKEOVER',
      detail: 'Exposed staging app or unclaimed CNAME hijacked publicly.',
      arrowLabel: 'Publicly reachable',
    },
    secureOutcome: {
      badge: 'LOCKED',
      detail: 'Unused DNS records deleted; staging gated by SSO/VPN.',
      blockCode: 'VPN / NXDOMAIN',
      arrowLabel: 'Deprovisioned / private',
    },
  },
  'ceh-scanning-enumeration-nmap-burp': {
    id: 'ceh-scanning-enumeration-nmap-burp',
    variant: 'radar-ports',
    title: 'Port Scanning & Directory Enumeration Flow',
    caption: 'Nmap exposes open infrastructure ports; ffuf and Burp Repeater reveal unlinked API routes.',
    trustLeftLabel: 'Authorized Tester',
    trustRightLabel: 'Target Host',
    leftNode: { label: 'Nmap / ffuf', sub: 'In-Scope Only', icon: 'attacker' },
    middleNode: { label: 'Firewall / WAF', sub: 'Port Exposure', icon: 'proxy' },
    rightNode: { label: 'Ports & Routes', sub: ':5432 / :6379 / .git', icon: 'db' },
    packetLabel: 'SYN -sS · /api/FUZZ',
    barrierName: 'Security Group (443 Only)',
    vulnerableOutcome: {
      badge: 'EXPOSED',
      detail: 'Redis/DB port or /metrics reachable directly from internet.',
      arrowLabel: 'Port 6379 OPEN',
    },
    secureOutcome: {
      badge: 'FILTERED',
      detail: 'Only port 443 public; internal services isolated in VPC.',
      blockCode: 'Filtered / 404',
      arrowLabel: 'Closed at firewall',
    },
  },
  'graphql-websockets-oauth-bounty': {
    id: 'graphql-websockets-oauth-bounty',
    variant: 'oauth-fork',
    title: 'OAuth 2.0 redirect_uri Code Interception',
    caption: 'Weak callback allowlists let attackers steal single-use authorization codes via open redirect.',
    trustLeftLabel: 'OAuth Flow',
    trustRightLabel: 'Callback Target',
    leftNode: { label: 'Auth Request', sub: 'redirect_uri=…', icon: 'attacker' },
    middleNode: { label: 'OAuth Provider', sub: 'Issues ?code=xyz', icon: 'api' },
    rightNode: { label: 'attacker.com', sub: 'Steals Auth Code', icon: 'cloud' },
    packetLabel: 'app.com.evil.com',
    barrierName: 'Exact URL Allowlist + state',
    vulnerableOutcome: {
      badge: 'CODE STOLEN',
      detail: 'Weak startsWith() redirects secret ?code= to evil domain.',
      arrowLabel: 'Prefix match bypassed',
    },
    secureOutcome: {
      badge: 'REJECTED',
      detail: 'Exact registered URI match + random state enforced.',
      blockCode: 'Invalid redirect_uri',
      arrowLabel: 'Exact match failed',
    },
  },
  'xxe-ssti-deserialization': {
    id: 'xxe-ssti-deserialization',
    variant: 'ssti-eval',
    title: 'SSTI — Template Input Escalated to Server Execution',
    caption: 'When untrusted text is concatenated directly into a template string, math expressions execute.',
    trustLeftLabel: 'Template Input',
    trustRightLabel: 'Server Engine',
    leftNode: { label: 'PDF / Email Field', sub: 'User Title', icon: 'file' },
    middleNode: { label: 'Template Engine', sub: 'Jinja2 / Twig', icon: 'api' },
    rightNode: { label: 'Server Runtime', sub: 'RCE / File Read', icon: 'cloud' },
    packetLabel: '{{7*7}} → 49',
    barrierName: 'Data Context Variable',
    vulnerableOutcome: {
      badge: 'EVALUATED',
      detail: 'Engine executes {{7*7}} and outputs "49" (P1 RCE risk).',
      arrowLabel: 'Code concatenation',
    },
    secureOutcome: {
      badge: 'LITERAL',
      detail: 'Passed as safe context data—PDF prints literal "{{7*7}}".',
      blockCode: 'Outputs "{{7*7}}"',
      arrowLabel: 'Sandboxed data var',
    },
  },
  'race-conditions-and-2fa-bypass': {
    id: 'race-conditions-and-2fa-bypass',
    variant: 'parallel-race',
    title: 'Race Condition — Parallel Double-Spend Window',
    caption: 'Separate SELECT then UPDATE lets simultaneous requests pass the "unused?" check at once.',
    trustLeftLabel: 'Concurrent Burst',
    trustRightLabel: 'Coupon State',
    leftNode: { label: '10× Parallel Req', sub: 'Same millisecond', icon: 'attacker' },
    middleNode: { label: 'POST /redeem', sub: 'Check → Update', icon: 'api' },
    rightNode: { label: 'Wallet / Coupon', sub: 'Single-Use Code', icon: 'db' },
    packetLabel: '10× SAVE50',
    barrierName: 'Atomic DB Lock',
    vulnerableOutcome: {
      badge: '5× APPLIED',
      detail: 'All parallel reads see used=false before the first write finishes.',
      arrowLabel: 'TOCTOU race window',
    },
    secureOutcome: {
      badge: '1× ONLY',
      detail: 'UPDATE ... WHERE used=false locks the row; 9 return 409.',
      blockCode: '9× 409 Conflict',
      arrowLabel: 'Serialized transaction',
    },
    multiPacket: true,
  },
  'bug-bounty-reporting-cvss-ceh-ethics': {
    id: 'bug-bounty-reporting-cvss-ceh-ethics',
    variant: 'triage-flow',
    title: 'Ethical Verification & Triage Lifecycle',
    caption: 'Prove impact strictly with your own test accounts, score CVSS honestly, and attach a cURL PoC.',
    trustLeftLabel: 'Authorized Scope',
    trustRightLabel: 'Triaged Fix',
    leftNode: { label: 'Test Account A/B', sub: 'Non-destructive', icon: 'browser' },
    middleNode: { label: 'Report + CVSS', sub: 'cURL PoC & Impact', icon: 'file' },
    rightNode: { label: 'Security Team', sub: 'Fast Triage & Fix', icon: 'mail' },
    packetLabel: 'CVSS 7.5 · cURL PoC',
    barrierName: 'Scope & Safe PoC Rules',
    vulnerableOutcome: {
      badge: 'REJECTED',
      detail: 'Missing steps or out-of-scope testing leads to closure/ban.',
      arrowLabel: 'No PoC / out of scope',
    },
    secureOutcome: {
      badge: 'ACCEPTED',
      detail: 'Clear reproducible PoC speeds up triage, fix, and bounty.',
      blockCode: 'Triaged · P2 High',
      arrowLabel: 'Reproduced in 10s',
    },
  },
};

export const LAB_DIAGRAMS: Record<PlaygroundLabId, DiagramSpec> = {
  sqli: MODULE_DIAGRAMS['injection-flaws-sqli-nosqli'],
  xss: MODULE_DIAGRAMS['cross-site-scripting-xss'],
  idor: MODULE_DIAGRAMS['broken-access-control-idor'],
  jwt: MODULE_DIAGRAMS['authentication-and-sessions'],
  headers: MODULE_DIAGRAMS['security-headers-and-misconfigurations'],
  logic: MODULE_DIAGRAMS['api-security-and-business-logic'],
  ssrf: MODULE_DIAGRAMS['file-upload-path-traversal-ssrf'],
  otp: {
    id: 'otp-lab',
    variant: 'otp-burst',
    title: 'OTP Brute-Force — Missing Rate Limit vs. 429 Lockout',
    caption: 'Without attempt caps, automated bursts crack a 4-digit OTP (10,000 combos) in seconds.',
    trustLeftLabel: 'Intruder Burst',
    trustRightLabel: 'Auth Server',
    leftNode: { label: 'Burp Intruder', sub: '0478 → 0483', icon: 'attacker' },
    middleNode: { label: 'Rate Limiter', sub: '/auth/verify-otp', icon: 'proxy' },
    rightNode: { label: 'Victim Account', sub: 'Session Token', icon: 'db' },
    packetLabel: '6× rapid OTP guesses',
    barrierName: 'Max 3 Tries + 429',
    vulnerableOutcome: {
      badge: 'CRACKED',
      detail: 'No throttling—guess 0482 hits 200 OK and takes over account.',
      arrowLabel: 'Unlimited guesses',
    },
    secureOutcome: {
      badge: 'LOCKED OUT',
      detail: 'After 3 wrong tries, OTP expires and IP hits 429.',
      blockCode: '429 Too Many Req',
      arrowLabel: 'Throttled at attempt 4',
    },
    multiPacket: true,
  },
  csrf: MODULE_DIAGRAMS['csrf-cors-and-clickjacking'],
};

export const BURP_OVERVIEW_DIAGRAM: DiagramSpec = {
  id: 'burp-mitm-overview',
  variant: 'mitm-proxy',
  title: 'How Burp Suite Intercepts HTTPS Traffic (MITM Proxy)',
  caption: 'Burp sits locally between your browser and the server—pausing requests so you can inspect or tamper.',
  trustLeftLabel: 'Your Machine (Local)',
  trustRightLabel: 'Target App',
  leftNode: { label: 'Browser', sub: 'Trusts Burp CA', icon: 'browser' },
  middleNode: { label: 'Burp Proxy', sub: '127.0.0.1:8080', icon: 'proxy' },
  rightNode: { label: 'Target API', sub: 'HTTPS :443', icon: 'api' },
  packetLabel: 'PATCH role:"admin"',
  barrierName: 'Repeater / Intercept',
  vulnerableOutcome: {
    badge: 'TAMPERED',
    detail: 'Paused at 127.0.0.1:8080, modified live, forwarded to server.',
    arrowLabel: 'Edited in mid-air',
  },
  secureOutcome: {
    badge: 'REJECTED',
    detail: 'Server validates auth, ownership, and schema despite tampering.',
    blockCode: '403 / 400 Rejected',
    arrowLabel: 'Blocked by backend',
  },
  returnPath: true,
};
