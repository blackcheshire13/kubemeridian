---
title: ICE — one system for your Kubernetes security tools
description: "ICE connects your scanners, sensors and policy tools, shows what each one covers and turns what it can fix into pull requests a person approves."
updated: 2026-12-30
---

# ICE: one system for your Kubernetes security tools

<p class="dt-lede">ICE connects the scanners, runtime sensors and policy tools you run, shows what each one
covers, and turns what it can fix into pull requests to your GitOps repository. A case closes only after
ICE measures the cluster again.</p>

<dl class="dt-glance">
  <div><dt>Who it's for</dt><dd>Teams of 5–50 engineers where one or two people run the infrastructure and nobody works on security full-time.</dd></div>
  <div><dt>What you get</dt><dd>One picture instead of a report from each tool, and a pull request with the fix instead of a list of problems.</dd></div>
  <div><dt>Where it stands</dt><dd>In development since July 2026; 31 of 230 capabilities have been seen on a live cluster. No external teams run it yet. Apache-2.0 at release.</dd></div>
</dl>

<p class="dt-strip"><span class="dt-s live"><strong>31</strong>&nbsp;live</span><span class="dt-s tested"><strong>193</strong>&nbsp;tested</span><span class="dt-s implemented"><strong>2</strong>&nbsp;implemented</span><span class="dt-s"><strong>4</strong>&nbsp;contract</span><span>capabilities as of 30 December 2026 · <a href="#status">what that means</a></span></p>

<p class="dt-next"><a href="/ice/how-it-works">How ICE works</a><a href="/ice/roadmap">Roadmap</a><a href="/ice/presentation">ICE in 14 slides</a><a href="/ice/design-partners">The free pilot</a></p>

## Scanners find problems; small teams have no one to fix them

A common path: the team connects scanners, the reports pile up, nobody has time to triage
them, and the CI gate is switched off to ship an urgent release. The scanners keep running;
nothing gets fixed.

ICE starts from the fix. A detector's signal enters ICE only if it answers three questions:

1. **What** is the action?
2. **Who** performs it?
3. **Why** are we sure?

A detector that cannot answer all three is rejected, and its pack shows the reason. ICE also
keeps "missing" apart from "broken": if you don't run a service mesh, ICE says so — it does
not report your mesh as insecure.

ICE works across managed Kubernetes, bare-metal Kubernetes and plain servers.

## Four parts

- **Core** — receives data from the modules, scores risk per service, user or address, decides what to do
  and who has to confirm it.
- **Agents** — collect facts where your project runs: an agent in the cluster, scan jobs in the cluster
  and in CI.
- **Modules** — the outside systems ICE works with: scanners, sensors, policy engines, logs, metrics, a CDN,
  a chat, a language model. Each can be replaced.
- **Extensions** — detectors and requirements for one industry. The first two are for Canton validator
  nodes and iGaming payments.

One YAML profile describes a project: what runs where, which modules it uses and what matters most.

## How a case closes

<div class="dt-figure ice"><IceLoop /></div>

**Merged is not deployed, and deployed is not fixed.** A case moves through fixed states. The
last two are set by a measurement, not by anyone's word:

<Flow accent="var(--dt-ice)" :steps="[
  { label: 'open', who: 'machine', note: 'a requirement is unmet' },
  { label: 'proposed', who: 'machine', note: 'rendered change + digest' },
  { label: 'approved', who: 'human', note: 'in the console' },
  { label: 'delivered', who: 'machine', note: 'pull request opened' },
  { label: 'merged', who: 'human', note: 'your review, your repo' },
  { label: 'deployed', who: 'measure', note: 'Argo CD Synced on the merge revision' },
  { label: 'verified', who: 'measure', note: 'a measurement newer than the merge' },
]" :exits="['rejected — stays on record', 'drift — the case reopens', 'not measured since the merge — not verified']" />

Before a change is applied, ICE renders it again. If the digest no longer matches what the
person approved, the action fails instead of shipping a change nobody reviewed.

## What it looks like

<p class="dt-shots-note">The real ICE console with <strong>fictional data</strong> for a made-up company, acme-corp.
<a class="dt-ext" href="https://demo.devopstech.net" target="_blank" rel="noopener">Open the demo console</a> and click through it yourself.</p>

<figure class="dt-shot">
  <a class="dt-light-only" href="/screenshots/ice/action-approval.png"><picture><source type="image/webp" srcset="/screenshots/ice/action-approval.webp"><img src="/screenshots/ice/action-approval.png" width="1440" height="836" loading="lazy" alt="ICE console, Actions: a fix for a failed requirement awaiting approval, with the evidence, the rendered Namespace manifest and the predicted effect; Approve opens a pull request."></picture></a><a class="dt-dark-only" href="/screenshots/ice/action-approval-dark.png"><picture><source type="image/webp" srcset="/screenshots/ice/action-approval-dark.webp"><img src="/screenshots/ice/action-approval-dark.png" width="1440" height="836" loading="lazy" alt="ICE console, Actions: a fix for a failed requirement awaiting approval, with the evidence, the rendered Namespace manifest and the predicted effect; Approve opens a pull request. Dark theme."></picture></a>
  <figcaption><strong>Approve a change, not a description.</strong> The console shows the evidence, the rendered manifest and what merging it does. Approving opens a pull request; ICE does not write to your workloads.</figcaption>
