---
title: "Extend .NET MAUI application with iOS Extensions"
link: https://vladislavantonyuk.github.io/articles/Extend-.NET-MAUI-application-with-iOS-Extensions/
description: "Vladislav Antonyuk extends a small .NET MAUI app with an iOS Share app extension, so the app can appear in the system share sheet. The post is a brief checklist built around two project-file changes, with a YouTube video for anyone who prefers to follow along."
date: 2022-08-09
author: VladislavAntonyuk
contentType: article
---

App extensions let your app reach beyond its own window, surfacing functionality while people use other apps or the system. This post shows how to add one, an iOS Share extension, to a .NET MAUI project.

The steps are short. Create the MAUI project, add a Xamarin iOS application, then add an App Extension that targets it. From there, the extension's `.csproj` is switched to an SDK-style project with `IsAppExtension` set, and the MAUI project references it with a `ProjectReference` marked as an app extension. The temporary Xamarin iOS app can then be deleted.

It's a good reference if you need a share target and want to see exactly which project settings make the extension build alongside a MAUI app. The full code is on GitHub.
