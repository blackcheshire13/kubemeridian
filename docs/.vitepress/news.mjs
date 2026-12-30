// Short dated updates on ICE and deusex, newest first. Each entry is checked against the
// repositories before it goes in, and says "tested" wherever it is not live; plans
// live in ice/roadmap.md.
// `body` is trusted HTML written here (inline <code> and <a> only).

/** @typedef {{ date: string, product: 'ice' | 'deusex', status?: 'live' | 'tested', title: string, body: string }} NewsItem */

/** @type {NewsItem[]} */
export const NEWS = [
  {
    date: '2026-12-30',
    product: 'ice',
    title: 'The ICE roadmap is public',
    body: 'The order of work: modules, then the language model, then industry extensions. The first public release runs beside it: the agent alone, under Apache-2.0. <a href="/ice/roadmap">The roadmap</a> shows what is done and what is left in each stage, without dates.',
  },
  {
    date: '2026-12-30',
    product: 'ice',
    status: 'tested',
    title: 'The language model may approve a temporary response, within limits',
    body: 'In the autonomous mode the model may approve one temporary response that ICE has already proposed. You set which environments it covers and how many actions it may approve in a period; zero gives a rehearsal. The operator checks each answer again without the model, and the result is still a pull request. <code>ice autonomous stop</code> ends the mode and revokes what the model approved but nobody has merged. The mode is off by default.',
  },
  {
    date: '2026-12-28',
    product: 'ice',
    status: 'live',
    title: '31 capabilities live, 193 tested',
    body: 'On 13 November it was 16 and 71. Among those seen on a running installation since then: scheduled scans inside the cluster, findings mapped to clauses of PCI DSS, ISO/IEC 27001 and SOC 2, Alertmanager alerts as signals, a check that a decoy is still in place, signal suppression, and build provenance with an SBOM for ICE\'s own images.',
  },
  {
    date: '2026-12-26',
    product: 'ice',
    status: 'tested',
    title: 'A module catalogue that says what a project is missing',
    body: 'The catalogue has 88 entries: scanners, sensors, policy engines, logs, the edge and others. ICE compares them with what the project runs and what it has measured, and recommends what to add, with the reason. The console, the API and MCP give the same answer.',
  },
  {
    date: '2026-12-25',
    product: 'ice',
    status: 'live',
    title: 'Security events go to your SIEM',
    body: 'Scans, regressions, detections and audit journal entries leave ICE as CloudEvents, to a signed webhook and to an OpenTelemetry collector. Both receivers get the same bytes, checked against one published schema.',
  },
  {
    date: '2026-12-11',
    product: 'ice',
    status: 'tested',
    title: 'The install wizard opens in the browser',
    body: '<code>ice install --ui</code> asks the same questions as the terminal wizard, shows the plan and installs only what you confirm.',
  },
  {
    date: '2026-12-11',
    product: 'ice',
    status: 'tested',
    title: 'A hit on a decoy isolates the workload it names',
    body: 'ICE prepares one NetworkPolicy that cuts the workload off, incoming and outgoing traffic, for 24 hours by default and 7 days at most. It arrives as a pull request.',
  },
  {
    date: '2026-12-08',
    product: 'ice',
    status: 'tested',
    title: 'Triage decisions leave as a signed OpenVEX document',
    body: 'When your team accepts a vulnerability with a reason, ICE can export that decision as OpenVEX and sign it. <code>ice vex verify</code> checks the signature offline. A decision that has expired stays out of the document.',
  },
  {
    date: '2026-12-05',
    product: 'ice',
    status: 'tested',
    title: 'A weekly fix plan and a monthly report',
    body: 'The weekly plan groups open findings by the fix that closes them, ten actions at most, and says what share of critical findings they close. The monthly report is a PDF of one or two pages for management, with the median time to fix. Neither uses a language model.',
  },
  {
    date: '2026-12-01',
    product: 'ice',
    status: 'live',
    title: 'The first industry extension: a Canton validator node',
    body: 'It checks what a general scanner does not know about: whether the admin APIs are closed, whether the databases have a fresh backup and a tested restore, whether the Splice version is supported. The extension now has 11 requirements.',
  },
  {
    date: '2026-11-29',
    product: 'ice',
    status: 'tested',
    title: 'ICE reads your code, not only images',
    body: 'Static analysis with opengrep runs beside the image scanner, with rules of our own for TypeScript, Go and Python; there are 15 of them now. Findings land in the same queue.',
  },
  {
    date: '2026-11-13',
    product: 'ice',
    status: 'tested',
    title: 'The install wizard works in the terminal',
    body: '<code>ice doctor</code> runs 29 read-only checks: what the cluster already has and what ICE would miss without it. <code>ice install</code> asks, for each piece, whether to use yours, install it or skip it, shows the plan and applies it with Helm; running it again reconciles. It can install PostgreSQL (CloudNativePG), Keycloak, TLS with cert-manager and Let\'s Encrypt, and an Envoy Gateway ingress. Access is added by command — a GitHub App, a deploy key or a GitLab group token — and checked with a live call before it is saved; the operator then opens pull requests as the GitHub App instead of with a personal token. All of this passes tests and has not yet been run on a live cluster. Still planned: the browser version, a GitOps mode that opens a pull request instead of installing, and secrets and a runtime sensor in the baseline.',
  },
  {
    date: '2026-11-06',
    product: 'ice',
    status: 'tested',
    title: 'Findings ranked by evidence of exploitation',
    body: "The API now orders findings by how likely they are to be exploited: an entry in CISA's Known Exploited Vulnerabilities catalogue first, then the EPSS score, then whether a fix exists, then severity and how critical the workload is. Criticality is a four-tier profile setting; by default a critical workload counts twice as much as a medium one for the same signal. Priority labels in the console are still to come.",
  },
  {
    date: '2026-11-06',
    product: 'ice',
    status: 'tested',
    title: 'Runtime detectors become code',
    body: 'A new runtime detector has to ship with its MITRE ATT&amp;CK techniques, a version, and test events that must and must not trigger it, or CI rejects it. 8 of the 25 existing detectors already comply; the list of exceptions is only allowed to shrink. The PDF report now prints an ATT&amp;CK coverage matrix.',
  },
  {
    date: '2026-11-05',
    product: 'ice',
    title: 'ICE gets its own GitHub organization and module path',
    body: 'ICE now lives in a dedicated organization, devopstech-net, and its Go module is <code>devopstech.net/ice</code>. Every merge to main publishes the operator, API and console images to <code>ghcr.io/devopstech-net</code>, tagged by commit. The source stays private until the Apache-2.0 release, and there are no versioned releases yet. Since December the API, operator and scanner images need access too; pilot teams get it.',
  },
  {
    date: '2026-11-02',
    product: 'ice',
    status: 'tested',
    title: 'Sign-in without an existing SSO',
    body: 'The console no longer needs an identity provider you already run. An optional bundled Keycloak gives a fresh install a login: a mandatory one-time password for local users, and sign-in with Google, Microsoft or GitHub, where GitHub accounts are matched by their immutable ID rather than by email. Not yet observed on a live cluster.',
  },
  {
    date: '2026-10-29',
    product: 'ice',
    status: 'live',
    title: 'Three more capabilities live: 13 live, 66 tested',
    body: 'Three capabilities were seen working on the live test cluster and moved from tested to live, each with a dated evidence mark: scanning the images a profile declares, without cluster access (19 October); a findings queue split into vulnerabilities, misconfigurations and secrets, with rule, resource and line (27 October); and the age of each CVE database shown next to the findings, flagged past 48 hours (29 October).',
  },
  {
    date: '2026-10-25',
    product: 'deusex',
    title: 'deusex prices its own work',
    body: "The loop now writes a token cost per merged pull request into its daily summary and warns when a plan's monthly pace passes 90% — so far only for the workers whose session logs it can read. A measurement the same week: 82–90% of a worker's time goes to running the test suite and 7–14% to the model, so the next change is targeted tests while iterating and the full suite once before commit.",
  },
];

/** Anchor id for an entry on /news/. @param {NewsItem} item */
export function newsId(item) {
  return `${item.date}-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}