</figure>

<figure class="dt-shot">
  <a class="dt-light-only" href="/screenshots/ice/requirements.png"><picture><source type="image/webp" srcset="/screenshots/ice/requirements.webp"><img src="/screenshots/ice/requirements.png" width="1440" height="946" loading="lazy" alt="ICE console, Requirements: 69% met, with counts of met, unmet, not checked, waived and not applicable requirements; one fix is merged but not verified, another is proposed."></picture></a><a class="dt-dark-only" href="/screenshots/ice/requirements-dark.png"><picture><source type="image/webp" srcset="/screenshots/ice/requirements-dark.webp"><img src="/screenshots/ice/requirements-dark.png" width="1440" height="946" loading="lazy" alt="ICE console, Requirements: 69% met, with counts of met, unmet, not checked, waived and not applicable requirements; one fix is merged but not verified, another is proposed. Dark theme."></picture></a>
  <figcaption><strong>Merged is not fixed.</strong> A requirement whose fix is merged stays <em>merged, not verified</em> until it is measured again. Not checked counts against the score; not applicable is left out of it.</figcaption>
</figure>

<figure class="dt-shot">
  <a class="dt-light-only" href="/screenshots/ice/modules.png"><picture><source type="image/webp" srcset="/screenshots/ice/modules.webp"><img src="/screenshots/ice/modules.png" width="1440" height="900" loading="lazy" alt="ICE console, Modules: 5 of 16 slots active; a table lists each slot with the selected tool, its status, the reason for the status and the evidence."></picture></a><a class="dt-dark-only" href="/screenshots/ice/modules-dark.png"><picture><source type="image/webp" srcset="/screenshots/ice/modules-dark.webp"><img src="/screenshots/ice/modules-dark.png" width="1440" height="900" loading="lazy" alt="ICE console, Modules: 5 of 16 slots active; a table lists each slot with the selected tool, its status, the reason for the status and the evidence. Dark theme."></picture></a>
  <figcaption><strong>A module counts as active only with a dated observation.</strong> Each slot shows the selected tool, its status and the reason. A module that is declared but not seen working is not counted.</figcaption>
</figure>

## Guarantees held by code, not by promises

- **ICE cannot change your workloads directly.** Every change to them is a pull request you merge.
  The operator can write only ICE's own resources and its alert rules; tests check its rights
  against a real kube-apiserver authorizer — no `pods/exec`, no impersonation, no listing of secrets.
- **"Not measured" is never shown as "clean".** A verdict older than its cadence drops to
  `Unknown`, which counts as unmet; a failed source reports *unmeasured*.
- **A rule whose alert cannot be delivered is not loaded**, and the pack's status says why.
- **One alert does not trigger a response.** A runtime response needs three *different*
  detectors to agree, and only for assets you marked as crown jewels; acting on a client IP
  needs the "client IP is trusted" precondition measured as met.
- **The model works inside limits.** By default it only explains and suggests. In the autonomous mode,
  off by default, it may approve one temporary response ICE has already proposed, within a budget you
  set; a stop command returns every decision to a person. The model never edits rules or thresholds,
  and the masking of personal data before each call cannot be switched off.
- **An AI assistant cannot approve a change.** The MCP interface is off by default, marks every answer
  as untrusted data and has no tool that approves or applies anything.
- **Responses change only the estate ICE protects.** Each response type names what it
  changes — your edge config, your telemetry or your workloads — and a test fails on any
  other target. There is no counter-attack.
- **Nothing is tailored to the clusters ICE is tested on.** A CI gate keeps their names out
  of the product, and portability is checked against a fictional company.

[How each guarantee is enforced →](/ice/how-it-works)

## Works with the stack you already run

ICE does not replace your detection or policy tools. It takes their output, decides what to
do with it and checks whether the fix worked.

<div class="dt-stack integrations">

