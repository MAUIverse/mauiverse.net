---
title: ".NET MAUI, Drawn by Skia: One Backend, Same Pixels Everywhere"
link: https://allanritchie.com/blog/2026/12/maui-skia-backend/
description: "Allan Ritchie ships Platform.Maui.Skia, a beta MAUI backend that draws the whole UI on one GPU surface instead of native widgets. Metal, OpenGL ES, WebGPU, Direct3D 12, and more host the same layout and controls so pages look identical across macOS, iOS, Android, Linux, Windows, and the browser."
date: 2026-12-07
author: aritchie
contentType: article
---

Native MAUI backends translate each control into a platform widget, which means the same page can look slightly different on every target. Allan's answer is to stop translating and draw everything with Skia.

`Platform.Maui.Skia` keeps MAUI's own layout and handlers; the platform view becomes a Skia node on a single GPU surface. Host packages cover macOS and iOS (Metal), Android (OpenGL ES), WebAssembly (WebGPU with WebGL2 and CPU fallbacks), Linux/GTK 4 (OpenGL), and Windows/Win32 (Direct3D 12). Shared code stays in a plain `net11.0` project, and you can check `OperatingSystem.IsSkia()` when a host needs a branch.

A few details that stand out for anyone evaluating the beta:

- **Same pixels, same theme:** one `SkiaTheme` and drawn control set, so a button on Android is the same drawing code as on macOS.
- **Zero reflection, enforced:** the build rejects `System.Reflection`, `Activator`, and type-activated registrations, which keeps the web host trim-friendly.
- **Scene-native media:** MediaElement and CameraView render as GPU textures inside the frame, with accessibility handed to VoiceOver, TalkBack, Orca, or ARIA over the canvas.
- **Dirty-region paint:** a blinking caret or hover redraws a small slice of the window instead of the whole surface.

Shell, CollectionView, gestures, HarfBuzz text shaping, and a large chunk of Shiny Controls already run. Windows is still a true preview (builds and tests pass; it hasn't been run on a Windows machine yet), and ListView/TableView aren't supported—use CollectionView. There's a Skia playground in the browser with a DOM | Skia toggle if you want to poke at it before pointing your own app at the NuGet packages.
