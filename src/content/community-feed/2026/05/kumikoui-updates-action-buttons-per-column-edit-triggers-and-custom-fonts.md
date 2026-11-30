---
title: "KumikoUI Updates - Action Buttons, Per-Column Edit Triggers, and Custom Fonts"
link: "https://ston.is/blog/maui/kumiko-ui-updates-may-2026/"
description: "Michael Stonis introduces three KumikoUI updates: command-driven action buttons in grid rows, column-specific editing triggers, and explicit registration of CJK and icon fonts."
date: "2026-05-05"
author: "michaelstonis"
contentType: "article"
---

Michael Stonis reviews three releases of his canvas-drawn DataGrid for .NET MAUI. The updates address common requirements that emerged as KumikoUI started being used in real applications.

Action-button columns add row-level commands such as editing, deleting, or opening details. Column-specific `EditTriggers` let individual columns override the grid's editing behaviour. A new `SkiaFontRegistrar` provides named typeface registration for fonts that Android's default Skia font lookup does not expose correctly.

The updated sample demonstrates the editing combinations, Japanese headers, and icon-font rendering.
