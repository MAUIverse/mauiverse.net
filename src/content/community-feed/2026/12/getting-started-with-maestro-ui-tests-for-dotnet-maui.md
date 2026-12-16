---
title: "Getting Started with Maestro UI Tests for .NET MAUI"
link: https://www.tsjdev-apps.de/erste-schritte-mit-maestro-ui-tests-fuer-dotnet-maui/
description: "Sebastian Jensen shows how Maestro YAML flows can open a .NET MAUI app, tap native controls, and assert what the user actually sees on Android and iOS. The sample keeps unit tests in a net10.0 Core library and drives MAUI Tasks through AutomationIds and accessibility descriptions."
date: 2026-12-09
author: tsjdev-apps
contentType: article
---

A ViewModel test can prove that an empty title is rejected. It can't prove that tapping Save shows the validation message and leaves the form open. Sebastian's post is a local-first Maestro setup for that second question: Maestro never sees your C# types; it talks to the native UI hierarchy MAUI produces. The sample app, MAUI Tasks, is deliberately small — three in-memory tasks, add, complete, delete, and inline validation — with no backend to reset.

The solution splits a MAUI app from a `net10.0` Core library so xUnit tests can run without an emulator. Flows live in YAML, not in a .NET test project. Each flow starts with `launchApp` and `clearState: true`, then asserts a known screen. Important controls get `AutomationId`s such as `SaveTaskButton`; list rows also use `SemanticProperties.Description` so a flow can delete "Write UI tests" instead of "the second Delete button." After Save, the add-task flow checks that the list is back, the entry is gone, and the new title is visible, using `scrollUntilVisible` instead of fixed sleeps.

Android runs from Windows with an emulator, Java 17+, and helper scripts that build a self-contained APK (`EmbedAssembliesIntoApk=true`) so Fast Deployment doesn't leave the installed app dependent on extra files. The same five flows run on the iOS simulator from a Mac; a shared YAML file still needs a look at iOS accessibility, scrolling, and keyboard dismissal. Sebastian is clear that emulators don't replace a pass on a real Android device and iPhone before release. The German article, the repo, and the local runners are linked from the original post; there's also an English write-up on Medium if you want that language.
