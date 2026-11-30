---
title: "Simplifying Implicit and Global XML Namespaces in .NET 10 for .NET MAUI"
link: "https://askxammy.com/simplifying-implicit-and-global-xml-namespaces-in-net-10-for-net-maui/"
description: "Leomaris Reyes demonstrates .NET MAUI 10's global and implicit XML namespaces, reducing repeated XAML declarations while explaining when explicit prefixes are still useful."
date: "2025-09-11"
author: "LeomarisReyes"
contentType: "article"
---

This article introduces the namespace simplifications added during the .NET MAUI 10 previews. Leomaris Reyes shows how project-wide namespace registration can make application types available across XAML files without repeating the same declarations on every page.

The walkthrough also covers the opt-in implicit default namespace and registering application namespaces in `GlobalXmlns.cs`. Examples compare the older declarations with the reduced form, while noting that explicit prefixes remain useful when two libraries expose types with the same name.
