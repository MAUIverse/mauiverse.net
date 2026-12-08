---
title: ".NET MAUI Pager: Simplify Pagination in Data Controls"
link: https://www.syncfusion.com/blogs/post/dotnet-maui-pager
description: "Syncfusion's DataPager, new in 2026 Volume 3, pages DataGrid, ListView, CollectionView, and TreeGrid through a shared PagedSource. The post wires a 1,000-row order grid at 20 records per page, then covers DisplayMode, on-demand loading, and programmatic navigation."
date: 2026-12-04
author: syncfusion
contentType: article
---

Long lists get hard to scan and expensive to keep fully in memory. Syncfusion's .NET MAUI DataPager (`Syncfusion.Maui.DataPager`, 2026 Volume 3) gives you first/previous/next/last and numeric page buttons without building the chrome yourself.

The example binds an `SfDataPager` `Source` to a 1,000-item order collection, sets `PageSize` to 20 and `NumericButtonCount` to 5, then points an `SfDataGrid` `ItemsSource` at the pager's `PagedSource`. The same `PagedSource` pattern works with ListView, CollectionView, and TreeGrid. `DisplayMode` controls which navigation buttons appear—handy when a phone needs a compact Previous/Next/numeric layout. For remote data, `UseOnDemandPaging` plus `OnDemandLoading` lets you fetch only the current page from a service, and commands/events cover programmatic jumps or cancelled navigation.

You'll need Syncfusion packages at `35.1.37` or later and a valid license. If you're already on Syncfusion grids and want paging without a custom control, this is the wiring guide.
