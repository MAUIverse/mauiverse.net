---
title: "Building Syntax Keyboard Configurator with .NET MAUI and Blazor"
link: https://montemagno.com/building-syntax-keyboard-configurator-with-dotnet-maui-blazor/
description: "James Montemagno built a .NET MAUI Blazor Hybrid app so his Syntax W909 macro pad can copy in VS Code and mute the mic in Teams without a manual profile switch. The configurator keeps as many profiles as you like on disk, loads two onboard slots, and can follow the foreground app on Windows and macOS."
date: 2026-12-11
author: jamesmontemagno
contentType: article
---

The W909 only stores two profiles on the pad. James wanted VS Code, Teams, OBS, and more, so the desktop app keeps a library of profiles and treats the keyboard's two slots as the ones that are live right now. A gallery of Windows and macOS starter mappings means you don't have to look up every shortcut yourself. App switching is off by default; when you turn it on, each rule stores both a slot and a profile, because switching to slot 2 after a weekend of OBS mappings would otherwise surprise you on Monday morning.

The UI is Razor components in a `BlazorWebView`. The same `PadBoard` component shows "Copy" in the gallery and `Ctrl+C` in the editor, depending on the `Describe` function you pass in. USB and foreground-app detection stay in C#: Windows HID plus `GetForegroundWindow`, Mac Catalyst IOKit plus `NSWorkspace`. The controller polls about every half second, waits a second of steady focus before a slot switch, and waits three seconds before it reloads a profile. Switching to a profile that's already on the pad is a one-byte write; the firmware doesn't acknowledge writes, so the app reads the slot back and pauses switching if verification fails.

There's a demo transport so you can try the flow without a keyboard, plus hardware notes for the real pad. One Mac gotcha: a signed, sandboxed Store build showed a blank window until the app gained the `com.apple.security.network.client` entitlement, because `WKWebView` quit on launch without it. James published the Windows build on the Microsoft Store and a TestFlight beta for macOS, and the source is on GitHub. Useful reading if you're putting Blazor Hybrid on the desktop and talking to USB from a tray or menu-bar app.