| Your tool | What ICE does with it | Status |
| --- | --- | --- |
| Trivy, Grype | scheduled image scans, in the cluster or in CI, with a delta to the accepted baseline; SBOMs from Trivy | <span class="dt-s live">live</span> |
| Falco, Tetragon | receives syscall events as runtime signals; 8 detectors | <span class="dt-s live">live (Falco)</span> |
| Alertmanager | turns an alert into a signal about a service | <span class="dt-s live">live</span> |
| GitHub | opens a pull request with the fix after approval in the console | <span class="dt-s live">live</span> |
| SIEM, OpenTelemetry | sends security events to a signed webhook or a collector | <span class="dt-s live">live</span> |
| Vault | checks that a decoy key is still in place | <span class="dt-s live">live</span> |
| MCP clients | let an AI assistant read findings, posture, modules and actions; off by default | <span class="dt-s live">live</span> |
| opengrep | finds insecure code with 15 own rules for TypeScript, Go and Python | <span class="dt-s tested">tested</span> |
| Prometheus, Loki | your Prometheus and Loki evaluate the detectors; ICE delivers the rules and explains each one it did not deliver | <span class="dt-s tested">tested</span> |
| Kyverno, OPA Gatekeeper | reads their reports as posture facts; proposes Kyverno policies in audit mode only | <span class="dt-s tested">tested</span> |
| Cloudflare | reads the zone's settings: closed origin, trusted client IP, sign-in limits; never writes | <span class="dt-s tested">tested</span> |
| GitLab | the same pull-request flow on a second forge | <span class="dt-s tested">tested</span> |
| Argo CD | a case is `deployed` only when the application is Synced on the merge revision | <span class="dt-s tested">tested</span> |
| Istio, Linkerd | posture checks and fixes that allow access by service account | <span class="dt-s tested">tested</span> |
| OIDC | console sign-in and roles, with your provider or the bundled Keycloak | <span class="dt-s tested">tested</span> |

</div>

*live* means seen working on a running cluster, with dated evidence; *tested* means covered
by tests but not yet seen on a cluster — the same scale as in [What works today](#status).

## What works today {#status}

A capability is marked **live** only with dated evidence from a running cluster; CI fails if
the evidence is missing. The day after this rule arrived, five capabilities went back from
*live* to *tested*: nobody could show the evidence.

As of **30 December 2026**, out of 230 capabilities:

| Status | Capabilities | Meaning |
| --- | ---: | --- |
| <span class="dt-s live">live</span> | 31 | seen working on a real cluster, with dated evidence |
| <span class="dt-s tested">tested</span> | 193 | covered by tests against envtest and a real PostgreSQL |
| <span class="dt-s implemented">implemented</span> | 2 | code exists, tests are partial |
| <span class="dt-s">contract</span> | 4 | the interface is fixed, there is no executor yet |

On 13 November it was 91 capabilities, 16 of them live.

**Live:**

- daily image scans in the cluster and in CI, with a delta to the baseline, an SBOM for every scanned source
  and the age of the CVE database next to the findings;
- findings mapped to clauses of PCI DSS 4.0.1, ISO/IEC 27001:2022 and SOC 2;
- runtime signals from Falco and Alertmanager, and signal suppression;
- approval in the console that opens a real GitOps pull request;
- security events for a SIEM;
- the Canton validator extension with 11 requirements;
- module status in the console, read-only MCP and a daily automated walk-through of the console.

**Tested:** the module catalogue with recommendations, the install wizard, code analysis, priority by known
exploitation, a weekly fix plan, a monthly PDF report, signed OpenVEX, decoys, isolation of several projects,
the autonomous mode.

**Not there yet:**

- no external team runs ICE yet — the pilot is the first step;
- the full case up to *verified* passes in tests but has not been watched end-to-end on a
  live cluster;
- there are no versioned releases: images are built from every merge to `main`;
- connecting a module from the console works for Falco only, and in tests.

What comes next is in the [roadmap](/ice/roadmap); what changed lately is in [News](/news/).

## Questions

<details class="dt-faq"><summary>Is ICE a scanner?</summary>
<p>No. Scanners are modules that ICE connects. ICE runs from detection to a verified fix: findings become pull requests a person approves, and a case closes only on a measurement taken after the merge.</p>
</details>
<details class="dt-faq"><summary>Does ICE change my cluster?</summary>
<p>Not your workloads. The operator writes only ICE's own resources and its alert rules; every other change is a pull request to your GitOps repository, and your pipeline applies it. A person approves each one, with two exceptions you have to switch on: a response to a decoy, and the autonomous mode. Even then the change arrives as a pull request. ICE's own parts and modules are installed by a wizard that shows the plan first.</p>
</details>
<details class="dt-faq"><summary>Does it replace Falco or Kyverno?</summary>
<p>No — it consumes what they report and turns it into decisions, pull requests and verified outcomes.</p>
</details>
<details class="dt-faq"><summary>Is ICE open source?</summary>
<p>It will be released under Apache-2.0. Until then the source is private; pilot teams get access to the images.</p>
</details>
<details class="dt-faq"><summary>What does it cost?</summary>
<p>The pilot is free. ICE will be released under Apache-2.0, so you keep what you run.</p>
</details>
<details class="dt-faq"><summary>When is the first release?</summary>
<p>There is no date. Version 0.1 will be the agent alone, with a check that needs no database, sign-in or model. The steps are in the <a href="/ice/roadmap#release">roadmap</a>.</p>
</details>
<details class="dt-faq"><summary>Where does it run?</summary>
<p>On any Kubernetes cluster, with a collector for plain servers. A local trial on <code>kind</code> takes 15–20 minutes.</p>
</details>

## Free pilot on your cluster

Up to five teams, eight weeks, free. You run ICE on your own Kubernetes before the public
release and tell me where it is noisy, missing or wrong.
[What a pilot involves →](/ice/design-partners)

<p class="dt-cta"><a class="dt-btn" href="/ice/design-partners#apply">Apply for a free pilot</a></p>
