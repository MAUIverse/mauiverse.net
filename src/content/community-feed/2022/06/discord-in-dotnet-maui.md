---
title: "Discord in MAUI"
link: https://www.kapa.dev/blog/discord-in-maui
description: "Tylah Kapa recreates a basic version of Discord's chat screen in .NET MAUI as a beginner-level entry for MAUI UI July. The walkthrough covers a Shell title bar, a BindableLayout message list, and a grid-based input row."
date: 2022-06-17
author: tkapa
contentType: article
---

As a newcomer to .NET MAUI, Tylah Kapa took Matt Goldman's MAUI UI July suggestion to rebuild the UI of an app she uses daily, and picked Discord's chat view. She splits the screen into three parts: the header, the chat, and the user input.

The header uses `Shell.TitleView` with buttons built from `FontImageSource` and Material Icons glyphs. Messages come from mock data in the view model and render through a `BindableLayout` template, with circular profile pictures built using the `Frame` approach from the docs. The input row is a `Grid` of buttons and an entry.

It's a friendly, beginner-level read with a GitHub repository to follow along, and the post ends with the YouTube resources that helped along the way.
