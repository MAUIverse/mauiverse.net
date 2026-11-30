---
title: "Build This Secret Santa UI in .NET MAUI"
link: https://www.telerik.com/blogs/build-secret-santa-ui-net-maui
description: "Telerik's latest .NET MAUI UI recreation turns a Dribbble Secret Santa design into two screens, with a countdown card, a name entry and a wishlist. It's a five-minute festive exercise using Grid layouts and Telerik UI for .NET MAUI controls."
date: 2026-11-23
author: LeomarisReyes
contentType: article
---

This one follows the same format as the other UI replications on the Telerik blog: split the design into numbered blocks, explain each with code, and show a screenshot after every step. The target is a Christmas-themed "Find My Santa" screen from Dribbble, built as a page with a header, invitation details and a wishlist step.

The header is just a logo image, a Santa image and a welcome label inside a `VerticalStackLayout`. The invitation block is the most involved part. The countdown timer sits in a rounded Telerik `RadBorder` card, laid out with a five-row, three-column Grid, with a second border for the red header strip, followed by a name field and a Join button. The article then moves on to the wishlist step.

It's a good practice project if you want to turn a mockup into XAML. The Telerik controls need a license or trial.
