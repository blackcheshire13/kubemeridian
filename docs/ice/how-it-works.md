---
title: How ICE works — Kubernetes operator, agent and GitOps remediation
description: "How ICE works: a read-only agent, an operator that writes only through pull requests, a console for approvals, and a re-measurement after every merge."
seoTitle: "How ICE works: operator, agent, GitOps remediation"
updated: 2026-12-30
---

# How ICE works

ICE is a Kubernetes operator with an API, a console and a small agent. Around them are modules:
the scanners, sensors and other systems you already run. ICE stores facts, proposes changes and
checks their outcome, but it never changes your workloads itself. Your GitOps pipeline does that.

## The trust path

<Flow accent="var(--dt-ice)" :steps="[
  { label: 'Agent', note: 'read-only, inside your cluster, pushes facts out' },
  { label: 'ICE API', note: 'stores facts; holds no kubeconfigs' },
  { label: 'Operator', note: 'proposes an action; writes only ICE resources and alert rules' },
  { label: 'Approval', who: 'human', note: 'a person with the approver role, by default' },
  { label: 'Pull request', note: 'GitHub or GitLab, in your GitOps repo' },
  { label: 'Argo CD', note: 'syncs the merge revision' },
  { label: 'Measured again', who: 'measure', note: 'the case can close' },
]" />

The agent is a subcommand of the same binary. It runs inside the target cluster with
`list` on workloads, network policies, config maps, mesh policies and policy reports — no
secrets, no exec, no port-forward — and it calls out to ICE. The only things it can write, both
optional, are its own `PolicyReport` and its signed statement. The centre never holds a
kubeconfig for your clusters.

## Components

**ice-operator** — kubebuilder v4 and controller-runtime, API group
`ice.devopstech.net/v1alpha1`, five custom resources:

| Resource | What it declares |
| --- | --- |
| `IceProfile` | the estate: what runs where, cadences, crown jewels, where the GitOps repo is |
| `IcePack` | a set of detectors and requirements, with a coverage report of what is switched off and why |
| `IcePosture` | requirements as code and their current state |
| `IceAction` | a proposed change, from render and digest to the fate of its pull request |
| `IceChange` | a request to change ICE's own settings or a module, delivered as a pull request or an install plan someone else approves |

The operator reconciles profiles, turns an unmet requirement into an `IceAction`, turns an
approved action into a pull request, and polls that pull request every five minutes. It also
writes the alert rules for your Prometheus and Loki.

**ice-api** — REST with OIDC. It accepts scans, posture facts, alerts and runtime signals, is the
only writer to PostgreSQL, and publishes the status of the custom resources. Findings are
rows in PostgreSQL, not custom resources — together with their history, triage with
expiry, risk scores and an append-only journal enforced by database grants.

**Console** — React, English and Russian: an overview, findings, suspected attacks, actions,
requirements, modules, extensions, scans, SBOMs, AI in workloads, detectors and the audit journal.

**Scan pipeline** — trivy and grype against your registries, a delta to the accepted
baseline, CycloneDX SBOMs. It runs on a schedule inside the cluster or from *your* CI as a
composite action. Code analysis with opengrep uses the same pipeline.

## Modules

A module fills a slot in the project's profile: the scanner, the runtime sensor, the mesh, the policy
engine, logs, metrics, the edge, the model and others. The Modules page shows for each slot which tool
is selected, whether ICE has seen it working, when, and what is missing.

A catalogue of 88 entries suggests what to add for this project and gives the reason. Connecting a Falco
you already run goes from that page through a plan, a second person's approval and a new measurement. It
passes tests; the same route for other modules is [in progress](/ice/roadmap#now).

## Packs and detectors

The core ships nine packs with 45 detectors and 26 requirements. Two extensions add a Canton validator
node, with 11 requirements, and the iGaming money path, with 5 detectors.

ICE does not evaluate queries itself. Detectors written in PromQL become `PrometheusRule` objects for your
Prometheus, those in LogQL become rules for Loki's ruler, and Alertmanager delivers the alert to the agent.
Of the 15 query detectors 10 are rendered today; for each of the others the pack names the reason.
Syscall events come from Falco or Tetragon.

Every detector must answer the three questions — what is the action, who performs it, why
are we sure. A signal that cannot is rejected on arrival with a `422`, and the pack carries
a condition explaining why.

## Posture

A requirement is always in exactly one of seven states:

| State | Meaning |
| --- | --- |
| Met | measured and satisfied |
| Drifted | was met, the live state moved away |
| Unmet | measured and not satisfied |
| NotApplicable | does not apply here — accepted only with a reason, and left out of the compliance percentage |
| Unknown | not measured within its cadence; counts as unmet |
| Waived | consciously accepted, with an expiry date |
| Blocked | cannot be measured until something else is fixed |

Facts come from the agent's own checks (network policies, Pod Security admission, Istio
and Linkerd), from the reports of other policy engines (Kyverno and OPA Gatekeeper), from a
read-only look at your Cloudflare zone, and from a collector for plain servers.

## Responses

The catalogue of renderers is closed — twelve templates today: default-deny ingress and egress, Pod
Security, a read-only root filesystem, Istio and Linkerd authorisation by service account, three
admission policies for Kyverno and Kubernetes itself, and three for a Canton validator node. The
Kyverno policies are always written in audit mode. Rendering is deterministic, so the same input
always gives the same digest, and the digest is what a person approves. Each response type names the
part of your estate it changes — edge config, telemetry or workloads — and a test fails on any other
target.

Runtime risk is scored per entity and decays over time. The higher levels need at least
three different detectors to agree in a window. A temporary response has an end: when its time is up,
ICE opens a pull request that lifts it.

Two paths may act without a person. Both are off by default, and both still only open a pull request:

- **a decoy is hit** — nobody has a reason to touch it, so a false alarm is unlikely;
- **the autonomous mode** — the model may approve one temporary response ICE has already proposed.

## The language model {#model}

The model is a module. You choose the provider: any address with an Anthropic or OpenAI-compatible API.

- **By default it advises.** It explains an entity and suggests an action from a fixed list. Personal data
  is masked before the call, and the masking cannot be switched off.
- **In the autonomous mode it may approve**, only a temporary response and only within your limits: which
  environments, and how many actions in a period. Zero actions means a rehearsal. The operator checks each
  answer again without the model. If a check fails, a person decides. `ice autonomous stop` ends the mode
  and revokes what the model approved but nobody has merged.
- **It never edits** rules, thresholds, weights or exceptions.

The autonomous mode passes tests and has not been seen on a live installation. AI assistants such as
Claude connect to ICE over MCP. The interface is off by default and cannot approve or apply a change.

## Three ways to run

- **Full** — operator, agent, posture, actions and verified closure.
- **Scanner-only** — the scan pipeline and findings, for teams that want the signal first
  and the loop later.
- **A single check** — `ice check` runs without the centre and writes a local report you can sign.
  This is what the [first public release](/ice/roadmap#release) will contain.

The first two run on a laptop with `kind` in 15–20 minutes, from a synthetic company profile.

## Try it on your cluster

Up to five teams run ICE on their own cluster before the public release, for eight weeks,
free. [What a pilot involves →](/ice/design-partners)

<p class="dt-cta"><a class="dt-btn" href="/ice/design-partners#apply">Apply for a free pilot</a></p>
