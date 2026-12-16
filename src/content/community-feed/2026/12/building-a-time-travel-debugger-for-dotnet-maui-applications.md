---
title: "Building a Time-Travel Debugger for .NET MAUI Applications"
link: https://shaunebu.com/Details/a2278249-b676-4cc3-83c2-e54c423173ba
description: "Jorge Perales Diaz walks through a custom time-travel debugger for .NET MAUI that records immutable state, deterministic reducers, and snapshots so you can step backward through a failed workflow. Replay reconstructs recorded transitions without charging the card again or rewinding the CLR stack."
date: 2026-12-08
author: jpd21122012
contentType: article
---

A bug that only shows up after several pages, async calls, and a failed checkout is hard to reproduce with breakpoints alone. Jorge's approach treats application state as a history you can inspect. Events such as `ProductAdded` and `CheckoutFailed` go through a pure reducer; a `TimeTravelStateStore` keeps a bounded list of snapshots with sequence numbers, previous state, and current state. Inspecting snapshot 2 doesn't change the live cart. Replay starts from a checkpoint when older events have been trimmed, which matters once history is capped at something like 500 entries.

The diagnostic UI is ordinary MVVM: CommunityToolkit.Mvvm, Previous/Next/Live, a CollectionView of events, and JSON for the selected snapshot. ViewModels still own the screen; they dispatch events into the store and bind the results. Side effects stay outside the reducer — checkout calls the payment service only on the live path, and replay never runs that service. The article also covers exporting a sanitized session, masking secrets, DEBUG-only registration, and unit tests that prove inspect doesn't mutate live state.

He is explicit that this isn't a built-in .NET 11 debugger and that it doesn't rewind native memory or arbitrary instructions. If you've wanted a diagnostic layer on top of MVVM for hard-to-reproduce mobile workflows, the sample shopping-cart store is a concrete place to start.
