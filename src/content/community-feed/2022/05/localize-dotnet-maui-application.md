---
title: "Localize .NET MAUI application"
link: https://vladislavantonyuk.github.io/articles/Localize-.NET-MAUI-application/
description: "Vladislav Antonyuk demonstrates localizing a .NET MAUI app with resource files, then goes a step further to switch languages at runtime without a restart. The sample uses English and Ukrainian resources and a small markup extension for clean XAML."
date: 2022-05-26
author: VladislavAntonyuk
contentType: article
---

Localization in .NET MAUI starts the same way as in other .NET apps: resource files. Vladislav adds `AppResources.resx` for the default English strings and `AppResources.uk.resx` for Ukrainian, then references them from XAML with `x:Static`. The article also adds `GenerateSatelliteAssembliesForCore` to the project file so the satellite assemblies are produced.

That setup follows the device language, so changing it requires restarting the app. To let people choose a language inside your app and see the change immediately, he introduces a `LocalizationResourceManager` that implements `INotifyPropertyChanged` and raises it whenever `SetCulture` is called. Bindings to the manager's indexer then update on the fly. A `TranslateExtension` markup extension hides the binding, so a title becomes `{localization:Translate MainPageTitle}`.

If your users should be able to pick a language without leaving the app, the full sample is on GitHub.
