---
title: "Replicate a bank application UI using .NET MAUI"
link: https://vladislavantonyuk.github.io/articles/Replicate-a-bank-application-UI-using-.NET-MAUI/
description: "Vladislav Antonyuk recreates the Ukrainian Monobank mobile app's UI from a Dribbble design as his MAUI UI July contribution. The article follows the build from the gradient background to a three-page CarouselView."
date: 2022-07-21
author: VladislavAntonyuk
contentType: article
---

Prompted by Matt Goldman's MAUI UI July challenge, Vladislav picked a Dribbble design of the Monobank app and rebuilt it in .NET MAUI.

The build starts with a `LinearGradientBrush` for the background. The main page is a single `CarouselView` with three subpages, Rewards, Main, and Card, which have different layouts. A `DataTemplateSelector` picks the right `DataTemplate` for each page. The Rewards page uses a `CollectionView` with a three-column `GridItemsLayout`, and he points out that setting `ItemSizingStrategy` to `MeasureFirstItem` helps performance when every item is the same size. The Main page shows the card balance and transactions grouped by date, and the last page shows the card.

It's a good example of turning a visual design into XAML, and the project is on GitHub if you want to explore it.
