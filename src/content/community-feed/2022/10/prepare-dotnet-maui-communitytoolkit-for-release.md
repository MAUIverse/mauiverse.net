---
title: "Prepare .NET MAUI application with CommunityToolkit.MAUI to release"
link: https://vladislavantonyuk.github.io/articles/Prepare-.NET-MAUI-application-with-CommunityToolkit.MAUI-to-release/
description: "Vladislav Antonyuk looks at the new options in CommunityToolkit.Maui 1.3.0 that keep converters, animations, and behaviors from crashing a release build. He also shares the Debug and Release configuration he'd use."
date: 2022-10-04
author: VladislavAntonyuk
contentType: article
---

Alongside FadeAnimation, GravatarImageSource, and StatusBar color, CommunityToolkit.Maui 1.3.0 adds a way to configure the toolkit itself: `UseMauiCommunityToolkit` now takes an options delegate.

Three options are available. `SetShouldSuppressExceptionsInConverters` catches exceptions from converters built on `BaseConverter` and returns a default value, which you set with `DefaultConvertReturnValue` and `DefaultConvertBackReturnValue`. `SetShouldSuppressExceptionsInAnimations` and `SetShouldSuppressExceptionsInBehaviors` do the same for `AnimationBehavior` and `BaseBehavior` implementations. All three are off by default, which keeps migration from Xamarin simple.

His recommendation is to leave them off in Debug so problems surface early, and turn them on for Release with an `#if DEBUG` block so users aren't greeted by a crash. It's a small change worth making before you ship.
