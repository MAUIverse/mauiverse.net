---
title: "MaterialFrame MAUI: Blur Effect, Acrylic Brush, Dark Theme..."
link: https://sharpnado.com/materialframe-maui/
description: "Jean-Marie Alfonsi's Sharpnado MaterialFrame is ready for .NET MAUI, bringing a blur effect and Material light and dark modes to a single frame control. The post walks through each MaterialTheme and the properties that apply to it."
date: 2024-01-08
author: roubachof
contentType: article
---

After some struggles with the early MAUI releases, Sharpnado's `MaterialFrame` now supports MAUI apps from .NET 7 onward. The control gives you blur on all MAUI platforms, Material light and dark modes with elevation, and an acrylic mode for a glossy look, all switched through one `MaterialTheme` property: `Light`, `Dark`, `Acrylic`, or `AcrylicBlur`.

The post explains how the other properties change with the theme. `LightThemeBackgroundColor` is used in the light and acrylic themes, `Elevation` casts a shadow in light and brightens the frame in dark, and `BlurStyle` applies to `AcrylicBlur` on Android and iOS. There's also a sensible caution that on Android blur is resource intensive, since each blurred frame walks the view hierarchy.

A sample style and colors file for the acrylic look are included, and setup is one `UseSharpnadoMaterialFrame` call in `MauiProgram.cs`.
