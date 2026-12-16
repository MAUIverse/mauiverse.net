---
title: "Dot Motion: Animations for .NET MAUI"
link: https://www.horus.com.uy/dot-motion
description: "Horus Software launches Dot Motion, a free MIT-licensed animation library that adds effects to existing .NET MAUI, Uno Platform, and DrawnUI controls. Border Beam ships first as a traveling edge gradient via an attached property—no control wrappers required."
date: 2026-12-09
author: HorusSoftwareUY
contentType: article
---

If you want motion on a card or button without swapping in a custom control type, Horus Software's Dot Motion is aimed at that gap. It's an open-source animation library for .NET MAUI, Uno Platform, and DrawnUI: you keep your existing controls and turn effects on with attached properties.

**Border Beam** is the first effect. A gradient travels around the edge of a supported control—useful for cards, buttons, and text fields. On MAUI you install `HorusStudio.DotMotion.BorderBeam.Maui` plus a SkiaSharp or DrawnUI connector; Uno uses `HorusStudio.DotMotion.BorderBeam.Uno` with the Skia renderer. Registration is a one-time connector at startup, then something like `BorderBeam.IsEnabled="True"` in XAML. Shared settings cover colors, line and glow, rotation speed, breathing, and focus/press feedback, with `IsActive` / `IsAnimating` for when the light shows and whether it moves. Reduced-motion settings are respected.

The page also previews **Motion Buttons**, **Sweep Waves**, and **Working Cards** as upcoming effects. Targets are .NET 10 with iOS 15+ and Android 6.0+ (Uno on iOS/Android Skia). Border Beam is still in preview, so pin package versions before you upgrade. Source lives at [HorusSoftwareUY/DotMotion](https://github.com/HorusSoftwareUY/DotMotion) if you want the quickstart and AI skill files alongside the NuGet packages.
