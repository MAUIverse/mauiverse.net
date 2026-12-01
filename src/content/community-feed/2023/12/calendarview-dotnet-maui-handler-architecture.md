---
title: "Creating a CalendarView with .NET MAUI Handler Architecture"
link: https://vladislavantonyuk.github.io/articles/Creating-CalendarView-with-.NET-MAUI-Handler-architecture/
description: "Vladislav Antonyuk builds a CalendarView control for .NET MAUI by wrapping the native calendar on each platform through handlers. The article uses a trimmed-down `ICalendarView` interface to show how the pattern works from shared code to platform implementations."
date: 2023-12-24
author: VladislavAntonyuk
contentType: article
---

Calendars are a good test of a cross-platform framework, since users expect smooth interaction and native performance. Vladislav argues that the Handler architecture is the right tool: instead of composing labels and buttons in a grid, you wrap the platform's own control.

He defines an `ICalendarView` interface, implements a `CalendarView` with bindable properties like first day of week, min and max date, and selected date, and puts shared mapping logic in a partial `CalendarHandler`. Platform handlers follow:

- **iOS and Mac Catalyst:** `UICalendarView`
- **Windows:** a platform-specific handler in `Platforms\Windows`
- **Android:** the older `Android.Widget.CalendarView`, which isn't Material Design and lacks some features

Handlers are then registered with `ConfigureMauiHandlers`. The post opens with a holiday greeting and a mention of the World Explorer AI tour guide app built for .NET Conf 2023 Ukraine, so you'll have to scroll a little before reaching the calendar. The full sample is on GitHub.
