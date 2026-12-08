---
title: "How to Display Hierarchical Data Using .NET MAUI TreeGrid"
link: https://www.syncfusion.com/blogs/post/net-maui-treegrid
description: "Syncfusion's preview .NET MAUI TreeGrid, part of 2026 Volume 3, combines expandable parent-child rows with typed grid columns. The post builds a project task manager with self-referential TaskID/ParentID binding, multi-column sorting, and nested-collection alternatives."
date: 2026-12-03
author: syncfusion
contentType: article
---

A DataGrid shows columns well but not hierarchy; a TreeView shows hierarchy but not a rich tabular layout. Syncfusion's .NET MAUI TreeGrid (`Syncfusion.Maui.TreeGrid`), introduced as a preview in Essential Studio 2026 Volume 3, sits in between: expandable parent-child rows with text, numeric, date, checkbox, and template columns.

The sample is a project task manager. Each `ProjectTask` carries a `TaskID` and optional `ParentID`; roots use `-1`, which maps to `SelfRelationRootValue`. On the control you set `ChildPropertyName` / parent mapping so a flat collection becomes an expand/collapse tree without nesting objects. The post also contrasts **self-referential** binding (IDs in one list, typical of database rows) with **nested-collection** binding (children already hang off the parent). Sorting, filtering, selection, frozen columns, and Material/Cupertino/Fluent themes round out the feature set.

Use cases called out include org charts, inventory categories, and financial rollups—anywhere users need both structure and side-by-side fields. It's commercial software at package version `35.1.37` or later, so confirm licensing before you depend on the preview control in production.
