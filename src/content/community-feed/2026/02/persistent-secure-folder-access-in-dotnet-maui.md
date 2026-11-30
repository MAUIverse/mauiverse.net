---
title: "Persistent secure folder access in .NET MAUI"
link: "https://vladislavantonyuk.github.io/articles/Persistent-secure-folder-access-in-.NET-MAUI/"
description: "Vladislav Antonyuk discusses retaining access to user-selected folders in MAUI, using iOS security-scoped bookmarks, Android persistable URI permissions, and a shared storage abstraction."
date: "2026-02-14"
author: "VladislavAntonyuk"
contentType: "article"
---

Remembering a folder path does not necessarily preserve permission to use it after an application restarts. Vladislav Antonyuk examines how mobile storage restrictions affect applications that work with folders outside their own sandbox.

The article discusses security-scoped bookmarks on iOS and persistable URI permissions on Android. It then outlines a shared storage service that represents a selected folder with a handle and resolves that handle when access is needed.

The example connects these platform details to workspace and plugin scenarios where users should not have to reselect the same folder on every launch.
