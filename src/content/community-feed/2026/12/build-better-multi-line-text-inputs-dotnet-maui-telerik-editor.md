---
title: "Build Better Multi-Line Text Inputs in .NET MAUI with Telerik Editor"
link: https://www.telerik.com/blogs/build-better-multi-line-text-inputs-net-maui-telerik-editor
description: "Héctor Pérez builds a product-review form with Telerik's RadEditor, adding a clear button, a line-growth limit, and validation messages on top of MAUI's standard Editor. The walkthrough also binds a character counter, a publish command, and a custom border so the control matches the rest of the page."
date: 2026-12-14
author: hprez21
contentType: article
---

A stock .NET MAUI `Editor` can take multi-line text, show a placeholder, and cap length. Comment forms and ticket descriptions often want more: a way to clear the field, a visible error, and a cap on how tall the box grows. Héctor's sample uses `telerik:RadEditor` with `MaxLines="6"`, a placeholder, and `Text` bound to a CommunityToolkit.Mvvm view model. `MaxLength` of 300 pairs with a `CharacterCountText` property that updates through `[NotifyPropertyChangedFor]`.

Validation is built into the control. Bind `IsValueValid` and set `ValidationErrorMessage`; if the review is shorter than 20 characters, publish sets `IsReviewValid` to false and the editor shows the error. Typing again clears it in `OnReviewTextChanged`. A successful publish creates a `Review` record, shows it in a `Border` card, and empties the editor. `BorderBrush`, `BorderThickness`, and `CornerRadius` are the theming knobs at the end.

It's a commercial control, so you'll need the Telerik package and a trial or license. If your forms have already outgrown the built-in Editor, the review page is a compact recipe you can adapt.
