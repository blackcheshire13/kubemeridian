---
title: ICE roadmap — what is done, what is next
description: "The ICE roadmap: modules first, then the language model, then industry extensions. The first public release is a separate track. No dates promised."
updated: 2026-12-30
---

# ICE roadmap

<p class="dt-lede">The order is set: modules, then the language model, then industry extensions. The first
public release runs as a separate track. There are no dates here: the order is fixed, the pace is not.</p>

<dl class="dt-glance">
  <div><dt>Now: modules</dt><dd>Connect, change, upgrade and remove a security tool from the console, and see proof that it works.</dd></div>
  <div><dt>Next: the model</dt><dd>A language model that works with the modules through ICE, inside limits you set.</dd></div>
  <div><dt>Then: extensions</dt><dd>Rules for an industry on top of an unchanged core: Canton validators and iGaming first.</dd></div>
</dl>

<p class="dt-strip"><span class="dt-s live"><strong>31</strong>&nbsp;live</span><span class="dt-s tested"><strong>193</strong>&nbsp;tested</span><span class="dt-s implemented"><strong>2</strong>&nbsp;implemented</span><span class="dt-s"><strong>4</strong>&nbsp;contract</span><span>capabilities as of 30 December 2026 · <a href="/ice/#status">what that means</a></span></p>

<p class="dt-next"><a href="#now">Now</a><a href="#next">Next</a><a href="#then">Then</a><a href="#release">First public release</a><a href="#done">Done since November</a></p>

## Now: modules {#now}

A module is an outside system ICE works with: a scanner, a sensor, a policy engine, a log store, a CDN, a
chat. ICE should show which modules a project needs, connect them and prove that each one works.

<div class="dt-stack">

| Step | State | Goal |
| --- | --- | --- |
| Module status in the console | <span class="dt-s live">live</span> | each module shows what it covers, from a dated observation |
| Module catalogue: 88 entries, recommendations with reasons | <span class="dt-s tested">tested</span> | the console, the API and MCP give the same advice |
| Install wizard, in the terminal and in the browser | <span class="dt-s tested">tested</span> | it checks the cluster, asks, shows the plan, and installs only what you confirm |
| Connect a Falco you already run | <span class="dt-s tested">tested</span> | a second person approves the plan, and a new signal and node coverage confirm the connection on a live installation |
| The same route for other modules | <span class="dt-s">in progress</span> | connect, change, upgrade and remove go through Git or an approved install plan, and each ends in a new measurement |
| Scan a project's source code from inside the cluster | <span class="dt-s">in progress</span> | the scheduled scan reads the project's repositories with a read-only token and reports code findings |

</div>

The last two are the current work. For code scanning, three parts are already written: fetching the
repositories, the scanner in the image and the ban on network access while it runs.

## Next: the language model {#next}

The model is one more module, and you choose which one. It gets better at the job through tools, context and
scenarios, not through fine-tuning.

- **Work with the modules.** The model reads what the modules report through ICE and its
  MCP interface, and explains what to do next.
- **Decide within limits.** An autonomous mode is written and
  <span class="dt-s tested">tested</span>, and is off by default. In it the model may approve one
  temporary response that ICE has already proposed, within a budget you set. Setting the budget to
  zero gives a rehearsal.
- **Leave the rules alone.** The model does not edit rules, thresholds, weights or exceptions.
  Your team's decisions on findings change those, and a person commits the change.

What is left is the first point: connecting a model on a live installation and giving it the tools and
scenarios for each module.

## Then: industry extensions {#then}

An extension is a set of detectors and requirements for one industry. The core does not change for it.

<div class="dt-stack">

| Extension | State | Goal |
| --- | --- | --- |
| Canton validator node: 11 requirements, from closed admin APIs to restore-tested backups | <span class="dt-s live">live</span> | an outside operator checks a node and the report's signature within an hour |
| iGaming money path: 5 detectors, such as a surge of repeated transaction ids | <span class="dt-s tested">tested</span> | an operator finds a payment risk from a real signal and records the decision |
| A new industry on data ICE already collects | <span class="dt-s tested">tested</span> | the extension connects without changes to the core |
| Update an extension without rebuilding ICE | <span class="dt-s">planned</span> | a signed extension arrives separately from the release |

</div>

The goal of this stage is two industries running on one core, each with its own problem solved.

## First public release {#release}

Version 0.1 is the agent alone: a check you can run without the centre, a database, sign-in or a model.

<Flow accent="var(--dt-ice)" :steps="[
  { label: 'Source prepared', note: 'the public tree, signed images, charts and binaries' },
  { label: 'Quickstart written', note: 'one page for a Canton validator node' },
  { label: 'v0.1 published', who: 'human', note: 'Apache-2.0, on GitHub' },
  { label: 'Outside check', who: 'measure', note: 'someone else installs it by the quickstart' },
]" />

The first two steps are done. **The release counts as accepted when** a person who has never seen ICE:

- installs it by the quickstart in 60 minutes or less;
- gets verdicts from two extensions, Kubernetes posture and the Canton validator;
- verifies the report's signature on another machine;
- sees no outbound connections from the check.

## Done since November {#done}

ICE went from 91 capabilities on 13 November to 230 on 30 December, and from 16 seen on a live cluster to 31.

<div class="dt-stack">

| Area | What was added | State |
| --- | --- | --- |
| Scanning | scheduled scans inside the cluster, build provenance for ICE's own images | <span class="dt-s live">live</span> |
| Standards | findings mapped to clauses of PCI DSS 4.0.1, ISO/IEC 27001:2022 and SOC 2 | <span class="dt-s live">live</span> |
| Signals | Alertmanager alerts as signals, signal suppression, decoy checks | <span class="dt-s live">live</span> |
| SIEM | security events to a signed webhook and an OpenTelemetry collector | <span class="dt-s live">live</span> |
| Code | static analysis with opengrep and 15 own rules | <span class="dt-s tested">tested</span> |
| Reports | a weekly plan of up to ten fixes, a monthly PDF for management, signed OpenVEX | <span class="dt-s tested">tested</span> |
| Response | a hit on a decoy isolates the workload it names | <span class="dt-s tested">tested</span> |
| Several projects | each project's data is closed to people and agents of the others | <span class="dt-s tested">tested</span> |

</div>

Dates and details are in [News](/news/).

## Under consideration

These have no place in the order yet:

- a pull request that raises the base image when that closes a vulnerability;
- a temporary mitigation for an exploited vulnerability without a fix, with its own removal date;
- a feed of known malicious packages checked against stored SBOMs;
- moving a policy from audit to enforce after 14 days without violations, by a person's decision;
- secrets in Git history;
- a check when the cluster changes, not only on a schedule.

## What does not change

- ICE does not change your workloads past Git: every such change is a pull request.
- ICE does not replace your scanners or a SIEM. It works with what they report.
- ICE runs on your side. Nothing is hosted for you.

Pilots can change the order. If you need something sooner, [join the free pilot](/ice/design-partners)
or [write to me](/about).

<p class="dt-cta"><a class="dt-btn" href="/ice/design-partners#apply">Apply for a free pilot</a></p>
