---
title: "Inspecting .NET MAUI Apps on Mac with Reveal"
link: https://dev.to/davidortinau/inspecting-net-maui-apps-on-mac-with-reveal-5d72
description: "David Ortinau explains how he uses the Reveal UI inspector with .NET MAUI apps while developing on a Mac. It's a short read with a single `csproj` change that gets you a live visual tree."
date: 2024-03-29
author: davidortinau
contentType: article
---

When a layout isn't where you expect it, it helps to see the values your views actually received. David has relied on Reveal for this since his early iOS days, and he points out you can edit values live and watch the running app respond, even though those edits never touch your source.

Hooking it up to .NET MAUI comes down to a debug-only `NativeReference` to the `RevealServer.xcframework` in your project file. Clean your `bin` and `obj` folders, rebuild, and Reveal picks up the app and shows its visual tree. David works entirely from the Mac with Visual Studio Code and the .NET MAUI extension.

He closes with a note for Windows developers: Visual Studio 2022 has its own live visual tree, property explorer, and inspection tools that pair with Hot Reload.
