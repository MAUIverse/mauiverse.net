---
title: ".NET MAUI + NuGet = Less XAML!"
link: https://www.youtube.com/watch?v=OA4fBwdh3Vc
description: "Matt Lacey shows how a single NuGet package reference can generate classes from your explicit XAML styles in a .NET MAUI app. This ~5 minute demo is aimed at anyone who'd like to write less XAML without installing an extension."
date: 2023-05-30
author: mrlacey
contentType: video
---

Explicit styles in XAML are handy, but using them often means repeating the same style keys on every control. Matt Lacey's `RapidXaml.CodeGen.Maui` package takes a different route: add the NuGet reference and it generates classes from your explicit XAML styles automatically.

Because it's a package and not a Visual Studio extension, it works in Visual Studio, Visual Studio Code, and JetBrains Rider. The video covers a short demo in about five minutes. Matt notes it's .NET MAUI only for now, with WPF, UWP, and WinUI 3 support planned, and he asks viewers to say what they'd like next through issues on the XamlStyleTypes repository.

Give it a look if you maintain a XAML-heavy app and want to see how much markup a package reference can save.
