# Character model credits

The fighter and enforcer meshes in `public/models` were downloaded from
Sketchfab and are used under the **Creative Commons Attribution** license.
Each `.glb.attribution.json` file preserves the source metadata.

| In-game | Model | Author | Source |
| --- | --- | --- | --- |
| LIN | [Animated Female Fighter 3D Model – Rigged & Game](https://sketchfab.com/3d-models/none-f346fbd5280c40348c269f167c797220) | [Maryapro](https://sketchfab.com/Marya1th) | CC BY |
| YURI BOYKA | [Muay Thai Fighter](https://sketchfab.com/3d-models/none-d094305526b44297bf66183c67e243aa) | [Dakta.Grower.Nzl](https://sketchfab.com/Dakta.Grower.Nzl) | CC BY |
| THUG / MACHETE / BRUISER | [CJ_Animated Gta Character Rigged Game Ready](https://sketchfab.com/3d-models/none-fb56820f65cb4c79824d65ed18aad2f3) | [Sufi Gen](https://sketchfab.com/Sufi.Gen) | CC BY |
| THE BUTCHER | [Business Man – Low Polygon game character](https://sketchfab.com/3d-models/none-b6f6740f883b4749abac47af0045a9dd) | [manoeldarochadeoliveira](https://sketchfab.com/manoeldarochadeoliveira) | CC BY |

`boyka_fighter.glb` is an optimised derivative of the Muay Thai Fighter:
18 meshes merged into two material groups, 178,693 triangles reduced to
53,581, and 13.9 MB reduced to 2.0 MB. Unused UV sets, vertex colours and
tangents were stripped, base-colour maps recompressed as JPEG, and the
skeleton normalised to 27 Mixamo joints. Locomotion and strike clips are
retargeted at runtime from `thug_trim.glb`, rebased from its bind pose onto
the Boyka skeleton.

`thug_trim.glb` keeps the idle, walk, run, boxing, kick, hit, and die clips.
`enforcer_trim.glb` is a trimmed, texture-compressed derivative of the
Business Man model: only the idle, walk, and run clips are retained and the
textures are resized to 1024 px JPEG.
