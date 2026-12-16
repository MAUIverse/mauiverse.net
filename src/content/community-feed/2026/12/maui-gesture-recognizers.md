---
title: "Exploring Gesture Recognizers in .NET MAUI"
link: https://tonyedwardspz.co.uk/blog/maui-gesture-recognizers/
description: "Tony Edwards built a .NET MAUI 11 gestures demo with a page each for tap, swipe, long press, pan, pinch, and drag and drop, plus a live event log. He calls out the details that bite in real layouts, including Android ignoring MinimumPressDuration and pan/pinch totals that are relative to the current gesture."
date: 2026-12-14
author: tonyedwardspz
contentType: article
---

Gestures click when you can try them. Tony's [MAUI Gestures Demo](https://github.com/tonyedwardspz/maui-gestures-demo) targets Android today and gives each recognizer its own page: an interactive pad, timestamps, and XAML you can copy. The pattern is the same everywhere — add a recognizer to any `View`'s `GestureRecognizers` collection, configure it, then handle events or bind a command.

A few notes are easy to miss in the docs. Putting single-tap and double-tap on the same view raises the single-tap event first; if that action can't be undone, keep the gestures on separate elements. Swipe fires once after `Threshold` (100 device-independent units by default); if you need a stream of updates, use pan. Long press in MAUI 11 has `MinimumPressDuration`, but Android ignores that property and uses the system timeout. Pan's `TotalX`/`TotalY` are measured from the start of the current gesture, so you save the card's translation when the pan starts. Pinch's `e.Scale` is the change since the previous update, so you multiply it into the current scale. Attach pan and pinch to a stationary parent, and handle `Canceled` as well as `Completed`.

Drag and drop needs a `DragGestureRecognizer` on the source and a `DropGestureRecognizer` on the target. `DropCompleted` on the source doesn't mean the target received the payload. Tony also flags the usual layout traps: gestures fighting a `ScrollView`, recognizers that never fire because a label is sitting on top, and the fact that a swipe isn't discoverable unless you offer a visible alternative. Start with the long-press page if you want the platform notes to show up in the timestamps.
