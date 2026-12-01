---
title: "Lottie Animationen in eine .NET MAUI App integrieren"
link: https://www.tsjdev-apps.de/lottie-animationen-in-eine-net-maui-app-integrieren/
description: "Sebastian Jensen zeigt, wie sich eine Lottie-Animation, hier eine Konfetti-Animation, mit dem Control SKLottieView in eine .NET MAUI App einbinden lässt. Der Beitrag führt von der Suche nach der JSON-Datei bis zum Lauf auf Windows, Android und iOS."
date: 2024-02-21
author: tsjdev-apps
contentType: article
---

Nach einem früheren Beitrag zu Xamarin.Forms setzt Sebastian die Lottie-Integration nun für .NET MAUI um. Lottie ist eine Bibliothek von Airbnb, die in After Effects erstellte Animationen als JSON-Datei nativ auf vielen Plattformen abspielt.

Er sucht sich auf LottieFiles eine kostenlose Konfetti-Animation aus und lädt sie als JSON herunter, wofür ein Account nötig ist. Danach kommt die Datei in den Ordner `Resources/raw`, und das NuGet-Paket für SkiaSharp Extended wird hinzugefügt. Weil es nur als Preview vorliegt, muss in Visual Studio „Include prerelease“ aktiviert sein. In der XAML-Seite reicht dann der SkiaSharp-Namespace und ein `SKLottieView`, dessen `Source` auf die JSON-Datei zeigt. Wiederholung oder einmaliges Abspielen lassen sich über Properties steuern.

Ein Beispielprojekt gibt es im [GitHub-Repository](https://github.com/tsjdev-apps/lottieanimations-maui). Der Beitrag passt gut, wenn du Feedback-Momente wie Konfetti oder Ladeanimationen in deine App bringen willst.
