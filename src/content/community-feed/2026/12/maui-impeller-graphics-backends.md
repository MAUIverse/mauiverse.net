---
title: "Two More Ways to Draw .NET MAUI: Impeller and Microsoft.Maui.Graphics"
link: https://allanritchie.com/blog/2026/12/maui-impeller-graphics-backends/
description: "Allan Ritchie follows his Skia backend with Platform.Maui.Impeller and Platform.Maui.Graphics, two preview ways to paint a MAUI app onto one surface. Impeller uses Flutter's renderer with no SkiaSharp, while Graphics draws through ICanvas on each platform's own 2D API."
date: 2026-12-09
author: aritchie
contentType: article
---

Once MAUI owns layout, input, and the scene tree, the code that actually puts pixels on screen can be swapped. Allan's latest post does that twice: **Platform.Maui.Impeller** calls Flutter's Impeller C interop (Metal on macOS and iOS, OpenGL ES on Android, WebGL2 in the browser), and **Platform.Maui.Graphics** draws through Microsoft.Maui.Graphics' `ICanvas` on CoreGraphics, the Android canvas, HTML Canvas 2D, Cairo on Linux, and GDI+ on Windows.

Neither backend ships native widgets. Pages, Shell, and XAML stay the same; shared code lives in a `net11.0` project with a tiny head per host. Impeller has no SkiaSharp dependency, and it also has no web views or Skia-specific controls. Graphics fills a few `ICanvas` gaps on the CPU, such as dashes and color filters, and approximates blur and sweep gradients. The gallery tour ran with no backend errors on the web, macOS, the iOS simulator, Android, and Linux; Windows still only builds, same caveat as the Skia Windows host.

If you want to see the same page drawn four ways, the [playground](https://shinyorg.github.io/mauiplatforms/) has a "Rendered with" switch for DOM, Skia, Graphics, and Impeller. The [MAUI Web Runner](https://shinyorg.github.io/mauiplatforms/runner/) goes further: drop in an APK or IPA, and it rewrites startup to a web backend in the browser tab. Allan is clear that the runner is early alpha — so far only the stock `dotnet new maui` template has gone through end to end. Impeller's preview packages are on NuGet; Graphics packages are still coming. Worth a look if you're evaluating drawn MAUI backends and want to compare renderers before picking one.
