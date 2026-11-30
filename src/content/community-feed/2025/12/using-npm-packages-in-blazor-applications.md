---
title: "Using npm Packages in Blazor Applications"
link: "https://medium.com/blazor-maui-hybrid-development/using-npm-packages-in-blazor-applications-ed75502be476"
description: "Ruslan Dudchenko shows how to bundle npm dependencies with Vite in a Razor Class Library and expose the generated assets to Blazor through the normal .NET build."
date: "2025-12-28"
author: "dudchenko610"
contentType: "article"
---

This article integrates an existing JavaScript package into Blazor by placing its npm and Vite setup in a separate Razor Class Library. The library produces a bundled JavaScript asset that the application can call through JS interop.

Ruslan Dudchenko demonstrates the approach with `simple-statistics`, connecting the frontend build to MSBuild and exposing its output through the Razor SDK's static web assets. The example also explains which dependency and generated-output folders belong outside source control.

An accompanying repository contains the complete project structure and build integration.
