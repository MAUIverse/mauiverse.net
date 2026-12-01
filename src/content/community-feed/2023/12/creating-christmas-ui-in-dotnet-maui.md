---
title: "Creating Christmas UI in .NET MAUI"
link: https://askxammy.com/creating-christmas-ui-in-net-maui/
description: "Leomaris Reyes closes out 2023 by replicating a Christmas-themed Dribbble design in XAML. The layout is short enough to finish in one sitting, which makes it a good warm-up for UI practice."
date: 2023-12-29
author: LeomarisReyes
contentType: article
---

This festive exercise keeps the XAML approachable. The page uses a `VerticalStackLayout` as its main layout and a white `ContentPage` background that stays the same in light and dark mode.

Leomaris breaks the design into blocks, starting with a picture of Santa Claus. She uses the `Aspect` property set to `Fill` to control how the image sits in its space, and encourages you to try other values to see how they change the result. The final block is made up of a main description, a secondary description and a Discover button.

One small tip is worth keeping: the character sequence `&#10;` inside a string inserts a line break in the text. The article also links to her earlier posts on `VerticalStackLayout` and image scaling if you want more background on those pieces.
