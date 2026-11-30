---
title: "Migrating MaterialFrame to MAUI Handlers: A StackBlur Story"
link: "https://sharpnado.com/migrating-materialframe-to-maui-handlers-a-stackblur-story/"
description: "Jean-Marie Alfonsi describes migrating Sharpnado.MaterialFrame to MAUI handlers and replacing its Android RenderScript blur implementation with StackBlur."
date: "2025-10-06"
author: "roubachof"
contentType: "article"
---

Jean-Marie Alfonsi's MaterialFrame migration became a deeper rewrite when Android blur behaviour exposed problems with the old RenderScript implementation on devices using 16 KB memory pages.

The post explains the move from renderer property-change logic to MAUI handler mappings across the supported platforms. On Android, it follows the choice of a CPU-based StackBlur implementation to replace the previous blur backend.

It is a practical account of updating a UI library's architecture while dealing with a native-platform compatibility issue.
