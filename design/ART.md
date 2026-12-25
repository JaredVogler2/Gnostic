# A Kingdom of One · Art direction and production

## The world should show who touched it

**Someone built the sky out of the same things people use to mend a boat.** In a South Carolina tidal estuary, a patient instrument maker has made a cosmos from brass, smoked glass, blackened oak, oyster shell and sailcloth. At the bottom of the world a keeper repairs a shutter with a bent nail. At the top of the world the same repair appears the size of a cathedral. Let the player recognize the connection before a character explains it.

Pursue the visual ambition of a flagship console game through authored shots, believable materials, character acting and deliberate transitions. Prove the result in the live Three.js / WebGL2 build on iPhone Safari. An offline render can set the target. Only a frame a player can actually inhabit counts as delivery.

### A visual grammar

- **Form.** Repeat three arched apertures, an off-center pivot and a missing tooth. Give each a physical function. Trace drive shafts from one gear to the next. A turning wheel takes slack out of a line before a shutter rises. A counterweight descends as the gate goes up. Cut ornaments that explain nothing or compete with the next move.
- **Color.** Start with blue-black water `#10262B`, verdigris `#68A89D`, rubbed brass `#CA9751`, warm linen `#EDDCB7` and a small oxblood accent `#943C36`. Treat these as display references after tone mapping. Reserve peak luminance for a signal, a decision or the next safe landing. Every cue needs a shape, pose or motion equivalent. Keep flame cores, lit glass and reflected halos distinguishable.
- **Place.** Reed on the west bank grows outward in low sloping roofs, split cane, soft wharf edges and rope bridges. Salt on the east bank stacks pale kiln brick, stepped drying pans, angular jetties and square sail patches. Both banks need affluent and worn spaces. Show a hungry household through an empty hook, a mended net and one plate passed across a table. Keep people recognizable at settlement scale through gait, work and location.
- **Lens.** Give each view foreground occlusion, a middle-distance action and a distant point of scale. Compose for portrait first. Build a second landscape camera rig that reveals useful lateral information. In both, project the active subject, destination and timing cue into the unobstructed safe area with either thumb covering its control. Alter camera position and blocking before widening the lens. No manual camera input. Provide stable framing and cuts for reduced motion.

## Casting and movement

Give the four principals different silhouettes in an unlit gray render. Design adult faces with distinct bone structure, age, expression and eye focus. Save facial detail for shots that can resolve it. In distant views, let the pose carry the line.

| Principal | Silhouette and material | Acting direction |
|---|---|---|
| Mara, keeper | Broad oilcloth cape, rolled sleeve, silver braid looped to one side. Soot darkens her working hand. | She shades her eyes, checks the mechanism, then looks past it toward the player. Let her initiate a reply before she looks up for approval. |
| Reed sovereign | Low crescent collar of woven cane, indigo linen, long coat split for boarding boats. | Counts available sacks with a thumb. When withholding grain, rests that hand on the last sack. |
| Salt sovereign | Upright sailcloth mantle, a single rectangular shell clasp, narrow cuffs. | Squares the corners of papers while considering an offer. Break the ritual when a trusted promise fails. |
| Norea, skeptic and climber | Cropped climbing jacket, swept hair, one strip of oxblood cloth tied at the elbow, scuffed palms. Keep her outline clear of her gear. | Eyes find a landing before the torso turns. Coil through hips and knees, extend from the planted foot, then recover balance through a second step. On relinquishing a title, open the hand before its visible effect leaves. |

Keep Mara and Norea independently recognizable in shadow. Inherit a sovereign’s learned decisions while retaining that character’s own acting. Animate hands onto actual handles and feet onto moving surfaces in world space. Match root displacement to simulation, constrain contacts during planted phases and test every blend at variable frame cadence. Authored secondary bones can carry cloth weight, wet hems and hair without a live cloth solve.

## Eight signature frames

Capture each from a reproducible playable state. Use the numbered names for before/after pairs. Check the movement into and out of each image.

