export const heroBadges = [
  "Test Coverage",
  "Automation Active",
  "CI Pipeline Running",
  "API Tests Passing",
];

export const profileHighlights = [
  "15+ Years Experience",
  "Automation Expert",
  "Mobile + API Testing",
  "CI/CD Integration",
];

export const metrics = [
  { label: "Years Experience", value: 15, suffix: "+" },
  { label: "Regression Reduction", value: 60, suffix: "%" },
  { label: "Test Cases Scaled", value: 1000, suffix: "+" },
  { label: "Release Streams Supported", value: 12, suffix: "+" },
];

export const automationCards = [
  {
    title: "Mobile Automation Framework",
    stack: ["C#", "SpecFlow", "Appium"],
    coverage: "iOS + Android coverage with shared abstractions across UI and API flows.",
    layers: ["UI Journeys", "API Hooks", "Device Matrix"],
    impact: [
      "Reduced regression time by 60%",
      "Expanded reusable coverage across critical mobile journeys",
    ],
    code: [
      "Scenario: Pair lock through BLE handshake",
      'Given the app is connected to "QA-Lock-12"',
      'When the installer provisions a guest key',
      "Then the access event is persisted in cloud audit logs",
    ],
    log: ["Running regression suite...", "124 tests passed", "0 failed"],
  },
  {
    title: "Regression Optimization",
    stack: ["TestRail", "C#", "Pipeline Analytics"],
    coverage: "Converted high-friction manual regression into risk-based automated packs.",
    layers: ["Suite Prioritization", "Parallel Execution", "Failure Triage"],
    impact: [
      "Cut release validation from two weeks to 3-4 days",
      "Surfaced flaky paths early with smarter signal grouping",
    ],
    code: [
      "pack.run(priority: 'release-blocker')",
      "pack.shard(concurrency: 6)",
      "pack.retryFailures(maxRetries: 1)",
      "pack.publishSummary(channel: 'qa-release')",
    ],
    log: ["Optimizing regression order...", "24 suites selected", "ETA reduced by 38h"],
  },
  {
    title: "CI/CD Integration",
    stack: ["Azure DevOps", "Jenkins", "Git"],
    coverage: "Connected validation gates directly into release pipelines and branch workflows.",
    layers: ["Build Verification", "Nightly Runs", "Artifact Reporting"],
    impact: [
      "Made pipeline health visible before release handoff",
      "Stabilized monthly release cadence with automated evidence",
    ],
    code: [
      "trigger:",
      "  branches: [main, release/*]",
      "steps:",
      "  - run: qa:smoke && qa:api && qa:publish",
    ],
    log: ["CI pipeline running...", "Smoke checks green", "Evidence package uploaded"],
  },
  {
    title: "API Testing Framework",
    stack: ["Postman", "REST Assured", "SQL"],
    coverage: "Validated contracts, auth flows, and downstream data integrity across services.",
    layers: ["Schema Validation", "Data Assertions", "Negative Testing"],
    impact: [
      "Improved defect detection before UI surfaced regressions",
      "Created dependable API coverage for fast pre-release checks",
    ],
    code: [
      "expect(response.status).toBe(200)",
      "expect(body.userId).toMatch(UUID)",
      "expect(body.permissions).toContain('unlock:write')",
      "expect(db.audit_events.count).toBeGreaterThan(0)",
    ],
    log: ["Running API validation...", "42 collections passed", "Contract drift: none"],
  },
  {
    title: "Smart Lock System Testing",
    stack: ["Hardware QA", "Bluetooth", "Cloud Validation"],
    coverage: "Tested end-to-end lock behavior spanning device firmware, mobile apps, and cloud sync.",
    layers: ["Firmware Interop", "Connectivity", "Event Sync"],
    impact: [
      "Strengthened release confidence in hybrid hardware-software flows",
      "Improved traceability across real-world field scenarios",
    ],
    code: [
      "lock.connect()",
      "lock.issueTemporaryCredential(duration: 24h)",
      "assert cloud.events.latest.type == 'credential_created'",
      "assert mobile.timeline.includes('Access granted')",
    ],
    log: ["Device handshake active...", "Cloud sync confirmed", "End-to-end flow PASSED"],
  },
];

