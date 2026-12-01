---
title: ".NET MAUI: Disable Scrolling on Android"
link: https://sharpnado.com/net-maui-disable-scrolling-on-android/
description: "Jean-Marie Alfonsi found that setting IsEnabled to false on a ScrollView does nothing on Android, and shares a handler-based workaround. A quick read if you need to temporarily lock a parent ScrollView, for example during drag and drop."
date: 2024-02-29
author: roubachof
contentType: article
---

While building a drag and drop component, Jean-Marie Alfonsi needed to freeze a parent `ScrollView` for a moment. Setting `IsEnabled = false` had no effect, and the MAUI source explained why: `ScrollViewHandler` maps `IsEnabled` only under `#if __IOS__`.

On Android, the usual route is overriding touch handling, which Xamarin.Forms developers did in a custom renderer. The MAUI equivalent is a handler. The post shows a `ScrollViewEnableHandler` plus a `MauiScrollViewEnable` subclass of `MauiScrollView` that returns `false` from `OnInterceptTouchEvent` and `OnTouchEvent` when disabled, then registers it in `MauiProgram.cs` under `#if ANDROID`.

It also links the dotnet/maui issue to follow, and notes that once it's resolved you'll be able to use `Orientation="Neither"` instead.
