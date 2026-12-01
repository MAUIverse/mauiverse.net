---
title: "Maui.Nuke: Native Image Caching for iOS"
link: https://sharpnado.com/maui-nuke/
description: "Jean-Marie Alfonsi introduces Maui.Nuke, a .NET MAUI wrapper around the native Nuke image caching library for iOS. Once it's installed, existing Image views keep working as they did before."
date: 2023-02-14
author: roubachof
contentType: article
---

In Xamarin.Forms, GlideX handled image caching on Android and Xamarin.Forms.Nuke did the same on iOS. .NET MAUI already includes Glide on Android, so that half is covered. iOS has no built-in equivalent, which means image speed and memory use there are weaker than they could be.

Maui.Nuke fills that gap with the Nuke native library. It builds on the NukeProxy Swift proxy, with the binding and packaging by Cheesebaron, and the post names Nuke 10.3.1 as the current version. Setup is a single `UseNuke` call in `MauiProgram.cs`, and your `Image` views stay as they are.

The author reports a 90%+ memory reduction when working with images, so it's worth trying if your iOS builds struggle with image-heavy screens.
