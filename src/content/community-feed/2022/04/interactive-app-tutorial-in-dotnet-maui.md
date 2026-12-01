---
title: "Interactive app tutorial in .NET MAUI"
link: https://vladislavantonyuk.github.io/articles/Interactive-app-tutorial-in-.NET-MAUI/
description: "Vladislav Antonyuk builds a first-run tutorial overlay for a .NET MAUI app using the Popup from CommunityToolkit.Maui. The idea is a transparent popup with tips positioned over the real controls."
date: 2022-04-02
author: VladislavAntonyuk
contentType: article
---

First impressions matter, and apps with less obvious features often need a way to point things out. Vladislav's approach is to put a transparent popup on top of the page and place short hints over the controls they describe.

The article uses the `Popup`, the first control in CommunityToolkit.Maui Preview 8 built on the new handler architecture. Because a popup needs a navigation stack, the main page is wrapped in a `NavigationPage`. The popup itself is plain XAML: a `Grid` with placeholder rectangles and labels, such as a note explaining what the counter button does. To show it when the app starts, the code calls `ShowPopup` from `OnHandlerChanged`, once the handler is ready.

It's a compact pattern you can adapt for onboarding screens or contextual help, and the sample code is on GitHub.
