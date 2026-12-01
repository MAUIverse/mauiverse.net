---
title: "Applying Image Effects with .NET MAUI Behaviors: A Blur Example"
link: https://vladislavantonyuk.github.io/articles/Creating-beautiful-image-effects-using-.NET-MAUI/
description: "Vladislav Antonyuk adds a blur effect to the MAUI `Image` control with a platform behavior implemented separately for Android, iOS/Mac Catalyst, and Windows. Using the control is as simple as attaching a `BlurBehavior` with a radius."
date: 2022-07-10
author: VladislavAntonyuk
contentType: article
---

The goal here is to blur parts of an image, the way portrait photos often do, and Vladislav builds the effect as a reusable behavior. He creates a `BlurBehavior` with a bindable `Radius` property and implements it as a `PlatformBehavior` per platform, organized with a mix of filename-based and folder-based multi-targeting.

The Android version uses the `RenderEffect` API introduced in Android 12, which makes blurs and similar effects straightforward to apply to views. The iOS/Mac Catalyst and Windows versions each work with their native image views. Once built, the effect is applied in XAML by adding `BlurBehavior Radius="10"` to an `Image`'s behaviors.

It's a handy pattern if you want to apply other native effects to MAUI controls, and the linked repository includes other effects.
