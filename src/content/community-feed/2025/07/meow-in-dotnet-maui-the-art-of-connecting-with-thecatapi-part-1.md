---
title: "Meow in .NET MAUI: The art of connecting with TheCatAPI (Part 1)"
link: "https://danielmonettelli.github.io/blog/posts/meow-dotnet-maui-the-art-of-connecting-with-thecatapi-part-1/"
description: "Daniel Monettelli explains how his Meow app talks to TheCatAPI through a service abstraction, with examples for fetching cat images, saving favourites, and removing them."
date: "2025-07-24"
author: "danielmonettelli"
contentType: "article"
---

Daniel Monettelli opens his Meow app series by separating API communication from the screens that display its results. An `ICatService` contract describes the operations the UI needs, while `CatService` implements the requests to TheCatAPI.

The article walks through retrieving random images, working with favourites, and browsing breed information using GET, POST, and DELETE requests. It explains the structure through actual app interactions and links the accompanying repository.

This first instalment establishes the service layer that the later design, viewmodel, and offline-storage articles build on.
