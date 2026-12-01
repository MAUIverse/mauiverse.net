---
title: "Deep Dive: Mastering .NET MAUI Radio Buttons"
link: https://grialkit.com/blog/deep-dive-mastering-net-maui-radio-buttons
description: "Santiago Martinez opens UXDivers' Deep Dives: MAUI Tips & Tricks series with a look at the built-in RadioButton control and how to customize it. The examples come from Grial's pricing page templates and show how to build option cards that carry more than a label."
date: 2024-06-20
author: UXDivers
contentType: article
---

The RadioButton ships with .NET MAUI, but getting past the default look takes a few specific techniques. Santiago Martinez starts with an inconsistency many developers notice: Android has native radio buttons and iOS doesn't, so the default appearance differs between the two. His suggestion is a generic `ControlTemplate` defined in `App.xaml` and applied through the default style, which gives both platforms the same appearance.

The rest of the post goes further and builds radio buttons that present several pieces of information per option, in the style of subscription plans on a pricing page. The approach rests on a few decisions:

- **A model as the `BindingContext`** for each option, which keeps domain data out of XAML and code-behind.
- **A `BindableLayout`** bound to `ItemsSource`, so the ViewModel controls the options and the UI doesn't need touching later.
- **`RadioButtonGroup.GroupName`** on the container to keep the selection mutually exclusive.
- **A separate `CustomRadioButton` file** whose `ControlTemplate` uses `TemplateBinding` to reach properties such as `IsChecked`.

The full XAML, model and ViewModel are in a linked repository, which makes this a handy reference if you need selectable option cards in your own app.
