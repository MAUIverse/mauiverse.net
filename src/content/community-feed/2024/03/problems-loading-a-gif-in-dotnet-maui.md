---
title: "Problems Loading a .gif in .NET MAUI?"
link: https://askxammy.com/problems-loading-a-gif-in-net-maui/
description: "Leomaris Reyes explains why an animated GIF can show up as a still image in a .NET MAUI app and the property that fixes it. It's a two-step answer, plus a limitation worth knowing before you rely on GIFs."
date: 2024-03-29
author: LeomarisReyes
contentType: article
---

Add a GIF the way you'd add any other image and you'll probably get a frozen first frame. Leomaris walks through the fix.

First, drop the file into the `Images` folder and set its Build Action to `MauiImage`. Then use the `Image` control as usual and add `IsAnimationPlaying` set to `true`. That property defaults to `false`, which explains the still image.

She also flags a limitation: .NET MAUI supports downloading animated GIFs, but it doesn't support caching or streaming them. The article is a quick read if your animation isn't moving and you'd like to know why.
