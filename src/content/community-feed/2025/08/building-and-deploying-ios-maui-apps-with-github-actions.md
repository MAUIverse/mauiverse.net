---
title: "Building and Deploying iOS MAUI Apps with GitHub Actions"
link: "https://praeclarum.org/2025/08/19/maui-cicd.html"
description: "Frank Krueger builds an iOS MAUI delivery pipeline with GitHub Actions, covering the macOS and Xcode environment, .NET workloads, signing assets, and App Store uploads."
date: "2025-08-19"
author: "praeclarum"
contentType: "article"
---

Frank Krueger documents the steps needed to build, sign, and distribute a MAUI iOS application with GitHub Actions. The guide begins by selecting compatible macOS, Xcode, and .NET versions and installing the required workloads.

It then covers importing distribution certificates and provisioning profiles into the build environment, creating a signed package, and uploading it to TestFlight and the App Store. The workflow keeps the main version choices together so the setup can be adapted for other applications.

Read the original post for the complete workflow fragments and signing configuration.
