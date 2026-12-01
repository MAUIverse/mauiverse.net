---
title: "Building a Cross-Platform Credential Manager in .NET MAUI"
link: https://shaunebu.com/Details/9feacb47-8a1c-40f5-a44d-b48e78eadae8
description: "Jorge Perales Diaz designs a central credential manager for .NET MAUI that puts passwords, passkeys, biometrics, and enterprise sign-in behind one abstraction. The architecture covers Android, iOS, macOS, and Windows, with token refresh, multiple accounts, and offline scenarios along the way."
date: 2026-07-10
author: jpd21122012
contentType: article
---

Authentication code tends to sprawl. An app starts with a login page and `SecureStorage`, then picks up Google or Apple sign-in, Entra ID, passkeys, Face ID, and Windows Hello, and soon the logic is scattered across services. Jorge's answer is a single credential manager that the rest of the app talks to, so business logic never touches platform APIs directly.

The article sketches the design in layers: an `ICredentialManager` contract registered through dependency injection, a `UserCredential` model with a credential type, and native providers underneath for each platform (Android Credential Manager, Authentication Services on Apple platforms, and Windows Hello with WebAuthn). From there he covers secure storage, multiple accounts with an active one, password autofill, biometric checks before credentials are returned, passkeys, session restoration, token refresh, and offline sign-in.

He also shows how a runtime application self-protection (RASP) layer can sit in front of the manager, so credential requests can depend on whether the device is trusted. Security-minded teams building banking, healthcare, or other enterprise apps will find the lifecycle and "never do this" lists a practical checklist.
