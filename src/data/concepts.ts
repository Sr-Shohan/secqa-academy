import { PlaygroundLabId } from '@/types/security';

export interface ConceptVisual {
  analogyTitle: string;
  analogy: string;
  actorNormal: string;
  actorTampered: string;
  vulnerableServer: string;
  secureServer: string;
  qaRuleOfThumb: string;
}

export const MODULE_CONCEPTS: Record<string, ConceptVisual> = {
  'security-mindset-and-recon': {
    analogyTitle: 'The Cardboard Security Gate',
    analogy:
      'Frontend validation is like a "Staff Only" sign taped to an unlocked door. Polite visitors obey it, but anyone can push the door open unless there is a real lock on the server.',
    actorNormal: 'Clicks disabled button in UI -> Nothing happens.',
    actorTampered: 'Copies API call in DevTools and sends POST /api/upgrade directly.',
    vulnerableServer: 'Server trusts the request and upgrades the account for free.',
    secureServer: 'Server checks permissions & billing on the backend -> 403 Forbidden.',
    qaRuleOfThumb: 'Always test the API directly, not just the browser UI.',
  },
  'authentication-and-sessions': {
    analogyTitle: 'The Unverified Wristband',
    analogy:
      'A JWT without signature verification is like a paper club wristband where anyone can cross out "Guest" and write "VIP" with a pen, and the bouncer never checks the hologram.',
    actorNormal: 'Logs in -> receives signed token with role:"user".',
    actorTampered: 'Edits payload to role:"admin" or sets alg:"none".',
    vulnerableServer: 'Uses jwt.decode() without checking signature -> Grants Admin!',
    secureServer: 'Uses jwt.verify() with pinned algorithm -> 401 Unauthorized.',
    qaRuleOfThumb: 'Always test logout token replay, cookie flags, and tampered JWTs.',
  },
  'broken-access-control-idor': {
    analogyTitle: 'The Hotel Room Keycard',
    analogy:
      'IDOR is like checking into Room 1042, walking next door to Room 1041, and discovering the door opens because the hotel only checked that you are a guest—not which room is yours.',
    actorNormal: 'User #1042 requests GET /api/invoices/1042 -> Sees own invoice.',
    actorTampered: 'User #1042 changes URL to GET /api/invoices/1041.',
    vulnerableServer: 'Fetches invoice 1041 by ID only -> Leaks another user’s data!',
    secureServer: 'Checks invoice.ownerId === req.user.id -> 403 Forbidden.',
    qaRuleOfThumb: 'Always test with TWO accounts (User A & User B) on every ID.',
  },
  'injection-flaws-sqli-nosqli': {
    analogyTitle: 'Writing Instructions in a Name Box',
    analogy:
      'SQL Injection is like a bank form asking for your name, and you write "Alex OR give me everyone’s money"—and the clerk reads it as a command instead of a name.',
    actorNormal: 'Email: alice@example.com -> DB looks up Alice.',
    actorTampered: "Email: ' OR '1'='1 -> Closes the quote and makes WHERE always true.",
    vulnerableServer: 'String concatenation runs modified SQL -> Logs in as Admin!',
    secureServer: 'Parameterized query ($1) treats quotes as plain text -> 401.',
    qaRuleOfThumb: 'Drop a single quote (\') into search, login, and sort fields to spot SQL errors.',
  },
  'cross-site-scripting-xss': {
    analogyTitle: 'The Contagious Sticky Note',
    analogy:
      'XSS is like writing a hidden command on a shared office whiteboard; anyone who reads the whiteboard accidentally obeys the command inside their own browser.',
    actorNormal: 'Posts comment: "Nice product!" -> Browser displays plain text.',
    actorTampered: 'Posts comment: <img src=x onerror=alert(1)>',
    vulnerableServer: 'Inserts raw HTML -> Victim’s browser executes attacker JavaScript!',
    secureServer: 'HTML-escapes < to &lt; -> Browser displays harmless literal text.',
    qaRuleOfThumb: 'Test <img src=x onerror=alert(1)> anywhere input is echoed back.',
  },
  'csrf-cors-and-clickjacking': {
    analogyTitle: 'The Forged Signature Under Carbon Paper',
    analogy:
      'CSRF is like tricking someone who is already logged into their bank to click a "Win a Prize" button that secretly submits a bank transfer using their active browser cookie.',
    actorNormal: 'User submits Change Email form on app.company.com.',
    actorTampered: 'Evil site auto-submits hidden POST to app.company.com/change-email.',
    vulnerableServer: 'Browser attaches session cookie automatically -> Email hijacked!',
    secureServer: 'SameSite=Strict cookie + X-CSRF-Token check -> 403 Blocked.',
    qaRuleOfThumb: 'Check SameSite cookie flags, anti-CSRF tokens, and X-Frame-Options.',
  },
  'api-security-and-business-logic': {
    analogyTitle: 'The Self-Checkout Price Sticker',
    analogy:
      'Price tampering is like peeling a $0.01 sticker onto a $99 jacket at self-checkout—and the register trusts your sticker instead of scanning the store database.',
    actorNormal: 'Checkout sends {"item": "Pro", "unitPrice": 99, "qty": 1}.',
    actorTampered: 'QA intercepts JSON and changes unitPrice to 0.01 or qty to -5.',
    vulnerableServer: 'Calculates total from client JSON -> Charges $0.01!',
    secureServer: 'Ignores client price, looks up DB price, rejects qty < 1.',
    qaRuleOfThumb: 'Test negative numbers, $0.01 prices, and extra JSON fields like isAdmin:true.',
  },
  'file-upload-path-traversal-ssrf': {
    analogyTitle: 'Asking the Receptionist to Open the Vault',
    analogy:
      'SSRF is like asking a hotel receptionist (who has internal building access) to "fetch a photo from room 169.254.169.254"—tricking the server into reading private internal systems for you.',
    actorNormal: 'Imports avatar from https://cdn.example.com/photo.png.',
    actorTampered: 'Submits http://169.254.169.254/latest/meta-data/ or ../../../../etc/passwd.',
    vulnerableServer: 'Server blindly fetches internal metadata / local files and returns them!',
    secureServer: 'Blocks private IPs, loopback, and ../ path traversal -> 403.',
    qaRuleOfThumb: 'Any URL fetcher, webhook, or file download param is a prime SSRF/traversal target.',
  },
  'security-headers-and-misconfigurations': {
    analogyTitle: 'Leaving the Blueprints on the Front Desk',
    analogy:
      'Leaking stack traces or .env files is like posting your building’s alarm wiring diagram on the front window—it hands attackers exact versions and file paths.',
    actorNormal: 'Valid JSON request returns 200 OK with clean headers.',
    actorTampered: 'Sends malformed JSON {bad to trigger a 500 error.',
    vulnerableServer: 'Returns full stack trace, DB version, and missing HSTS/CSP headers.',
    secureServer: 'Returns generic "Internal Server Error" + hardened security headers.',
    qaRuleOfThumb: 'Always check DevTools Response Headers and trigger one 400/500 error per feature.',
  },
  'qa-security-workflow-and-tools': {
    analogyTitle: 'Smoke Detectors vs. Human Inspectors',
    analogy:
      'Automated scanners (ZAP, npm audit) are smoke detectors—they catch missing headers and known CVEs. Human QA engineers are building inspectors—they catch IDOR and business logic flaws.',
    actorNormal: 'Runs functional tests only before release.',
    actorTampered: 'Adds 5-minute security smoke test (401, 403, bad input) + npm audit.',
    vulnerableServer: 'Security bugs slip silently into production.',
    secureServer: 'High-risk auth, IDOR, and dependency bugs caught before merge.',
    qaRuleOfThumb: 'Spend 5 minutes per ticket checking Auth (401), Ownership (403), and Input (400).',
  },
  'ceh-footprinting-osint-recon': {
    analogyTitle: 'Checking Public Maps Before Visiting',
    analogy:
      'Passive footprinting is like viewing a building on Google Maps and public city permits—you learn every entrance (subdomains) without ever stepping onto the property.',
    actorNormal: 'Only tests the main production URL (app.company.com).',
    actorTampered: 'Checks crt.sh & Google Dorks -> Discovers staging-api.company.com.',
    vulnerableServer: 'Staging server exposed publicly with default test credentials!',
    secureServer: 'Staging locked behind VPN/SSO and dangling CNAMEs removed.',
    qaRuleOfThumb: 'Always verify staging/dev subdomains are not publicly exposed.',
  },
  'ceh-scanning-enumeration-nmap-burp': {
    analogyTitle: 'Checking Which Doors Are Unlocked',
    analogy:
      'Port scanning (Nmap) and directory fuzzing (ffuf) check which doors and windows on a server are open—like accidentally leaving a Redis or Postgres port open to the internet.',
    actorNormal: 'Assumes only port 443 (HTTPS) is reachable.',
    actorTampered: 'Runs nmap -sS -sV or ffuf on authorized staging target.',
    vulnerableServer: 'Port 6379 (Redis) or /metrics endpoint exposed without auth!',
    secureServer: 'Firewall exposes only 443; internal ports restricted to VPC.',
    qaRuleOfThumb: 'Only scan authorized targets and lock Burp Scope before fuzzing.',
  },
  'graphql-websockets-oauth-bounty': {
    analogyTitle: 'Redirecting the Mail Forwarding Address',
    analogy:
      'An OAuth redirect_uri bug is like changing the return address on a passport delivery—the trusted provider mails the secret login code straight to the attacker’s domain.',
    actorNormal: 'OAuth redirects back to https://app.com/auth/callback?code=123.',
    actorTampered: 'Changes redirect_uri to https://app.com.evil.com.',
    vulnerableServer: 'Weak startsWith() check sends secret auth code to evil.com!',
    secureServer: 'Exact-match allowlist rejects untrusted callback URLs.',
    qaRuleOfThumb: 'Test GraphQL introspection, OAuth redirect_uri, and OAuth state parameter.',
  },
  'xxe-ssti-deserialization': {
    analogyTitle: 'Slipping a Calculator Formula into a Printed Label',
    analogy:
      'SSTI is like typing =7*7 into a shipping label and seeing "49" printed on the box—proving the server is executing your text as live code.',
    actorNormal: 'Invoice title: "March Services" -> PDF shows "March Services".',
    actorTampered: 'Invoice title: {{7*7}} -> Template engine evaluates math!',
    vulnerableServer: 'PDF prints "49" -> Server executes template expressions (RCE risk)!',
    secureServer: 'Passes user text strictly as a template variable -> Prints "{{7*7}}".',
    qaRuleOfThumb: 'Test {{7*7}} on any dynamic email, PDF, or server-rendered field.',
  },
  'race-conditions-and-2fa-bypass': {
    analogyTitle: 'Cashing One Check at Two Windows Simultaneously',
    analogy:
      'A race condition is like handing the same single-use coupon to two cashiers at the exact same millisecond—both check "is it unused?" -> Yes -> both apply the discount!',
    actorNormal: 'Submits single-use coupon once -> Gets $50 off.',
    actorTampered: 'Fires 10 identical POST /api/redeem requests in parallel.',
    vulnerableServer: 'Separate SELECT then UPDATE lets 5 requests succeed -> $250 off!',
    secureServer: 'Atomic DB lock (UPDATE ... WHERE used = false) -> Only 1 succeeds.',
    qaRuleOfThumb: 'Test parallel requests on coupons, wallets, invites, and 2FA/OTP limits.',
  },
  'bug-bounty-reporting-cvss-ceh-ethics': {
    analogyTitle: 'Reporting a Broken Lock Without Entering the House',
    analogy:
      'Ethical security testing proves a lock is broken using your own test key—never by walking inside to read other people’s private mail.',
    actorNormal: 'Finds a bug and writes vague "IDOR exists on API".',
    actorTampered: 'Creates 2 test accounts, exports clean cURL PoC, scores CVSS v3.1.',
    vulnerableServer: 'Vague reports get closed as Informative / Need More Info.',
    secureServer: 'Clear Title + cURL PoC + Impact + Fix gets triaged and rewarded fast.',
    qaRuleOfThumb: 'Always stay in-scope, use only your own test accounts, and include a cURL PoC.',
  },
};