export const experience = [
  {
    company: "Allegion PLC",
    role: "Senior Software Test Engineer",
    period: "Recent Experience",
    problem:
      "Complex connected-access platform spanning mobile apps, hardware devices, and cloud services needed dependable regression coverage and release confidence.",
    solution:
      "Built mobile automation frameworks, strengthened API validation, and wired test evidence into CI/CD flows to make quality visible across every release.",
    impact: [
      "60% faster regression cycles",
      "More stable monthly releases",
      "Earlier defect detection across integrated systems",
    ],
  },
  {
    company: "Enterprise Product Teams",
    role: "QA Automation Lead",
    period: "Multi-product Delivery",
    problem:
      "Manual-heavy validation slowed releases and made it harder for teams to trust changes across expanding platforms.",
    solution:
      "Introduced scalable automation patterns, reusable test assets, and structured defect triage for faster engineering feedback loops.",
    impact: [
      "Reduced execution overhead for repeated releases",
      "Improved transparency between QA, developers, and stakeholders",
      "Raised automation maturity across teams",
    ],
  },
  {
    company: "Cross-functional Delivery Environments",
    role: "Senior QA Engineer",
    period: "15+ Years of Practice",
    problem:
      "Products evolved faster than legacy QA methods, creating pressure on reliability, coverage, and release coordination.",
    solution:
      "Balanced automation, exploratory testing, and system-level validation to align quality strategy with product risk.",
    impact: [
      "Supported multiple release streams with confidence",
      "Created resilient validation processes that scaled with product complexity",
      "Turned QA into a strategic engineering partner",
    ],
  },
];

export const skillGroups = [
  {
    title: "Automation",
    items: ["Appium", "Selenium", "SpecFlow", "C#", "Framework Design"],
  },
  {
    title: "API Testing",
    items: ["REST", "Postman", "Contract Validation", "SQL Assertions", "Auth Flows"],
  },
  {
    title: "Mobile Testing",
    items: ["iOS", "Android", "Device Labs", "Bluetooth Flows", "Release Validation"],
  },
  {
    title: "Tools",
    items: ["Azure DevOps", "Jenkins", "Git", "TestRail", "CI Evidence"],
  },
  {
    title: "Languages",
    items: ["C#", "Java", "SQL", "JavaScript", "Bash"],
  },
];

export const projects = [
  {
    title: "Release Readiness Acceleration",
    problem:
      "Regression cycles were taking up to two weeks, slowing release decisions and increasing manual coordination.",
    approach:
      "Reorganized test assets into prioritized automation layers and connected reporting into pipeline checkpoints.",
    tools: ["C#", "SpecFlow", "Azure DevOps", "TestRail"],
    result: "Reduced regression cycle to 3-4 days while improving release visibility.",
  },
  {
    title: "API Confidence Layer",
    problem:
      "Critical backend issues surfaced late because UI validation alone could not isolate contract and data failures quickly enough.",
    approach:
      "Built a reusable API validation layer with status, schema, auth, and persistence checks tied to release gates.",
    tools: ["Postman", "SQL", "REST Validation", "CI Pipelines"],
    result: "Improved defect discovery earlier in the lifecycle and accelerated root-cause analysis.",
  },
  {
    title: "Connected Lock Quality Program",
    problem:
      "Real-world smart lock journeys crossed firmware, mobile, and cloud boundaries, creating fragmented test coverage.",
    approach:
      "Designed end-to-end scenarios that validated physical device behavior, mobile UX, and cloud event integrity together.",
    tools: ["Hardware QA", "Bluetooth", "Appium", "Cloud Event Validation"],
    result: "Increased confidence for integrated releases in hybrid hardware-software environments.",
  },
];

export const terminalSignals = [
  {
    label: "API Validation",
    state: "PASSED",
    detail: "Auth, payload, and schema checks validated.",
  },
  {
    label: "Regression Suite",
    state: "RUNNING",
    detail: "Parallel mobile suite executing on release branch.",
  },
  {
    label: "Automation Status",
    state: "AUTOMATED",
    detail: "Reusable coverage wired into CI/CD evidence flow.",
  },
];

export const contact = {
  email: "veranika.nika.qa@example.com",
  phone: "+1 (000) 000-0000",
  linkedin: "linkedin.com/in/nika-aliaksandrava",
};
