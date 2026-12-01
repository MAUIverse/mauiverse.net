---
title: "NuGet: tsjdevapps.MauiControlsLib"
link: https://www.tsjdev-apps.de/nuget-tsjdevapps-mauicontrolslib/
description: "Sebastian Jensen veröffentlicht mit tsjdevapps.MauiControlsLib eine Controls-Bibliothek für .NET MAUI, deren Controls mit der GraphicsView selbst gezeichnet werden. Der kurze Beitrag zeigt die Einrichtung und die ersten beiden Controls, InitialsControl und RatingControl."
date: 2023-10-18
author: tsjdev-apps
contentType: article
---

Sebastians Apps in den Stores laufen noch auf Xamarin.Forms und sollen auf .NET MAUI umgestellt werden. Dafür portiert er seine bisherigen Controls und zeichnet sie dabei mit der `GraphicsView` neu, statt nur die Logik zu übernehmen. Das Ergebnis liegt jetzt als NuGet-Paket vor.

Die Einrichtung ist kurz: Paket hinzufügen, in der `MauiProgram.cs` `UseMauiControlsLib()` auf dem `MauiAppBuilder` aufrufen und in XAML den Namespace `http://www.tsjdev-apps.de/controls/maui` einbinden. Aktuell gibt es zwei Controls, das `InitialsControl` und das `RatingControl`, die auf Android, iOS, macOS und Windows verfügbar sind. Beide Controls stehen bisher als XAML-Controls zur Verfügung.

Der Quellcode liegt auf GitHub. Wünsche für weitere Controls kannst du als Issue einstellen, und auch eigene Beiträge sind ausdrücklich willkommen.
