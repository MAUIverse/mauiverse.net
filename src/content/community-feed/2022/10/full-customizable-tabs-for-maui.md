---
title: "Full Customizable Tabs for MAUI"
link: https://sharpnado.com/full-customizable-tabs-for-maui/
description: "Jean-Marie Alfonsi brings Sharpnado.Tabs to .NET MAUI, covering underlined, bottom, segmented, scrollable, and vertical tabs. The post pairs the feature list with a worked XAML example using TabHostView and ViewSwitcher."
date: 2022-10-04
author: roubachof
contentType: article
---

Sharpnado.Tabs is now available for .NET MAUI. This short announcement lists the features that came across from the Xamarin.Forms version: underlined tabs, bottom tabs, segmented control, scrollable tabs, vertical tabs, badges on tabs, lazy and delayed views, shadows on the `TabHost`, and a full implementation of the Material tabs spec.

The example is the useful part. A `TabHostView` holds the tab items, in this case a mix of `BottomTabItem` and `UnderlinedTabItem` with badges, and its `SelectedIndex` is bound to a `ViewSwitcher` that swaps in `DelayedView` and `LazyView` content. You enable the library with `UseSharpnadoTabs` in `MauiProgram.cs`.

For screenshots, gifs, and the sample app, head to the GitHub repository linked in the post.
