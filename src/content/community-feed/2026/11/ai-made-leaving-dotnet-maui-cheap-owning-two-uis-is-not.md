---
title: "AI Made Leaving .NET MAUI Cheap, Owning Two UIs Is Not"
link: https://medium.com/@mikhail.petrusheuski/ai-made-leaving-net-maui-cheap-owning-two-uis-is-not-824edaf45199
description: "Mikhail Petrusheuski responds to David Ortinau's Barista Notes experiment by arguing that the second feature, not the rewrite, is what you should measure before going platform-specific. It's a practical read with a pull request template and a small gate tool that checks your evidence against your own thresholds."
date: 2026-11-23
author: mikhailpetrusheuski
contentType: article
---

David Ortinau's experiment showed that agents could rebuild a 31,000-line MAUI app with separate iOS and Android UIs in about three days. Mikhail Petrusheuski reads the post closely and argues that its most useful number isn't the speed of the rewrite. It's the cost of the next feature, where the platform UI version took about 1.4 times the worker model time and drew 19 review items against 13.

He lists the runtime gains from the original post, including Android startup of 1,233 ms against 615 ms, along with the caveats about different dependency graphs, one device per platform and default configurations. His conclusion is that these numbers justify running the experiment on your own app, not a rewrite by themselves. Writing duplicated UI has become cheap, but reviewing, testing and keeping two UIs consistent hasn't.

The practical part is a decision process. Before approving a native UI escape hatch, port one representative journey, make one later change in both architectures and measure both the same way. The post includes a pull request template for that evidence and links a small console tool, `native-ui-gate`, that reads the results as JSON and fails when they miss your thresholds. He runs it on Microsoft's published Android numbers to show why a median isn't enough.

He ends where David does, with a mixed answer: shared UI as the default, and platform UI for the screens where a measured problem justifies it.