export interface LabGuideInfo {
  analogy: string;
  missions: [string, string, string];
  hint: string;
  whatToWatch: string;
}

export const LAB_GUIDES: Record<PlaygroundLabId, LabGuideInfo> = {
  sqli: {
    analogy:
      'Like writing "Alex OR let everyone in" in a Name box and the database reads it as an instruction instead of text.',
    missions: [
      'Click "Send POST /api/login" with normal credentials to see a standard query.',
      'Click "Try: \' OR \'1\'=\'1" in Vulnerable Mode and watch the SQL query change live.',
      'Switch to Secure Mode and replay the exact same payload to see $1 parameterization block it.',
    ],
    hint: "Use ' OR '1'='1 or admin'-- in the Email field while in Vulnerable Mode.",
    whatToWatch: 'Watch how the single quote breaks out of the SQL string in the Live SQL Inspector.',
  },
  xss: {
    analogy:
      'Like sticking a disguised JavaScript command onto a public comment wall that runs automatically in every visitor’s browser.',
    missions: [
      'Submit a normal comment to see plain text rendering.',
      'Click the <img onerror> quick button and post it in Vulnerable Mode.',
      'Toggle Secure Mode to see how HTML escaping neutralizes the tag into safe text.',
    ],
    hint: 'Submit <img src=x onerror=alert(1)> or "><svg onload=alert(1)> in Vulnerable Mode.',
    whatToWatch: 'Notice why <img onerror> works even when <script> tags are ignored by innerHTML.',
  },
  idor: {
    analogy:
      'Like using your Room 1042 keycard to open Room 1041 because the lock never checked who owns the room.',
    missions: [
      'Send GET /api/v1/invoices/1042 (your own invoice) to see the baseline response.',
      'Change the ID in the URL bar to 1041 or 1001 and click Send Request.',
      'Toggle Secure Mode and repeat to verify the server returns 403 Forbidden.',
    ],
    hint: 'Click the "1041" or "1001" quick ID button and hit Send Request in Vulnerable Mode.',
    whatToWatch: 'Look at ownerId vs. your logged-in User #1042 in the JSON response.',
  },
  jwt: {
    analogy:
      'Like crossing out "Guest" on a paper wristband and writing "VIP" when the bouncer never checks the security stamp.',
    missions: [
      'Click "Send GET /api/admin" with default role="user" -> expect 403.',
      'Change Payload Role to "admin" (or Header Algorithm to "none") and test again.',
      'Switch to Secure Mode to see jwt.verify() reject the forged signature.',
    ],
    hint: 'Change Payload Role to "admin" in Vulnerable Mode, then click Send GET /api/admin.',
    whatToWatch: 'Notice how the Base64 token updates live as you change Header/Payload claims.',
  },
  headers: {
    analogy:
      'Like locking every window and deadbolt in your browser so clickjackers and malicious sites cannot hijack your UI.',
    missions: [
      'Review the 5 live audit warnings at 0/100.',
      'Enable each security header one by one and see which attack disappears.',
      'Reach 100/100 to complete the hardening lab.',
    ],
    hint: 'Toggle all 5 response headers/CORS policies on the left panel.',
    whatToWatch: 'Notice how each header defends against a completely different browser attack.',
  },
  logic: {
    analogy:
      'Like sticking a $0.01 price tag onto a $99 item and having the checkout register blindly trust your sticker.',
    missions: [
      'Submit the normal $99 x 1 checkout first.',
      'Change unitPrice to 0.01 (or quantity to -5) and submit in Vulnerable Mode.',
      'Switch to Secure Mode to see server-side DB price lookup override your tampered value.',
    ],
    hint: 'Set unitPrice to 0.01 or quantity to -2 in Vulnerable Mode.',
    whatToWatch: 'Never trust prices, totals, or discounts sent from the browser.',
  },
  ssrf: {
    analogy:
      'Like asking a hotel employee with a master key to fetch private files from the back office and hand them to you.',
    missions: [
      'Fetch the normal https://cdn.example.com/avatar.png URL first.',
      'Click "AWS Metadata" or "Path Traversal" and fetch in Vulnerable Mode.',
      'Switch to Secure Mode to see private IP & traversal blocking in action.',
    ],
    hint: 'Try http://169.254.169.254/latest/meta-data/ or http://127.0.0.1:8080/admin.',
    whatToWatch: 'See how cloud metadata endpoints leak temporary IAM credentials when SSRF exists.',
  },
  otp: {
    analogy:
      'Like trying every combination on a 4-digit padlock without anyone ever stopping you after 3 wrong tries.',
    missions: [
      'Click "Fire Intruder Burst" in Vulnerable Mode and watch OTP 0482 succeed.',
      'Switch to Secure Mode and fire the exact same burst.',
      'Observe how attempts 4+ immediately return 429 Too Many Requests.',
    ],
    hint: 'Simply click "Fire Intruder Burst (0478–0483)" in Vulnerable Mode.',
    whatToWatch: 'A 4-digit OTP only has 10,000 possibilities—without rate limiting, it falls in seconds.',
  },
  csrf: {
    analogy:
      'Like signing a disguised form that secretly mails a change-of-address request to your bank using your active session.',
    missions: [
      'Inspect the victim’s active session cookie (SameSite=None in Vulnerable Mode).',
      'Click the trap button on the Attacker Page to hijack the victim’s email.',
      'Toggle Secure Mode and click again to see SameSite=Strict + CSRF token block it.',
    ],
    hint: 'Click "Claim Free Gift Card" in Vulnerable Mode to watch the victim’s email change.',
    whatToWatch: 'Browsers attach cookies automatically on cross-site form posts unless SameSite/CSRF tokens stop it.',
  },
};
