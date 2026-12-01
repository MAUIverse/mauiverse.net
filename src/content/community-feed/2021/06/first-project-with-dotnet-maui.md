---
title: "The first project with .NET MAUI"
link: https://vladislavantonyuk.github.io/articles/The-first-project-with-.NET-MAUI/
description: "Vladislav Antonyuk migrates his Xamarin.Forms KanbanBoard app to .NET MAUI and documents each step. It covers moving platform code into a single project, updating namespaces, and three deployment issues he ran into along the way."
date: 2021-06-14
author: VladislavAntonyuk
contentType: article
---

This early walkthrough from June 2021 takes a real Xamarin.Forms app, KanbanBoard, and moves it to the single-project model that .NET MAUI introduced.

After checking the environment with MAUI Check, Vladislav edits the solution, removes the platform projects, and creates a `Platforms` folder with Android, iOS, MacCatalyst, Windows, and Tizen subfolders. He then lists which files to copy into each one, such as `AndroidManifest.xml`, `Info.plist`, and `Package.appxmanifest`, and gives replacement code for `MainActivity`, `MainApplication`, `AppDelegate`, and the Windows app files. Back in the shared code, he replaces Xamarin.Forms references with Microsoft.Maui, adds `MauiProgram.cs`, updates the XAML namespace, and edits the `.csproj`, noting that Resizetizer NT now handles images and fonts.

The closing "Issues" section is useful reading: Android and iOS device deployment only worked once he set `RuntimeIdentifiers`, and generating the Windows Appx needed extra csproj settings. Since this was written during the preview period, treat the exact steps as a snapshot in time.
