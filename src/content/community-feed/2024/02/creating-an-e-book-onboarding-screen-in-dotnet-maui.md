---
title: "Creating an E-Book Onboarding Screen in .NET MAUI"
link: https://askxammy.com/creating-an-e-book-onboarding-screen-in-net-maui/
description: "Leomaris Reyes recreates an e-book onboarding design from Dribbble in XAML, building it up one block at a time. It's a hands-on exercise for anyone who wants to get faster at turning a visual design into a .NET MAUI page."
date: 2024-02-22
author: LeomarisReyes
contentType: article
---

Turning a static design into XAML is a skill that improves with repetition, and this walkthrough gives you a compact piece to practise on. Leomaris splits the original Dribbble design into blocks and builds each one in order, marking exactly where each snippet belongs in the page.

The screen starts with a `Grid` as the main layout. Step one adds a main image, a title and a blue decorative bar, which she draws with a `Line` shape instead of a `BoxView`. Step two covers the description, a skip option and a circular button. For the button, she gives `HeightRequest` and `WidthRequest` the same value and sets `CornerRadius` to half of that.

Along the way she points to her earlier articles on light and dark mode, `Grid`, custom fonts and circle buttons, so you can follow up on any piece that's new to you. The finished project is on GitHub if you'd rather read the full code than build it step by step.
