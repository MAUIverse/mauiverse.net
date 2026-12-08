---
title: "Introducing Polyglot.Maui"
link: https://blog.pieeatingninjas.be/blog/2026-12-04-polyglot-maui-localization/
description: "Pieter Nijs packages his long-running MAUI localization pattern as Polyglot.Maui on NuGet. Register a .resx ResourceManager, bind with a Translate markup extension, and let ILocalizationManager keep culture changes and Preferences in sync."
date: 2026-12-04
author: PieEatingNinjas
contentType: article
---

If you've copied the same culture-switching setup into every MAUI app for years, Pieter finally turned that pattern into a library. Polyglot.Maui is the localization approach from his MVVM book, now on NuGet instead of another paste from an old project.

Install `Polyglot.Maui`, then register resources once with `builder.Services.AddPolyglot(AppResources.ResourceManager)`. In XAML, `{polyglot:Translate Welcome}` resolves the key from your `.resx` file. When the user picks a language, call `ILocalizationManager.UpdateUserCulture(...)`; bound translations refresh, and the culture is stored in MAUI Preferences. At startup, `RestorePreviousCulture` brings back the last choice (or a default such as `en-US`) before you build localized UI.

View models that compose translated strings inject `ILocalizedResourcesProvider` and listen for `CultureChangedMessage`, then raise `PropertyChanged` on the computed properties that depend on culture. It's a small surface area aimed at apps that ship in more than one language and don't want to keep re-wiring the plumbing. Source and a demo live on GitHub if you want to try it in a sample before dropping it into production.
