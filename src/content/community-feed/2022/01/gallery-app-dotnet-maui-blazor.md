---
title: "Building an Infinite-Scroll Gallery App with .NET MAUI Blazor"
link: https://vladislavantonyuk.github.io/articles/Create-a-gallery-app-using-.NET-MAUI-Blazor/
description: "Vladislav Antonyuk recreates the look of a Google Photos-style mosaic gallery with infinite scrolling in a .NET MAUI Blazor app. The example shows how an existing Blazor package and plain CSS carry over to a native mobile app."
date: 2022-01-14
author: VladislavAntonyuk
contentType: article
---

A grid of identically sized cells wasn't what Vladislav wanted here, so he reaches for web tooling instead. Starting from the `maui-blazor` template, he explains how `BlazorWebView` hosts your Razor components in a native app, then adds the `Sve.Blazor.InfiniteScroll` package, which was built for Blazor but works unchanged in MAUI.

The gallery page is ordinary Blazor with no mobile-specific code, and the mosaic layout comes from flexbox rules in `Index.razor.css`. Scroll to the bottom and more images load dynamically.

His conclusion is that MAUI Blazor lowers the barrier for web developers moving to mobile, since front-end skills and existing components can be reused. The source code is on GitHub if you'd like to try it.
