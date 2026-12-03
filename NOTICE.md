# Provenance and license notices

This package contains the existing KOF XI Online applicator and exact r1 patch specification. It does not claim all prior work as newly or solely authored by the user.

## Included material
- apply.cjs: unchanged narrow applicator adapted from the project's rematch-credits and Japanese character builders. Its retained source comment points here. It performs hashing, exclusive copying and scoped transformations; it contains no MGE rematch feature records.
- patch.json character transformations: the project's Japanese adaptation of the existing PS2Native/R7 19 character fixes. EX Kyo relocation reads the required original records from the user's own ISO, rather than embedding a complete UNI resource.
- VS menu: existing project result-menu UI and selection logic, with the independently written original-JP transition/capture adapter for r1. The former MGE-dependent route wrapper, quick-rematch16 records and MGE code area are excluded. Game addresses and original transition contracts were studied, not represented as newly invented game behavior.

## Referenced work and build-time tools
KOF XI Mad Gear Edition, Copyright ATG:
https://github.com/ATG213/KOFXI-Mad-Gear-Edition
Pinned reference: ps2-v1.6.1, commit 60fdad4e6b33f0b2f919f7c0144012e397d2ec1c.
MGE analysis and extracted feature tooling informed the project. The recorded build chain uses the existing kofxi_gfx ISO reader through the Japanese builders; the project assembler produced the independent menu. Build-time/reference tooling is distinct from included game feature code. Neither that Python toolkit nor its graphics resources are distributed here.

LICENSE-MGE-REFERENCE.txt preserves the upstream notice unchanged (recorded Git blob 96da949b7a5c28f442c7a6a6a8c3328c34de75d2). Its CC BY-NC-SA 4.0 terms apply to covered upstream work and adaptations: attribution, indication of changes, noncommercial use and share-alike. This retained reference is not a claim that MGE rematch code is included, nor a newly imposed blanket license for every independently authored project file. Third-party portions listed in that notice are upstream acknowledgements, not a claim that this ZIP includes their code.

No separate explicit blanket license grant for the independently authored project files was established in the reviewed records. This package does not invent a blanket license grant. Applicable upstream obligations are not erased by removing MGE gameplay features. The absence of a separate blanket license is not a grant of unrestricted reuse; the existing notices and applicable upstream terms remain as documented.

The King of Fighters XI and its original data, graphics and music belong to SNK. This is an unofficial fan project, not affiliated with SNK. No game, BIOS, emulator, save data or complete game resources are bundled. Mod/tool notices do not grant rights to redistribute those assets. Node.js and PCSX2 are external prerequisites, not bundled software.
