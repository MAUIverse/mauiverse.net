---
title: "Flutter, React Native, Ionic, KMP, MAUI: I Looked at the Data So You Can Stop Arguing"
link: https://sharpnado.com/state-of-cross-platform-mobile-2026/
description: "The Knight Who Says AI and Jean-Marie Alfonsi compare Flutter, React Native, Ionic, Kotlin Multiplatform, and .NET MAUI using JetBrains, Stack Overflow, Appfigures, and 42matters figures. They treat those charts as a shortlist, then ask what each framework actually shares across platforms."
date: 2026-12-09
author: roubachof
contentType: article
---

Framework debates usually start from a favorite stack. This Sharpnado post starts from four sources, with dates and limits on each chart. In the JetBrains ecosystem surveys, React Native led in 2020, Flutter led from 2021 to 2025, and 2026 puts React Native slightly ahead again at 40.9% versus 37.7% among people naming a mobile framework. Kotlin Multiplatform moves from about 2% in 2020 to about 20% in 2026, with the caveat that JetBrains' audience is probably more Kotlin-friendly than average. Xamarin falls, MAUI appears as an option from 2025, and counting either .NET choice is closer to a handover than a collapse.

The Stack Overflow professional series shows Flutter catching up with React Native by 2023–2024. Appfigures' December 2025 look at 10,000 popular non-game iOS apps finds React Native in 1,350 listings, Flutter in 1,184, and KMP in 218; it doesn't publish matching counts for MAUI, Ionic, or Cordova, which the authors treat as missing data rather than zero. 42matters store detections tell a different story again: Flutter ahead of React Native on Android, much closer on iOS, with Cordova, Capacitor, Ionic, and Expo still visible. Detected MAUI listings rise across the 2023–2026 snapshots while Xamarin falls on Android; a MAUI app can still be tagged with Xamarin libraries, so adding the two lines double-counts.

The practical takeaway isn't a podium. Flutter is a shared UI rendered by Flutter. React Native and Expo fit teams that already live in React. Ionic and Capacitor are the web-first route. KMP lets you share Kotlin without sharing UI. MAUI's smaller measured footprint doesn't decide whether C#, XAML, and existing .NET code fit the app in front of you. The authors suggest prototyping a real slice — navigation, a screen with data, one awkward device integration — instead of shipping a popularity contest. If you're choosing a stack, or explaining a choice to a team, this is a sourced map of the landscape rather than a ranking to copy.
