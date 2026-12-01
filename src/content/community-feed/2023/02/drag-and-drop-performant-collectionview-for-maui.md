---
title: "A Drag And Drop Performant CollectionView for MAUI"
link: https://sharpnado.com/collectionview-maui/
description: "Jean-Marie Alfonsi announces the .NET MAUI port of his Sharpnado CollectionView, originally built for Xamarin.Forms. It supports grid, horizontal, carousel, and vertical layouts along with drag and drop."
date: 2023-02-01
author: roubachof
contentType: article
---

The Xamarin.Forms version of Sharpnado's collection view has made it to .NET MAUI. Jean-Marie Alfonsi's announcement lists what carried over: a performance-oriented list component with horizontal, grid, carousel, and vertical layouts, headers, footers and group headers, drag and drop, a configurable column count, and snapping to the first or middle item.

It also covers infinite loading through a paginator component, reveal animations, and view and data template recycling, backed by `RecyclerView` on Android and `UICollectionView` on iOS. Setup is one call, `UseSharpnadoCollectionView`, in `MauiProgram.cs`, and the post includes XAML samples for the grid, grouped list, carousel, and horizontal list variants.

If the built-in `CollectionView` isn't giving you the drag and drop or layout control you need, the post links to the GitHub repository with the full docs and a sample app.
