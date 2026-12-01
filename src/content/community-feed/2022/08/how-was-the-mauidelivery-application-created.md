---
title: "How was the MAUIDelivery application created?"
link: https://devs.school/how-was-the-mauidelivery-application-created/
description: "Héctor Pérez opens his new English-language site by dissecting MAUIDelivery, his entry for the .NET MAUI Beautiful UI Challenge. The post goes through the app page by page and explains the XAML tricks behind its look."
date: 2022-08-30
author: hprez21
contentType: article
---

MAUIDelivery is a food-delivery UI built as a weekend project, and Héctor is upfront about its rough edges: the data is preloaded on each screen, the map is only a placeholder image, and styles could be moved into resource dictionaries or the app refactored to MVVM. The focus is the visual design.

Each page is annotated with the techniques it uses:

- **Login and sign-up:** a Lottie animation through `SKLottieView`, a `Frame` with rounded corners, custom fonts, and FontAwesome glyphs as icons.
- **Stores page:** a search box built from an icon and an `Entry`, cards with shadows, and a gradient `Border` stroke around each business logo.
- **Address picker:** a named `Frame` that slides up and down using `TranslateTo` and the window height captured in `OnSizeAllocated`.

The post continues through the store, menu, products, and payment screens. If you're looking for ideas to make your own .NET MAUI screens feel less default, there's plenty to borrow here.
