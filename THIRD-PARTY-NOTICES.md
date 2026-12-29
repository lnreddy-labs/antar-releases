# Third-Party Notices

ANTAR is developed by `lnreddy-labs` and uses the third-party packages listed below.
All ANTAR core/engine libraries (`Antar.Core`, `Antar.Diff`, `Antar.FileSystem`, `Antar.Sync`,
`Antar.Structured`, `Antar.Binary`, `Antar.Git`, and `Antar.Storage`) have **zero external NuGet dependencies**.

## Runtime UI Dependency (`Antar.App`)

| Package | Version | License | Source |
| --- | --- | --- | --- |
| **CushtyUI** | `0.2.1` | MIT | <https://github.com/Geevo/CushtyUI> |

### CushtyUI (MIT License)

```text
MIT License

Copyright (c) 2026 Geevo

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Components Ported Inside CushtyUI `0.2.1`

Per CushtyUI's upstream `THIRD-PARTY-NOTICES.md`, CushtyUI includes pure C# implementations derived from the following upstream libraries and data files:

| Library | Upstream Release | Used For | License |
| --- | --- | --- | --- |
| [SDL3](https://github.com/libsdl-org/SDL) | 3.4.20 | Windowing/renderer in CushtyUI's own tests only; not shipped in apps | zlib |
| [stb_image](https://github.com/nothings/stb) | SDL_image 3.4.8 copy | C# JPEG decoder transform, upsampling, and colour arithmetic | MIT or public domain |
| [libwebp](https://chromium.googlesource.com/webm/libwebp) | SDL_image 3.4.8 copy (`0b4545ee`) | C# WebP decoder tables, layout, and colour arithmetic | BSD 3-Clause |
| [FreeType](https://gitlab.freedesktop.org/freetype/freetype) | 2.14.3 | Font loading, hinting, and rasterizing, ported to C# | FreeType License (FTL) |
| [HarfBuzz](https://github.com/harfbuzz/harfbuzz) | 14.1.0 | Text shaping, ported to C#; colour glyph painter follows harfbuzz-raster | MIT ("Old MIT") |
| [Unicode Character Database](https://www.unicode.org/ucd/) | 17.0.0 | BiDi, line/word breaking, and shaping tables | Unicode License V3 |
| [Hunspell](https://github.com/hunspell/hunspell) | 1.7 | Dictionary spell-checking (`HunspellDictionary.cs`, `HunspellDictionary.Suggest.cs`) | MPL 1.1 (also offered as GPL 2.0 or LGPL 2.1) |

### Required FreeType Attribution

> Portions of this software are copyright © 2026 The FreeType Project (https://freetype.org). All rights reserved.

### Hunspell Notice (Not Linked by ANTAR)

ANTAR does not use CushtyUI's `SpellChecker` component, so NativeAOT trims the two MPL-1.1 Hunspell files out of published binaries. For completeness per upstream notice:

> Spelling is checked with code made from Hunspell, under the Mozilla Public License 1.1. Its source is in
> `src/CushtyUI.Components/Spelling` at <https://github.com/Geevo/CushtyUI>.

### Optional System Libraries

- **Linux:** Loaded dynamically only when present — `fontconfig` (font fallback, MIT-style), `ICU` (word breaking for Thai/Lao/Khmer/Myanmar, Unicode License), `libdecor` (client-side title bars on GNOME, MIT), and system display/graphics libraries (Wayland, X11, EGL, OpenGL ES / Vulkan).
- **Windows:** Uses Windows OS libraries only.
- **macOS:** Uses macOS system frameworks only (AppKit, Metal, CoreText/CoreGraphics).

*(Note: CushtyUI's sample `Inter` and test `Noto` fonts are not part of the `CushtyUI` NuGet package or ANTAR.)*

---

## Development, Test & Benchmark Dependencies (Not Shipped in `Antar.App`)

| Package | Version | Project | License |
| --- | --- | --- | --- |
| `Microsoft.NET.Test.Sdk` | `17.11.1` | `Antar.Tests` | MIT |
| `xunit` | `2.9.2` | `Antar.Tests` | Apache-2.0 |
| `xunit.runner.visualstudio` | `2.8.2` | `Antar.Tests` | Apache-2.0 |
| `BenchmarkDotNet` | *(optional / benchmark project)* | `Antar.Benchmarks` | MIT |

---

## Upstream License Texts (from CushtyUI `0.2.1`)

### Unicode License V3

```text
UNICODE LICENSE V3

COPYRIGHT AND PERMISSION NOTICE

Copyright © 1991-2026 Unicode, Inc.

NOTICE TO USER: Carefully read the following legal agreement. BY
DOWNLOADING, INSTALLING, COPYING OR OTHERWISE USING DATA FILES, AND/OR
SOFTWARE, YOU UNEQUIVOCALLY ACCEPT, AND AGREE TO BE BOUND BY, ALL OF THE
TERMS AND CONDITIONS OF THIS AGREEMENT. IF YOU DO NOT AGREE, DO NOT
DOWNLOAD, INSTALL, COPY, DISTRIBUTE OR USE THE DATA FILES OR SOFTWARE.

