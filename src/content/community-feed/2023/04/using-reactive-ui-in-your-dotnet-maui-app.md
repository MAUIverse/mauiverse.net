---
title: "Using Reactive UI in Your .NET MAUI App"
link: https://mallibone.com/post/rxui-maui-101
description: "Mark Allibone rewrites the .NET MAUI Hello World app with ReactiveUI to cover bindings, commands, an observable timer and dependency injection. His verdict on whether it's ready for .NET MAUI is a spoiler in the opening paragraph."
date: 2023-04-25
author: mallibone
contentType: article
---

ReactiveUI is one of Mark's favourite MVVM libraries for C#, so he checks how well it works in a .NET MAUI app. He starts from a new project with the ReactiveUI .NET MAUI and ReactiveUI Fody packages, then moves the logic out of the view and into a ViewModel.

The key pieces:

- **ViewModel setup:** inherit from `ReactiveObject` and use the `[Reactive]` and `[ObservableAsProperty]` attributes from Fody to cut down on property boilerplate.
- **Commands and bindings:** a `ReactiveCommand` handles the button click, and the counter value drives the button text.
- **Timer sample:** an `Observable.Timer` inside `WhenActivated` updates a greeting every second and is disposed when the user navigates away.
- **Dependency injection:** register the page and ViewModel in `MauiProgram.cs`, then inject the ViewModel into a `ReactiveContentPage<T>`.

It's a practical starting point if you know MVVM and want to see how the reactive approach fits with the MAUI project template. The complete sample is on GitHub.
