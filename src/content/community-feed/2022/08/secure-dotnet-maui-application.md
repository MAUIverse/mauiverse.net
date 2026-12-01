---
title: "Secure .NET MAUI application"
link: https://vladislavantonyuk.github.io/articles/Secure-.NET-MAUI-application/
description: "Vladislav Antonyuk shows how to hide a .NET MAUI app's content when it's minimized or captured in a screenshot, which matters for banking and health apps. The article covers Android's secure window flag and a blur overlay for iOS and MacCatalyst."
date: 2022-08-06
author: VladislavAntonyuk
contentType: article
---

Apps that show sensitive data, like banking or health apps, often need to safeguard their content when the app is minimized or a screenshot is captured. This post covers a platform-specific approach for each side.

On Android, the answer is `FLAG_SECURE` on the window. In `MainActivity`, `OnPause` sets `WindowManagerFlags.Secure` and `OnResume` clears it, so the content is protected whenever the app isn't active. On iOS and MacCatalyst, the idea is similar but uses a view. `OnResignActivation` adds a `UIVisualEffectView` with a blur effect to the key window, tags it, and `OnActivated` removes it again.

Each snippet is short enough to drop into an existing app, and the full code is on GitHub.
