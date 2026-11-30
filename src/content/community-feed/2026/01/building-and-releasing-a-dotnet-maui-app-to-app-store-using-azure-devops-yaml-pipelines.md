---
title: "Building and Releasing a .NET MAUI App to App Store Using Azure DevOps YAML Pipelines"
link: "https://medium.com/blazor-maui-hybrid-development/building-and-releasing-a-net-maui-app-to-app-store-using-azure-devops-yaml-pipelines-ad66e5e44dd6"
description: "Ruslan Dudchenko walks through signing and releasing a .NET MAUI iOS app with Azure DevOps YAML pipelines, including Apple certificates, provisioning profiles, App Store Connect, and TestFlight uploads."
date: "2026-01-18"
author: "dudchenko610"
contentType: "article"
---

Ruslan Dudchenko continues his mobile release series with the iOS side of an Azure DevOps pipeline. The guide explains how distribution certificates, App IDs, provisioning profiles, and private keys fit together before an automated build can be signed.

It covers preparing Apple Developer and App Store Connect, exporting signing material, configuring the Azure DevOps service connection, and creating an App Store Connect API key. The pipeline section then brings build configuration, versioning, signing, and TestFlight delivery together.

Read the source for the complete YAML and the project settings needed to adapt the workflow to your own application.
