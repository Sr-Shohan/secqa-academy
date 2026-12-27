export type BurpScreenshotType =
  | 'proxy-setup'
  | 'intercept'
  | 'scope'
  | 'repeater'
  | 'intruder'
  | 'decoder'
  | 'workflow';

export interface BurpSection {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  shortcut?: string;
  screenshotType: BurpScreenshotType;
  screenshotCaption: string;
  whyItMatters: string;
  steps: Array<{
    step: string;
    detail: string;
  }>;
  realExample: {
    scenario: string;
    request: string;
    response: string;
    takeaway: string;
  };
  proTips: string[];
}

export const BURP_SECTIONS: BurpSection[] = [
  {
    id: 1,
    slug: 'proxy-and-certificate-setup',
    title: '1. Proxy Listener & CA Certificate Setup',
    subtitle: 'Connect your browser to Burp Suite cleanly so you can inspect HTTPS traffic without certificate errors.',
    shortcut: 'Proxy -> Proxy Settings',
    screenshotType: 'proxy-setup',
    screenshotCaption: 'Burp Proxy listener on 127.0.0.1:8080 with the built-in Chromium browser.',
    whyItMatters:
      'Burp Suite acts as a Man-in-the-Middle (MITM) proxy between your browser and the web server. Without trusting Burp’s CA certificate, HTTPS sites will block connections.',
    steps: [
      {
        step: 'Step 1: Launch Burp Suite Community & Create Temporary Project',
        detail:
          'Open Burp Suite -> choose "Temporary project in memory" -> click Next -> "Use Burp defaults" -> Start Burp.',
      },
      {
        step: 'Step 2: Verify the Proxy Listener (127.0.0.1:8080)',
        detail:
          'Go to Proxy -> Proxy Settings. Confirm 127.0.0.1:8080 is checked and Running.',
      },
      {
        step: 'Step 3: Use Burp’s Built-In Browser (Fastest for QA)',
        detail:
          'Click Proxy -> Intercept -> "Open browser". Burp launches a pre-configured Chromium browser that already routes through 127.0.0.1:8080 and trusts Burp’s SSL certificate!',
      },
      {
        step: 'Step 4: (Optional) Configure Chrome/Firefox with FoxyProxy',
        detail:
          'If using your own browser, set FoxyProxy to 127.0.0.1:8080, visit http://burpsuite, download the CA Certificate (cacert.der), and import it into Settings -> Privacy & Security -> Certificates -> Authorities.',
      },
    ],
    realExample: {
      scenario: 'Verify HTTPS traffic is being decrypted cleanly on your staging app.',
      request: `GET /api/health HTTP/1.1
Host: staging.yourapp.com
User-Agent: Mozilla/5.0 (Burp Chromium)
Accept: application/json`,
      response: `HTTP/1.1 200 OK
Content-Type: application/json

{ "status": "ok", "version": "2.4.1" }`,
      takeaway:
        'If you see readable JSON in Proxy -> HTTP history for an HTTPS site, your TLS interception is working properly.',
    },
    proTips: [
      'Use Burp’s built-in "Open browser" for 90% of QA/Bounty work—it keeps your personal browser extensions and bookmarks completely separate.',
      'Never install Burp’s CA certificate on a shared work profile you do not control.',
    ],
  },
  {
    id: 2,
    slug: 'proxy-intercept-and-http-history',
    title: '2. Proxy Intercept & HTTP History',
    subtitle: 'Pause live requests in mid-air, tamper with hidden fields, and review every API call your app makes.',
    shortcut: 'Ctrl + F (Forward) | Proxy -> HTTP history',
    screenshotType: 'intercept',
    screenshotCaption: 'Intercepting a live POST /api/profile request and modifying the hidden "role" parameter before forwarding.',
    whyItMatters:
      'Frontend UIs hide fields, disable buttons, and enforce client-side validation. Proxy Intercept lets you edit the raw HTTP request after clicking Submit—proving whether the backend actually enforces security.',
    steps: [
      {
        step: 'Step 1: Keep Intercept OFF While Browsing Normally',
        detail:
          'Set "Intercept is off" while logging in and navigating to the feature you want to test. All requests are still recorded in Proxy -> HTTP history.',
      },
      {
        step: 'Step 2: Turn Intercept ON Right Before Submitting',
        detail:
          'Click "Intercept is off" so it switches to "Intercept is on", then click Save / Submit / Checkout in your browser.',
      },
      {
        step: 'Step 3: Inspect & Edit the Paused Request',
        detail:
          'Modify JSON values, query parameters, or headers directly in the Intercept pane (e.g., change price: 99 to price: 1, or add "role": "admin").',
      },
      {
        step: 'Step 4: Click Forward (or Drop) and Turn Intercept OFF',
        detail:
          'Click "Forward" to send your tampered request to the server, then toggle "Intercept is off" so normal browsing resumes.',
      },
    ],
    realExample: {
      scenario: 'Testing Mass Assignment when updating a user profile.',
      request: `PATCH /api/v1/users/me HTTP/1.1
Host: staging.yourapp.com
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
Content-Type: application/json

{
  "fullName": "Alex QA",
  "role": "admin"
}`,
      response: `HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 1042,
  "fullName": "Alex QA",
  "role": "admin"
}`,
      takeaway:
        'The UI only had a "Full Name" input, but intercepting the request and adding "role": "admin" escalated privileges!',
    },
    proTips: [
      'In Proxy -> HTTP history, click the "Filter" bar and check "Hide CSS, images, and general binary content" so you only see HTML, JS, and API JSON calls.',
      'Enable "Intercept -> Action -> Do intercept -> Response to this request" to tamper with API responses (great for testing 2FA UI bypasses).',
    ],
  },
  {
    id: 3,
    slug: 'target-scope-and-site-map',
    title: '3. Target Scope & Site Map Filtering',
    subtitle: 'Lock your testing strictly to authorized domains and filter out noisy third-party traffic.',
    shortcut: 'Target -> Site map -> Add to scope',
    screenshotType: 'scope',
    screenshotCaption: 'Adding only your authorized target to Scope and enabling "Show only in-scope items" in HTTP history.',
    whyItMatters:
      'Modern web apps fire dozens of background requests to Google Analytics, Sentry, Stripe, and CDNs. Without Scope filtering, your HTTP history becomes unreadable—and in Bug Bounty, testing out-of-scope domains can get you banned.',
    steps: [
      {
        step: 'Step 1: Browse the Target App Briefly',
        detail:
          'Open the app in Burp’s browser so domains populate in Target -> Site map.',
      },
      {
        step: 'Step 2: Add Target Domain to Scope',
        detail:
          'Right-click your target host (e.g., https://staging.yourapp.com) in Target -> Site map and select "Add to scope".',
      },
      {
        step: 'Step 3: Filter Out-of-Scope Noise',
        detail:
          'When Burp asks "Stop sending out-of-scope items to history?", click Yes! Also click the Filter bar in HTTP history and check "Show only in-scope items".',
      },
      {
        step: 'Step 4: Exclude Dangerous Endpoints (Logout / Delete)',
        detail:
          'In Target -> Scope -> Exclude from scope, add /logout or /delete-account so automated tools never log you out mid-test.',
      },
    ],
    realExample: {
      scenario: 'Discovering an unlinked admin/debug endpoint inside the Site Map tree.',
      request: `GET /api/v1/internal/users-export HTTP/1.1
Host: staging.yourapp.com
Cookie: session=abc123`,
      response: `HTTP/1.1 200 OK
Content-Type: text/csv

id,email,role
1,ceo@yourapp.com,admin
2,qa@yourapp.com,user`,
      takeaway:
        'Burp’s Site Map automatically parses JavaScript files and links, revealing endpoints that are not visible in the UI navigation.',
    },
    proTips: [
      'Always double-check Target -> Scope before running any Intruder fuzzing or active checks on a Bug Bounty program.',
    ],
  },
  {
    id: 4,
    slug: 'burp-repeater-workflow',
    title: '4. Burp Repeater (Your #1 Testing Tool)',
    subtitle: 'Replay, tweak, and test any HTTP request unlimited times—perfect for IDOR, SQLi, XSS, and Auth testing.',
    shortcut: 'Ctrl + R (Send to Repeater) | Ctrl + Space (Send)',
    screenshotType: 'repeater',
    screenshotCaption: 'Using Burp Repeater to test an IDOR by changing /invoices/1042 to /invoices/1041 and comparing the response.',
    whyItMatters:
      'Repeater is where QA engineers and bug bounty hunters spend 80% of their time. Instead of re-filling forms in the browser, you tweak one character in the request, hit Send, and immediately see the server’s raw response.',
    steps: [
      {
        step: 'Step 1: Send Request to Repeater',
        detail:
          'In Proxy -> HTTP history, find an interesting API call, right-click it, and click "Send to Repeater" (or press Ctrl+R).',
      },
      {
        step: 'Step 2: Rename the Repeater Tab',
        detail:
          'Double-click the tab name ("1") and rename it to something clear like "IDOR Invoice" or "Login SQLi" so you stay organized.',
      },
      {
        step: 'Step 3: Test Auth & Ownership (IDOR)',
        detail:
          'First remove the Cookie / Authorization header and click Send (verify 401). Next, paste User B’s token into User A’s request and click Send (verify 403).',
      },
      {
        step: 'Step 4: Test Input Payloads (SQLi / XSS)',
        detail:
          'Replace parameter values with \' OR \'1\'=\'1 or <img src=x onerror=alert(1)> and inspect the raw HTML/JSON response on the right.',
      },
    ],
    realExample: {
      scenario: 'Testing Horizontal IDOR on an invoice download endpoint in Repeater.',
      request: `GET /api/v1/invoices/1041 HTTP/1.1
Host: staging.yourapp.com
Authorization: Bearer <USER_B_TOKEN>`,
      response: `HTTP/1.1 200 OK
Content-Type: application/json

{
  "invoiceId": 1041,
  "ownerEmail": "priya@customer.com",
  "total": "$2,450.00"
}`,
      takeaway:
        'Because User B’s token returned User A’s invoice (#1041) with 200 OK, you have a confirmed IDOR bug ready to report.',
    },
    proTips: [
      'Use "Follow redirection" in Repeater when testing 302 Open Redirects or OAuth callbacks.',
      'Right-click inside Repeater -> "Copy as curl command" to attach an exact reproducible PoC to your Jira ticket or Bug Bounty report.',
    ],
  },
  {
    id: 5,
    slug: 'burp-intruder-fuzzing',
    title: '5. Burp Intruder (Fuzzing & Rate-Limit Testing)',
    subtitle: 'Automate parameter fuzzing, directory discovery, and brute-force/rate-limit checks.',
    shortcut: 'Ctrl + I (Send to Intruder)',
    screenshotType: 'intruder',
    screenshotCaption: 'Intruder Sniper attack testing hidden API routes and spotting a 200 OK response by Status & Length.',
    whyItMatters:
      'Testing 100 endpoints or 50 OTP guesses manually in Repeater is slow. Intruder automates sending a list of payloads and highlights anomalies by HTTP Status Code and Response Length.',
    steps: [
      {
        step: 'Step 1: Send Request to Intruder',
        detail:
          'Right-click a request in HTTP history or Repeater -> "Send to Intruder" (Ctrl+I).',
      },
      {
        step: 'Step 2: Clear Positions & Mark §Target§',
        detail:
          'Click "Clear §" on the right, highlight only the value you want to fuzz (e.g., the OTP code or endpoint path), and click "Add §". Choose Attack type: Sniper.',
      },
      {
        step: 'Step 3: Load Payloads',
        detail:
          'Go to the Payloads tab -> Payload type: "Simple list" (for wordlists/SQLi probes) or "Numbers" (0000 to 9999 for OTP/IDs).',
      },
      {
        step: 'Step 4: Start Attack & Sort by Status / Length',
        detail:
          'Click "Start attack". Sort results by Status Code (look for 200 vs 403/404) or Length (a different response size often means a valid hit!).',
      },
    ],
    realExample: {
      scenario: 'Checking if a 4-digit OTP endpoint has rate limiting.',
      request: `POST /api/v1/auth/verify-otp HTTP/1.1
Host: staging.yourapp.com
Content-Type: application/json

{"email":"alex@yourapp.com","otp":"§0000§"}`,
      response: `Intruder Results:
Payload 0001 -> Status: 400 | Length: 184
Payload 0002 -> Status: 400 | Length: 184
...
Payload 0482 -> Status: 200 | Length: 512  <-- NO RATE LIMIT!`,
      takeaway:
        'If 50+ requests all return 400 instead of 429 Too Many Requests, rate limiting is missing and OTPs can be brute-forced.',
    },
    proTips: [
      'Burp Community Edition throttles Intruder speed—for high-speed directory fuzzing, pair Burp with ffuf or Turbo Intruder.',
      'Always check Bug Bounty program rules before running Intruder (some programs forbid automated brute-forcing).',
    ],
  },
  {
    id: 6,
    slug: 'burp-decoder-and-comparer',
    title: '6. Burp Decoder & Comparer',
    subtitle: 'Decode Base64/JWT/URL tokens instantly and diff responses to spot subtle blind vulnerabilities.',
    shortcut: 'Decoder | Comparer',
    screenshotType: 'decoder',
    screenshotCaption: 'Decoding a Base64 session token in Burp Decoder to inspect embedded userId and role claims.',
    whyItMatters:
      'Apps frequently encode tokens, IDs, and parameters in Base64, URL encoding, or Hex. Decoder lets you inspect and re-encode them in seconds, while Comparer highlights 1-byte differences in responses (crucial for account enumeration and blind SQLi).',
    steps: [
      {
        step: 'Step 1: Inspect Encoded Tokens with Decoder',
        detail:
          'Highlight any Base64 or URL-encoded string in Repeater -> right-click -> "Send to Decoder".',
      },
      {
        step: 'Step 2: Chain Decode / Encode Transformations',
        detail:
          'Click "Decode as -> Base64" (or URL). Edit the decoded JSON, then click "Encode as -> Base64" to test tampered tokens.',
      },
      {
        step: 'Step 3: Diff Two Responses with Comparer',
        detail:
          'Send Response A (valid email) and Response B (invalid email) to Comparer -> click "Words" or "Bytes" to spot subtle differences.',
      },
    ],
    realExample: {
      scenario: 'Decoding an opaque-looking cookie value.',
      request: `Cookie: user_prefs=eyJ1c2VySWQiOjEwNDIsInJvbGUiOiJ1c2VyIn0=`,
      response: `Decoded (Base64):
{"userId":1042,"role":"user"}`,
      takeaway:
        'What looked like a random token was actually unsigned Base64 JSON—easy to spot with Burp Decoder.',
    },
    proTips: [
      'Burp’s built-in "Inspector" panel on the right side of Repeater automatically decodes Base64, URL, and JWTs when you highlight text!',
    ],
  },
  {
    id: 7,
    slug: 'qa-burp-sprint-workflow',
    title: '7. Complete 5-Minute QA & Bounty Burp Workflow',
    subtitle: 'Put everything together into a repeatable checklist you can run on every sprint ticket or Bug Bounty target.',
    shortcut: 'End-to-End Playbook',
    screenshotType: 'workflow',
    screenshotCaption: 'The 5-step Burp Suite loop: Browse -> Scope -> Repeater (Auth/IDOR) -> Fuzz -> Report.',
    whyItMatters:
      'Consistency wins in both QA and Bug Bounty. Running this exact 5-minute Burp workflow on every new API endpoint catches critical bugs before release.',
    steps: [
      {
        step: 'Minute 1: Browse & Scope',
        detail:
          'Open Burp’s browser, use the new feature normally with Intercept OFF, add the domain to Target Scope, and filter HTTP history.',
      },
      {
        step: 'Minute 2: Unauthenticated & Cross-Account Check (Repeater)',
        detail:
          'Send the main API calls to Repeater. Strip the token -> expect 401. Swap in User B’s token -> expect 403/404 (no IDOR).',
      },
      {
        step: 'Minute 3: Parameter & Mass Assignment Check (Repeater)',
        detail:
          'Test negative numbers, unexpected types, quotes (\'), XSS (<img src=x onerror=alert(1)>), and extra fields like "role":"admin".',
      },
      {
        step: 'Minute 4: Check Headers & Response Leaks',
        detail:
          'Verify response does not leak passwordHash, stack traces, or reflect arbitrary Origin headers with Allow-Credentials: true.',
      },
      {
        step: 'Minute 5: Export PoC & File Clear Bug Report',
        detail:
          'Right-click the failing request in Repeater -> "Copy as curl command" and paste it with the response into Jira or your Bug Bounty report.',
      },
    ],
    realExample: {
      scenario: 'Exporting a clean cURL Proof of Concept from Burp Repeater.',
      request: `curl -i -s -k -X PATCH 'https://staging.yourapp.com/api/v1/users/me' \\
  -H 'Authorization: Bearer <TOKEN>' \\
  -H 'Content-Type: application/json' \\
  --data-binary '{"fullName":"Alex QA","role":"admin"}'`,
      response: `HTTP/1.1 200 OK
{"id":1042,"fullName":"Alex QA","role":"admin"}`,
      takeaway:
        'Developers can paste this single cURL command into their terminal to reproduce and verify the fix in 10 seconds.',
    },
    proTips: [
      'In Bug Bounty programs, add a custom header via Proxy -> Match and Replace (e.g. X-Bug-Bounty: HackerOne-YourHandle) so the target’s security team can distinguish your testing from malicious traffic.',
    ],
  },
];
