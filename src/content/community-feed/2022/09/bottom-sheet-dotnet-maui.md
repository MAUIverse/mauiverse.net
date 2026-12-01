---
title: "Creating a Bottom Sheet Using Native Controls in .NET MAUI"
link: https://vladislavantonyuk.github.io/articles/Creating-a-bottom-sheet-using-.NET-MAUI/
description: "Vladislav Antonyuk builds a bottom sheet for .NET MAUI from native platform controls instead of the usual `Grid` or `AbsoluteLayout` approach. A single `ShowBottomSheet` extension on `Page` hides the Android and Apple details."
date: 2022-09-02
author: VladislavAntonyuk
contentType: article
---

Most bottom sheet examples for MAUI layer a view over the page with `AbsoluteLayout` or `Grid`. This one takes a different route and uses what each platform already provides.

On Android, the extension method uses `BottomSheetDialog`. On iOS and Mac Catalyst, it uses `UISheetPresentationController`, available from iOS 15, which offers extra control over sheet size, background dimming, and user interaction. Both implementations sit behind the same `PageExtensions.ShowBottomSheet` method, so calling it from any page is one line: pass in the view you want to show plus a `dimDismiss` flag.

It's a short read and useful if you'd prefer a sheet that behaves like a native one. The sample project is on GitHub.
