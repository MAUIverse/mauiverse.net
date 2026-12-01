---
title: "Multi-Window Support in .NET MAUI"
link: https://vladislavantonyuk.github.io/articles/.NET-MAUI-Multi-Window-support/
description: "Vladislav Antonyuk shows how .NET MAUI Preview 11 made multi-window apps possible with just a couple of lines of code. The short walkthrough also covers the iOS and Mac Catalyst configuration you need before a second window will open."
date: 2021-12-30
author: VladislavAntonyuk
contentType: article
---

Multi-window support landed quietly in .NET MAUI Preview 11, and this short post shows how little code it takes to use it. Opening a second window means creating a `Window` around a page and handing it to `Application.Current?.OpenWindow`; closing one is a single `CloseWindow` call, either for the current window or for a specific instance from the `Windows` collection.

The part that's easy to miss is platform setup. For iOS and Mac Catalyst, Vladislav registers a `SceneDelegate` and adds the scene manifest entries to `Info.plist` so the app opts in to multiple scenes. Screenshots of the result running on iOS and macOS are included, along with a link to the full sample on GitHub.

If you're considering a desktop-style experience for your MAUI app, it's a quick read that gets you to a working second window.
