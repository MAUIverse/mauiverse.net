---
title: "Stop Repeating .NET MAUI Setup: Automate It with Syncfusion .NET CLI"
link: https://www.syncfusion.com/blogs/post/syncfusion-dotnet-cli-for-maui
description: "Syncfusion introduces its .NET CLI, a global tool that creates MAUI projects with selected Syncfusion controls, adds packages to existing apps and configures AI assistants. It's a seven-minute overview if you start a lot of proofs of concept and want the setup scripted."
date: 2026-11-25
author: syncfusion
contentType: article
---

Evaluating a control usually means creating a project, installing packages, registering the control and checking it runs. The Syncfusion .NET CLI aims to script those steps. It installs as a global tool (`dotnet tool install -g Syncfusion.DotNet.Cli`) and is used through an interactive menu with `sf`, or directly from the terminal.

For new projects, `sf new maui -n MyApp --control datagrid` generates an app with the DataGrid package, its configuration and a sample implementation, and you can list several controls at once. The post names others the CLI supports, including AI AssistView, charts, Scheduler, Kanban and PDF Viewer, and notes that the list depends on your CLI version. For existing apps, `sf add maui datagrid` adds the NuGet reference. The post is explicit that this doesn't generate control files unless you also use `--control` with a path.

The last section covers AI-assisted development. `sfdotnet mcp init` configures the Syncfusion MCP server so coding assistants can reach its documentation, and a separate command installs Syncfusion Skills. It's a vendor tool for Syncfusion's commercial controls, so it's mainly useful if you already use or are trialing them.