Permission is hereby granted, free of charge, to any person obtaining a
copy of data files and any associated documentation (the "Data Files") or
software and any associated documentation (the "Software") to deal in the
Data Files or Software without restriction, including without limitation the
rights to use, copy, modify, merge, publish, distribute, and/or sell
copies of the Data Files or Software, and to permit persons to whom the
Data Files or Software are furnished to do so, provided that either (a)
this copyright and permission notice appear with all copies of the Data
Files or Software, or (b) this copyright and permission notice appear in
associated Documentation.

THE DATA FILES AND SOFTWARE ARE PROVIDED "AS IS", WITHOUT WARRANTY OF ANY
KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF
THIRD PARTY RIGHTS.

IN NO EVENT SHALL THE COPYRIGHT HOLDER OR HOLDERS INCLUDED IN THIS NOTICE
BE LIABLE FOR ANY CLAIM, OR ANY SPECIAL INDIRECT OR CONSEQUENTIAL DAMAGES,
OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS,
WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION,
ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THE DATA
FILES OR SOFTWARE.

Except as contained in this notice, the name of a copyright holder shall
not be used in advertising or otherwise to promote the sale, use or other
dealings in these Data Files or Software without prior written
authorization of the copyright holder.
```

### FreeType License (FTL)

```text
The FreeType Project LICENSE
----------------------------

        2006-Jan-27

Copyright 1996-2002, 2006 by
David Turner, Robert Wilhelm, and Werner Lemberg

Redistribution and use in source and binary forms (with or without
modification) are permitted subject to the conditions of the FreeType
Project License (FTL.TXT):
  * "As is" distribution without warranty of any kind.
  * "Royalty-free" usage (use, copy, modify, and distribute, in parts or
    full form, with or without modifications, for any purpose).
  * Credits: redistribution in binary form must acknowledge that the
    software is based in part on the work of the FreeType Team.

Home page: https://freetype.org
```

### HarfBuzz ("Old MIT")

```text
Copyright © 2010-2022  Google, Inc.
Copyright © 2015-2020  Ebrahim Byagowi
Copyright © 2019,2020  Facebook, Inc.
Copyright © 2012,2015  Mozilla Foundation
Copyright © 2011  Codethink Limited
Copyright © 2008,2010  Nokia Corporation and/or its subsidiary(-ies)
Copyright © 2009  Keith Stribley
Copyright © 2011  Martin Hosken and SIL International
Copyright © 2007  Chris Wilson
Copyright © 2005,2006,2020,2021,2022,2023  Behdad Esfahbod
Copyright © 2004,2007,2008,2009,2010,2013,2021,2022,2023  Red Hat, Inc.
Copyright © 1998-2005  David Turner and Werner Lemberg
Copyright © 2016  Igalia S.L.
Copyright © 2022  Matthias Clasen
Copyright © 2018,2021  Khaled Hosny
Copyright © 2018,2019,2020  Adobe, Inc
Copyright © 2013-2015  Alexei Podtelezhnikov

Permission is hereby granted, without written agreement and without
license or royalty fees, to use, copy, modify, and distribute this
software and its documentation for any purpose, provided that the
above copyright notice and the following two paragraphs appear in
all copies of the Software.

IN NO EVENT SHALL THE COPYRIGHT HOLDER BE LIABLE TO ANY PARTY FOR
DIRECT, INDIRECT, SPECIAL, INCIDENTAL, OR CONSEQUENTIAL DAMAGES
ARISING OUT OF THE USE OF THIS SOFTWARE AND ITS DOCUMENTATION, EVEN
IF THE COPYRIGHT HOLDER HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH
DAMAGE.

THE COPYRIGHT HOLDER SPECIFICALLY DISCLAIMS ANY WARRANTIES, INCLUDING,
BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS FOR A PARTICULAR PURPOSE.  THE SOFTWARE PROVIDED HEREUNDER IS
ON AN "AS IS" BASIS, AND THE COPYRIGHT HOLDER HAS NO OBLIGATION TO
PROVIDE MAINTENANCE, SUPPORT, UPDATES, ENHANCEMENTS, OR MODIFICATIONS.
```

### libwebp (BSD 3-Clause)

```text
Copyright (c) 2010, Google Inc. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are
met:

  * Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.

  * Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in
    the documentation and/or other materials provided with the
    distribution.

  * Neither the name of Google nor the names of its contributors may
    be used to endorse or promote products derived from this software
    without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

### stb_image (MIT)

```text
Copyright (c) 2017 Sean Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
of the Software, and to permit persons to whom the Software is furnished to do
so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Hunspell (Mozilla Public License 1.1)

Copyright (C) 2002-2022 László Németh. Hunspell is based on MySpell, Copyright (C) 2002 Kevin Hendricks.
Full license text is distributed with `CushtyUI` in `src/CushtyUI.Components/Spelling/MPL-1.1.txt` and in the NuGet package's `licences` folder.
