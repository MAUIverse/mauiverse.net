---
title: "Erstellung eines Gauge Controls mit SkiaSharp in .NET MAUI"
link: https://www.tsjdev-apps.de/erstellung-eines-gauge-controls-mit-skiasharp-in-net-maui/
description: "Sebastian Jensen baut Schritt für Schritt ein eigenes Gauge-Control für .NET MAUI, das auf SkiaSharp und einer animierten Nadel basiert. Der Beitrag ist ein guter Startpunkt, wenn du eigene Zeichen-Controls ohne fertige UI-Bibliothek umsetzen möchtest."
date: 2024-08-07
author: tsjdev-apps
contentType: article
---

Ein Tacho oder Messinstrument ist in keiner Standard-Controlbibliothek enthalten, mit SkiaSharp lässt es sich aber selbst zeichnen. Der Beitrag geht den Weg von der leeren .NET-MAUI-App bis zum fertigen Control durch.

Als Basis dient das NuGet-Paket `SkiaSharp.Views.Maui.Controls` (im Beitrag in Version 2.88.8), das mit `.UseSkiaSharp()` in der `MauiProgram.cs` registriert wird. Die Klasse `GaugeView` erbt von `SKCanvasView`, definiert Konstanten und Bindable Properties und zeichnet in `OnPaintSurface` Hintergrund, Segmente, Nadel, Schraube und Beschriftungen mit eigenen Methoden. Zum Schluss sorgen `OnValueChanged` und `AnimateNeedleAsync` dafür, dass sich die Nadel animiert auf den neuen Wert bewegt.

Eine Beispielseite mit Schaltflächen zum Erhöhen und Verringern des Werts zeigt das Ergebnis, im Beitrag auf Windows. Der vollständige Code liegt im [GitHub-Repository](https://github.com/tsjdev-apps/gaugeview.maui), sodass du ihn direkt ausprobieren und anpassen kannst.
