---
title: "Loading MudBlazor components dynamically at runtime in .NET MAUI"
link: "https://vladislavantonyuk.github.io/articles/Loading-MudBlazor-components-dynamically-at-runtime-in-.NET-MAUI/"
description: "Vladislav Antonyuk explores modular Blazor Hybrid interfaces using Razor Class Library plugins, AssemblyLoadContext, DynamicComponent, and the host's MudBlazor services."
date: "2025-11-12"
author: "VladislavAntonyuk"
contentType: "article"
---

This article looks at loading UI components from an external assembly in a MAUI Blazor Hybrid application. Vladislav Antonyuk starts with a Razor Class Library that references the same MudBlazor version as its host.

The discussion then connects assembly loading to Blazor's `DynamicComponent` and explains how dynamically rendered components use the host's dependency-injection container. Shared theme, dialog, and snackbar providers complete the example.

It is an introduction to the moving parts involved in a modular Hybrid interface, including assembly lifetime and consistent service registration.
