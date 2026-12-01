---
title: "Adding Application Insights to a .NET MAUI App"
link: https://vladislavantonyuk.github.io/articles/Adding-Application-Insights-to-.NET-MAUI-Application/
description: "Vladislav Antonyuk makes the case for Application Insights as an analytics and diagnostics option for .NET MAUI apps, with AppCenter as the comparison point. The article covers creating the Azure resource, installing the logging package, and tracking events and exceptions through `ILogger`."
date: 2023-09-05
author: VladislavAntonyuk
contentType: article
---

Why is it worth wiring analytics into a MAUI app at all? Vladislav starts there, arguing that understanding user behavior and diagnosing problems quickly are part of shipping a good app. He then compares Application Insights with AppCenter, which many Xamarin developers had treated as the default, and positions Application Insights as the option with deeper analytics and performance monitoring.

The integration itself is short:

1. Create an Application Insights resource in the Azure portal and copy its connection string.
2. Add the `Microsoft.Extensions.Logging.ApplicationInsights` package.
3. Initialize it in the app with that connection string.
4. Log events with `LogInformation` and exceptions with `LogError` through an injected `ILogger`.

If you're weighing telemetry options for a MAUI app, this gives you a concrete starting point. A GitHub repository with the full code is linked at the end.
