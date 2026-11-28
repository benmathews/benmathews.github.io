---
title: Resume
description: Ben Mathews — principal engineer for cloud-native platforms. Kubernetes, observability, and event streaming.
updatedDate: 2026-11-27T12:00:00-07:00
---

**Principal Software Engineer, Cloud-Native Platforms** · Lehi, Utah · [LinkedIn](https://www.linkedin.com/in/benjaminmathews)

## Summary

Principal engineer for cloud-native platforms. At Vivint I set technical direction for the Kubernetes, observability, and event-streaming platform behind about 2.5 million smart homes, running on our own on-prem Kubernetes, and I lead the migrations that keep a 360-repository platform modern without stopping the business. I turn hard infrastructure problems into clear plans, written decisions, and step-by-step rollouts that other engineers can run, and I build the measurement that shows whether they worked.

## Skills

- **Kubernetes platform:** Kubernetes, Gateway API (Envoy, kgateway), Helm, Argo CD and Argo Rollouts, GitOps, running large on-prem Kubernetes in production
- **Observability:** OpenTelemetry (instrumentation, eBPF, sampling at scale), groundcover, Prometheus, Grafana, Elasticsearch, SLOs
- **Event streaming and messaging:** Kafka and Strimzi, RabbitMQ, gRPC
- **Languages:** Go, Python, Bash
- **Engineering leadership:** architecture RFCs, migration planning, vendor evaluation, mentoring

## Experience

### Vivint — Lehi, Utah

Smart-home and security platform serving about 2.5 million homes: 360 platform repositories on a 140-node on-prem production Kubernetes cluster, with beta and test clusters, and about 100 software, QA, and product people building on them.

#### Principal Software Engineer · *December 2022 – present*

- **Set the platform's technical direction.** Write and review the architecture RFCs that decide how the platform evolves: ingress and gateways, feature flags, caching, and API response standards. An influential member of the company's feature-flag working group.
- **Lead the platform's largest migrations.** I design the approach, do the hard groundwork, and lay out a clear path so teammates can carry the work through. These changes reach every team on the platform.
  - **Retiring a legacy message-type library** that was embedded in everything: persisted data, gRPC contracts, and internal interfaces across 118 repositories. Designed a phased migration that protects data integrity and lets services move independently.
  - **Moving from Kubernetes Ingress to Gateway API** across the test, beta, and production clusters: architecture record, shadow gateways, phased traffic shifting, and rehearsed rollback, with the team now completing the cutover.
  - **Upgrading Kafka to 4.x** with Strimzi, run from written runbooks that any on-call engineer can follow.
- **Built distributed tracing across the platform on OpenTelemetry.** Added OTel tracing to all of our shared libraries, directly or by directing the work, and deployed the OpenTelemetry eBPF Instrumentation (OBI) probe to cover services without code changes. Designed a sampling methodology that samples high- and low-traffic span sources at different rates, getting the most value from tracing at the least volume and cost across about two million traces per second. Led the selection of groundcover as the observability platform.
- **Found what was driving observability cost.** Measured the platform's telemetry, about 5 TB of logs and 327 billion trace spans a day, and traced the bill's growth to a single source: per-message Kafka consumer spans. That analysis led to a sampling cap that halved stored trace volume. Also sized a self-hosted alternative and tested a vendor-replacement savings estimate against measured data.
- **Proved AI-assisted engineering at fleet scale.** Showed early that AI tooling makes one change across hundreds of repositories practical, and used it to ship more than 400 merge requests of fleet-wide changes.
- **Raised the engineering bar.** Set the policy that retired out-of-support Go versions across the platform, and added backward-compatibility checks to every build. Mentor engineers, interview candidates, and serve as the go-to resource for Kubernetes, Kafka, and telemetry.

#### Staff Software Engineer · *May 2021 – December 2022*

- **Chose and built the company's event backbone.** Trialed NATS and Kafka, chose Kafka, and stood up production Kafka on Kubernetes to carry the company's events.
- **Migrated production to a new Kubernetes cluster with zero downtime** and minimal customer-visible errors.
- Brought linting into every merge request, sharply cutting warnings across services (one went from 120 to 23).

#### Senior Software Engineer · *May 2016 – May 2021*

- **Led Vivint's move to Kubernetes.** Moved production off a legacy VM architecture onto a 40-node on-prem Kubernetes cluster (since grown to 140 nodes), and built the CI/CD (Jenkins, Helm, Helmfile) to deploy it.
- **Built the metrics and alerting foundation.** Replaced Graphite and StatsD with Prometheus and Grafana across the company, giving every team its own dashboards and alerts.
- Became the company's Kubernetes educator through workshops, internal talks, and a public talk at OpenWest 2017.

### Earlier career

- **Optum Insight**, Senior Software Engineer, 2010–2016: designed a high-availability REST service (Mule ESB, ActiveMQ) that opened legacy C and PHP systems to new customers; led an offshore team.
- **Wilcox Associates**, Software Engineer, 2002–2010: C++ desktop software for manufacturing; cut build time 59% and moved the company to modern version control and continuous integration.
- **Everyone.Net** and **TRW**, Software Engineer, 1998–2002: web applications for hosted email; Year 2000 analysis.

## Speaking

- OpenWest 2017: introducing Kubernetes through Vivint's migration

## Education

**Brigham Young University**, Provo, Utah — B.S. in Computer Science