1. **Brass dawn.** Start almost level with an engraved thumb wheel. Through its empty tooth see a narrow creek reflecting morning light. The first touch rolls the gear under the camera. Pull through the gap to reveal the Orrery hanging over the estuary. Hold the lighthouse on the same axis throughout. A hand-polished rim catches light before the recessed engraving does.
2. **A light without a sun.** Layer the dark workshop shutters above Mara’s lantern room in portrait. In landscape put both groups of three apertures on opposite sides of the same sightline. As the last shutter closes, its ribbon of light leaves the water. Mara’s lamps relight independently. Their broken reflections reach toward the player. Verify the sequence muted, with all bloom disabled.
3. **A minute of dusk.** Use the low bridge as a diagonal leading to a traveler. Stage a laden skiff waiting underneath. Let the same mechanical linkage that lets one person cross visibly hold the other back. Compare two histories with identical lens, tide markers and starting weather. The differing outcome should be legible before any explanation appears.
4. **The winter bargain.** Kneel at tabletop height between the two sovereigns. Frame one recognizably patched grain sack between a warm doorway on Reed’s side and reflected salt light on the other. A hand enters, hesitates and either advances or withdraws it. Show fabric compressing on contact. Preserve both hands and the sack when decision controls appear.
5. **The other bank.** Repeat the bargain from the receiving chair at succession. Carry the original patch, ledger stain and view of the lighthouse across the cut. The former player’s characteristic response now happens across the table. Allow a quiet beat for recognition. Keep the compass and world positions consistent even as screen sides exchange.
6. **The false name.** Begin an ascent with Norea small beside a vast turning mechanism. A sliver of daylight exposes a reachable path outside the Archon’s prescribed arc. Keep takeoff, release landmark and landing readable through one continuous tracking shot. During the critical motion, freeze camera roll and prevent foreground teeth or particles from crossing the silhouette.
7. **A law in motion.** In Polemos, a reflected blow travels down a row of hinged shields. Etch the earlier treaty mark into their bosses. Disengaging the mechanism leaves a break in that moving wave. Hold long enough to see the consequence behind Norea. Adapt the mark and behavior to the actual history.
8. **The other side of the hinge.** Match the opening lens from inside the sun. Reuse the wheel mesh, chipped edge and nail, now immense beside Norea. Its moving shadow falls across the Maker’s desk. Let the player recognize the workshop without an explanatory title. The last meaningful gesture must visibly change the light reaching the harbor.

## Seven distinct heavens

Build new spatial problems through silhouette and motion. Fit these treatments to the campaign’s actual collision and ability rules. Teach each moving hazard by showing its full cycle from a safe perch.

| Heaven | Form and movement | Readable landmark |
|---|---|---|
| Chronos | Nested clock drums turn above a still reflecting pool. | A chipped index tooth makes each recurrence visible. |
| Moirai | A suspended loom pulls braided water currents between two ceramic guides. | A knot draws a visible path from cause to moving platform. |
| Eidolon | Hinged silver plates unfold in pairs around a processional way. | A cast shadow identifies the physical body among doubles. |
| Mammon | Cargo scales tilt terraces of salt and hammered lead. | A plumb line shows weight transfer before the floor moves. |
| Polemos | Interlocking shields close in a returning wave. | A split shield interrupts the rhythm. |
| Lethe | Ink drains over the stone streets inside a pearl, leaving rippled traces. | A raised seam remains readable in raking light. |
| Aion | The celestial instrument opens into concentric inhabited shells. | The familiar nail pins the last shutter to its frame. |

## Production path

1. **Study and block.** Gather lawful references for tidal grass, Fresnel lenses, marine corrosion, hand tools and loaded movement. Record credit and usage rights. Set scene units, scale witnesses, sun direction and camera anchors. Block the first two shots, the bargain and one ascent in actual navigable 3D before investing in surface detail.
2. **Make the assets.** Author original meshes, rigs, poses and textures or use explicitly licensed material permitting distribution. Keep source files or reproducible generators, origin, creator, license, attribution and export settings in the asset inventory. Build a reusable pier, workshop and gear kit with fitted joints. Reserve bespoke topology for faces, fingers, moving teeth and hero silhouettes. Remove primitive stand-ins, flat character cutouts and painted substitutes for gameplay geometry.
3. **Light and surface.** Bevel edges to catch real highlights. Bake occlusion, indirect light and distant shadows where stable. Add localized contact shadows and a movable key for working parts. Layer directional abrasion near contact points, verdigris in wet recesses and a visible band at high tide. Test roughness under a traveling light. Keep color textures in sRGB and data maps linear. Use filtered environment probes for brass, scrolling normals and localized projected streaks for water. Break up repeated rooflines, reeds and wave timing.
4. **Ship locally.** Export tested glTF/GLB assets with pivots, named clips, bounds, collision proxies and silhouette-preserving levels of detail. Validate compressed textures and meshes against the source. Package decoders and assets with the build. Load by chapter, reuse materials, instance repeated props and explicitly release outgoing resources. Reduce offscreen work, reflection cost, atmospheric layers and distant density before touching signal clarity, character motion or input latency. Follow the project performance gates.

## Two independent review passes

First, compare matched phone captures to the reference board and the staged intent above. Scrub neighboring frames for swimming highlights, shimmer, banding, hair breakup, foot skate, gear intersections, reflection lag, visible swaps and broken eyelines. Read each frame at phone size, in grayscale, then magnified. Rank the three most damaging defects per sequence. Repair and recapture at identical settings.

Then hand the build to a fresh reviewer or start a clean review session. Hide the intended solution. Play in both orientations on the lowest supported quality tier and the hero tier after sustained play. Record where the eye went, what seemed touchable and which consequences were understood. Reject any shot that needs a debug overlay, privileged camera, desktop-only effect or explanatory caption to convey the immediate action. Retain paired captures, motion clips, device conditions, measured cost, fixes and unresolved defects. Mark unobserved results unverified. Repeat until the published gates are met.
