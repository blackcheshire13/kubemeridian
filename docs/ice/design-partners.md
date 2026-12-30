---
title: ICE pilot — eight weeks on your cluster, free
description: A free eight-week ICE pilot for up to five teams. Who it fits, what you get and commit to, what leaves your cluster, and a short application.
updated: 2026-12-30
---

# Free pilot: ICE on your cluster for eight weeks

<p class="dt-lede">Up to five teams run ICE on their own Kubernetes before the public release and tell me
where it is noisy, missing or wrong. In return they get fixes as pull requests early and a say in what
gets built next.</p>

<dl class="dt-glance">
  <div><dt>First cohort</dt><dd>Up to five teams.</dd></div>
  <div><dt>Pilot</dt><dd>Eight weeks, with a 30-minute call every two weeks.</dd></div>
  <div><dt>Cost</dt><dd>Free. ICE will be released under Apache-2.0, so you keep what you run.</dd></div>
</dl>

<p class="dt-next"><a href="#apply">Apply for the pilot</a><a href="/ice/">What ICE is</a></p>

## Who it fits

- Kubernetes in production, managed or bare-metal, looked after by one or two people.
- Workload manifests in a GitOps repository on GitHub.
- No dedicated security team, and more findings than anyone has time to triage.
- Someone who can spare 30 minutes every two weeks and say where ICE is wrong.

## Not a fit yet

- **No GitOps repository: changes are applied by hand or by CI running `kubectl`.** ICE
  delivers every fix as a pull request, so it needs one. Without it, ICE can run in
  scanner-only mode: scans and findings, no pull requests.
- **GitOps on GitLab only.** The GitLab flow passes tests but has not been seen on a live
  cluster yet.
- **Several customers in one installation.** Isolation of projects passes tests but has not been
  seen on a live installation yet.
- **You want a hosted service.** ICE runs in your cluster; nothing is hosted for you.

## What you get

- **Fixes as pull requests on your estate, early** — findings and drift become pull
  requests you review, and a case closes only when a new measurement shows the fix worked.
- **A direct line to the engineer building it.** Your feedback goes straight into the
  backlog; the order of work is in the [roadmap](/ice/roadmap).
- **A say in what gets built next.** Capabilities move from *tested* to *live* on clusters
  like yours — that is exactly what the pilot is for.

## How a pilot goes

<Flow accent="var(--dt-ice)" :steps="[
  { label: 'Try it locally', note: 'kind + a synthetic company profile, 15–20 minutes' },
  { label: 'Read-only agent', note: 'in a test or staging cluster; it pushes facts out' },
  { label: 'Review findings', who: 'human', note: 'in the console, with the reasons behind each' },
  { label: 'Approve a change', who: 'human', note: 'a rendered, digest-pinned pull request' },
  { label: 'Merge and measure', who: 'measure', note: 'the case closes only on a fresh measurement' },
]" />

## What you commit to

- A test or staging cluster for the read-only agent first, and later the cluster you care about.
- A GitOps repository where ICE may open pull requests. You review and merge each one.
- A 30-minute call every two weeks: what is noisy, missing or wrong.

## What leaves your cluster, and what can change it

- The agent runs inside your cluster with `list` on workloads, network policies, config
  maps, mesh policies and policy reports — **no secrets, no exec, no port-forward** — and sends
  facts out. It can write only its own report and signed statement, and only if you allow it.
  ICE never holds a kubeconfig for your clusters.
- The operator can write only ICE's own resources and its alert rules. Every change to your workloads is a
  **pull request to your GitOps repository** that you merge and your pipeline applies. You
  approve each one. Two exceptions exist, a response to a decoy and the autonomous mode, and both
  are off until you switch them on.
- To confirm a merge was deployed, the operator reads Argo CD `Application` status
  (`get` and `list`, nothing else).
- The language model is optional. Personal data is masked before each call, the masking cannot be
  switched off, and whoever runs the installation sets the allowed provider addresses.
- The MCP interface for AI assistants is off by default and cannot approve or apply a change.

## What it needs

| You run | Needed? |
| --- | --- |
| Kubernetes (managed or bare-metal) | yes |
| A GitOps repository on GitHub | yes — GitLab is tested, not yet live |
| Argo CD | to let ICE confirm a merge was deployed (tested, not yet live) |
| Image scans, inside the cluster or in CI (Trivy or Grype) | for vulnerability findings |
| Falco or Tetragon | for runtime signals |
| Prometheus and Alertmanager, Loki, Kyverno or Gatekeeper, Istio or Linkerd, Cloudflare | optional — each adds detectors or posture facts |

## Apply {#apply}

A few questions about your team, your clusters and what you want ICE to catch first. I read
every application myself.

<PilotForm />
