# Provenance and rights

Project-owned code, patch implementations and documentation are provided under the MIT License in [LICENSE](LICENSE), Copyright (c) 2026 hjp7208. This is a license for material the project owns, not a relicensing of SNK game materials or third-party work.

## Release history

The title format is **KOF XI Japanese PS2 Bugfix Patch v0.3.N**. The last number counts published builds from zero. Existing tags and download URLs stay the same.

| Version | Original title | Release tag |
| --- | --- | --- |
| v0.3.0 | Initial Release | [initial-release](https://github.com/hjp7208/kofxi-jp-bugfix-patch/releases/tag/initial-release) |
| v0.3.1 | REMATCH Order Update | [rematch-order-update](https://github.com/hjp7208/kofxi-jp-bugfix-patch/releases/tag/rematch-order-update) |
| v0.3.2 | REMATCH Order BGM Update | [rematch-order-bgm](https://github.com/hjp7208/kofxi-jp-bugfix-patch/releases/tag/rematch-order-bgm) |

The repository inventory records the files in the published v0.3.2 user ZIP. Later documentation edits on main do not change that archive.

## MGE adaptations

Copyright ATG, [KOF XI Mad Gear Edition](https://github.com/ATG213/KOFXI-Mad-Gear-Edition) (MGE), [PS2 v1.6.1 license](https://github.com/ATG213/KOFXI-Mad-Gear-Edition/blob/60fdad4e6b33f0b2f919f7c0144012e397d2ec1c/LICENSE). The following policy applies if a future build incorporates MGE material. This documentation update imports no MGE implementation.

- Keep independently authored, separable tools and documentation under MIT. Record the origin of each feature, including any practice or arcade Yuri changes. Distinguish independent implementations from ports of source, assembled instructions or patch records.
- Use MGE material covered by [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en) only for noncommercial purposes unless separately authorized. Share adaptations under that same license. If a combined patch forms one adaptation, apply these terms to the whole adaptation. A separate MIT applicator does not change the patch license.
- Include attribution, upstream URL and revision, license link, applicable copyright and disclaimer notices, prior modification notices and a description of our changes in each affected distribution. Identify the covered files or ranges. Preserve recipients’ rights without additional restrictions or effective technological barriers.
- For the HIT BOX drawer, also credit [Vans](https://github.com/vans1belmont/kofxi-international) under CC BY-NC-SA 4.0 and retain the [odabugs](https://github.com/odabugs) viewer credit. Check other third-party notices separately.
- Verify coverage or obtain separate permission for the specific logo artwork and any branding use before distribution. Credit alone does not establish permission. Exclude material with unresolved rights. No endorsement by ATG or SNK is implied.

## Distributed implementation

- apply.cjs is the project's narrow offline applicator, adapted from its rematch-credits and Japanese character builders. Its original provenance comment is retained. It uses Node.js built-in modules for hashing, exclusive copying and scoped transformations; no external toolkit is bundled.
- patch.json contains the project's Japanese adaptation of the existing PS2Native/R7 19 character fixes and the project's VS result-menu implementation. These origins are retained rather than claiming the work was newly created for this release.
- The VS menu combines the existing project UI and selection logic with the independently written original-Japanese transition/capture adapter. The MGE-dependent route wrapper, quick-rematch records and MGE code area are excluded. Original game addresses and transition contracts are observations of SNK's game, not newly invented game behavior.
- Required original records for EX Kyo relocation are read from the user's own ISO. A complete UNI resource or original game image is not bundled. The MIT grant does not confer ownership of original game data or rights to redistribute it.

## References and development tools

Earlier development used KOF XI Mad Gear Edition as a reference and its ISO-reading tooling in the build chain: https://github.com/ATG213/KOFXI-Mad-Gear-Edition (ps2-v1.6.1, commit 60fdad4e6b33f0b2f919f7c0144012e397d2ec1c). Those tools and their graphics resources are not distributed in this package. See the MGE policy above for future ports.

Node.js (optional CLI path) and PCSX2 are external software, not bundled software. Their respective rights and licenses remain with their authors.

## Game rights and validation

THE KING OF FIGHTERS XI and its original data, graphics and music belong to SNK. This is an unofficial fan project, not affiliated with SNK. No game, BIOS, complete ISO, extracted game assets, emulator or save files are distributed. The project MIT license grants no rights to those materials.

See [VALIDATION.md](VALIDATION.md) for the existing verification scope and limitations. The current release updates the REMATCH transition and adds a Windows Forms patcher built from the project source.

The order-music fade uses a short routine copied locally from the verified original disc and modified during application. The distribution describes that transformation and contains no music recording.
