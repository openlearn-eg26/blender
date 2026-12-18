# ROADMAP

Learn Blender from Scratch: https://openlearn-eg26.github.io/blender/

What each project taught, in ship order. Generated from the site index and kept in the repository so a lost working copy can be rebuilt from it. 262 projects, 659 lesson pages.

## How a project ships

- Two lessons per project, English only, original prose, real Blender 4.5 LTS Cycles renders at 700x473 with a written alt under the h1.
- One commit per project where the tool allows it. The GitHub web upload takes its directory from the page it is used on, so a project with files in the root, img/ and lessons/ takes three commits: upload each group from its own directory page. Uploading everything from /upload/main drops the directory and lands the files at the root.
- A missed step is fixed immediately in its own commit with a note saying so.
- Topic rule: grep the sitemap and index for every related slug before choosing a topic. Drop a candidate only when the same part, or a mechanism teaching nothing new, is already covered.
- Every lesson page carries its render as an img in the body, not only as og:image. QA at 390 px on both new pages before the commit.
- The ship ends with a metadata pass against the actual tree: the project card, the ItemList entry, the lesson grid entry, the two counters and the two sitemap locs. Both the ItemList (project 260) and the grid (projects 259-261) had been missed before that pass existed.
- The counters on the index mean every lesson page the site serves, and are set from the count, not incremented.
- No IndexNow submissions since 13 Dec. No Netlify. No analytics, cookie banners or anything needing an account. No docs.blender.org manual links except the pinned 4.5 manual.

## Corrections worth keeping

- Project 259: the 528 figure was re-cut twice. A dimension only teaches when the reader can locate it in the machine, so the camera pulls back until the part is identifiable and the measured feature is still the largest thing on screen.
- Project 260: the first upload dropped the directory paths and put seven files at the root; they were re-uploaded from the img/ and lessons/ pages and the stray root copies deleted in their own commits. Lesson 530's velocity formula was rewritten with an explicit times sign so it cannot be misread.
- Project 261: a three-quarter view could not show gear teeth meshing; a plan view from directly above could, so lesson 532 uses the top view and lesson 531 keeps the three-quarter view that shows the carrier.
- Project 262: sprags modelled as plain pins rather than figure-of-eight cams; the lesson says so rather than pretending otherwise. A 7 degree tilt barely reads at 800 px, so the close view leans on the prose for the angle.

## Project 1: The plant pot

Learn the interface and the basic tools while you turn a cube into a plant pot and render it.

## Project 2: The mug

Use modifiers to build a mug with walls, add a handle, give it a ceramic material and render it.

## Project 3: A simple room

Build a room shell from one cube, cut a window, light it and put a camera inside.

## Project 4: A pencil holder

A tube with a real wall, a rounded rim and a colour, built from one cylinder.

## Project 5: A desk lamp

Four primitives, one emission material, and a render that looks like a product photo.

## Project 6: A picture frame

The smallest project here: one cube, one inset, one recess and a picture.

## Project 7: A wall shelf

A board, a bevel and two brackets: the project where real dimensions do the work.

## Project 8: A key hanger

The shelf again at a smaller size, plus the modifier that places three hooks for you.

## Project 9: A pair of bookends

Sheet metal, a right angle, and the modifier that makes an exact pair.

## Project 10: A wooden trivet

One slat, a constant offset, and two rails that hold the row together.

## Project 11: A pen cup

An open tube, a real wall thickness, and a bottom that holds.

## Project 12: A small crate

A box hollowed with a Boolean, then two holes for your hands.

## Project 13: A phone stand

A base, a lip and a back rest at fifteen degrees.

## Project 14: A chopping board

Kitchen measurements, a 4 mm bevel, and a well cut with Inset Faces.

## Project 15: A small stool

A round seat and three legs placed by rotating copies around the 3D cursor.

## Project 16: A cable clip

A desk weight rounded by subdivision, with a channel cut by a Boolean.

## Project 17: A wooden bowl

A profile line spun into a bowl with the Screw modifier, then bevelled and rendered.

## Project 18: A bent plywood tablet stand

A flat sheet with a front lip, curved with the Simple Deform modifier, then rendered in birch.

## Project 19: A wall mounted key hook

A hook drawn as a path and given thickness with the Skin modifier, on a beveled walnut plate against a wall.

## Project 20: A picture frame

One beveled bar copied four times with the Array modifier and an object offset, then backed with plywood and a print.

## Project 21: A wooden cooking spoon

A bar cut into rings and scaled into a spoon outline, dished with Inset Faces, then given a beech material and rendered.

## Project 22: A tea light holder

An oak block with three recesses cut by the Boolean modifier, then finished with metal tea lights and a render.

## Project 23: A cabinet pull

A walnut pull drawn as a bezier curve and given thickness with a bevel depth, then mounted on a door and rendered.

## Project 24: A throw cushion

A box softened with Subdivision Surface and held flat by a bevel, then given a procedural fabric weave and rendered on an oak bench.

## Project 25: A wire fruit basket

A subdivided cylinder turned into a steel lattice with the Wireframe modifier, then given a rim, a base and a Cycles render.

## Project 26: A pendant lampshade

An open cone given cloth thickness with Solidify, lit from the inside by a point light and rendered in a dark room.

## Project 27: A house number plaque

A dark bevelled plate with two screw holes cut by a boolean, then brass numerals made from a text object and a render on a plaster wall.

## Project 28: A wall clock

A cream face with a walnut rim and twelve ticks made by arraying one mark around an empty, then two hands that pivot on the centre and a Cycles render.

## Project 29: A ceramic soap dish

A shallow tray scooped from a block with Inset Faces, three slots cut by a Boolean, and a glazed teal material with a procedural bump.

## Project 30: A frosted glass spice jar

A cylinder opened at the top and given a 3 mm wall with Solidify, a glass material with transmission, and a bevelled walnut lid lit from behind.

## Project 31: A wooden serving board

A plank at real size with a handle hole cut by a Boolean and a bevel that follows the hole, then a procedural oak grain from stretched noise and a color ramp.

## Project 32: A concrete planter

An eight-sided shell with an 8 mm wall from Solidify, a bevel that keeps the facets flat, and a pitted concrete material rendered on a wooden bench.

## Project 33: A keepsake box

A hollow box made by insetting and dropping its top face, a bevel with an angle limit, then a lid with a two millimetre overhang and a lip that seats with three tenths of a millimetre of clearance.

## Project 34: A birdhouse

Five boards sized from the footprint, a gabled roof at 35 degrees with a ridge cap, an entrance cut with a Boolean and a perch, rendered in cedar on a grey counter.

## Project 35: A slatted wall panel

Twelve cedar slats built with Geometry Nodes, a 24 mm board instanced along a 32 mm pitch, standing on a dark felt backing against a pale wall, with a stretched-noise grain and a two-light Cycles render.

## Project 36: A wooden mallet

An eight-sided beech head with a square eye cut by a Boolean, a tapered ash handle that fits it with half a millimetre of clearance, and a Cycles render on a workbench.

## Project 37: A candle in a stone dish

A pillar candle with a melted rim standing in a dark stone dish, lit by its own flame: an emission teardrop, a 0.8 W point light inside it, and a nearly black room.

## Project 38: Granite paperweight stones

Two pebbles from one cube: Subdivision, Cast to a sphere and a Displace with a Clouds texture, shaded as speckled granite with a Voronoi overlay and lit softly on a felt pad.

## Project 39: A twisted walnut candlestick

A 24-vertex cylinder with every other vertex pulled in, cut into rings and twisted 120 degrees from an empty at its base, then a base, a cup and a cream candle, in walnut with a two-light render.

## Project 40: A bent plywood magazine rack

A flat 400 mm panel cut into sixteen segments and laid along a three-point Bezier arc with the Curve modifier, then a thin divider bent by the same path, four booklets in the slots and a two-light render.

## Project 41: A hand-thrown stoneware vase

An eleven-ring cylinder scaled ring by ring into a belly, a neck and a rim, hollowed with Solidify, then a scalloped rim and a thumb dent pulled out of it with proportional editing and lit by soft window light.

## Project 42: A bent plywood tray

A 420 mm slab with an inset well, bowed at both ends by a 3 x 2 x 2 Lattice cage, then two ceramic cups, a birch plywood material and a raking key light.

## Project 43: A wrapped parcel

A 220 mm box unwrapped with Smart UV Project so the striped paper sits on the paper and not in the room, then six thin ribbon strips, a two-loop bow with its knot and a satin-lit Cycles render.

## Project 44: A steel chain

A torus link ovalised in Edit Mode and repeated with an Object Offset empty so every second link turns a quarter turn, then a hook built as a Bezier curve with a bevel, a steel material and a wide-lit Cycles render.

## Project 45: A coopered wooden bucket

Sixteen staves placed by a single empty that only turns 22.5 degrees, a floor disc dropped inside them, two steel hoops sized from the stave faces and the polygon corners, an oak grain material and a three light Cycles render.

## Project 46: A three-strand rope

A filled circle stood up and screwed into a helix with six turns over 400 mm, two more strands placed by an empty turned 120 degrees, a sisal fibre material and a side-lit Cycles render.

## Project 47: A chess pawn

A 17 point half profile spun 360 degrees in 24 steps, the seam welded and shaded smooth, boxwood and ebony materials, and two pieces on a board in a Cycles render.

## Project 48: A brass coat hook

A Bezier path of five points shaped in the side view, given a 4.2 mm bevel with filled caps, mounted on a bevelled plate with two screws, and lit for metal in a Cycles render.

## Project 49: A picture frame

A 200 mm block with a 160 mm window cut through it by a Boolean difference, all eight long edges rounded by a Bevel modifier, a canvas tucked behind the opening and a lit oak render.

## Project 50: A wooden spoon

A 16 vertex outline given 8 mm of thickness, smoothed by Subdivision Surface at level 2, a dish cut into the bowl with a squashed sphere, and beech grain on a dark table in Cycles.

## Project 51: A wrought-iron gate

One half of a 900 mm gate built in X and mirrored with Clipping and Merge, then hung between two stone piers with object coordinate stone, a rim light and a Cycles render.

## Project 52: A garden hose

A straight tube bent along a Bezier spiral with the Curve modifier, then brass fittings at both ends, a rubber material with an edge, paving from a Brick texture and a Cycles render.

## Project 53: A wooden coat stand

A coat stand built from sixteen vertices and fifteen edges, thickened by the Skin modifier and smoothed with subdivision, then three upward hooks, oak with stretched grain, a plank floor and one warm key light in Cycles.

## Project 54: A leaning ladder

Two pine rails leaned 15 degrees against a wall with the pivot on the floor contact, eight rungs 240 mm apart, grain that follows each part's own axis, and a three light Cycles render.

## Project 55: A garden bench

Five seat slats on 90 mm centres with 15 mm gaps, four legs and two side rails, then four back slats climbing a 12 degree lean line with the posts that lean with them, teak grain and a three light Cycles render.

## Project 56: A walnut nightstand

A 440 by 400 mm top at 572 mm on four legs tapered 28 to 40 mm from a four-vertex cone, a drawer carcass and a low shelf, then a front standing 6 mm proud with a knob, walnut grain that climbs the legs, and a three light Cycles render.

## Project 57: An oak coat rack

A 700 by 90 mm backboard with a 3 mm bevel and four pegs tilted 6 degrees up on 170 mm centres, then a 700 by 110 mm shelf on two blocks, oak grain that runs along the boards, a plaster wall and a long lens Cycles render.

## Project 58: A three legged plant stand

A 390 mm leg splayed 9 degrees so the foot lands on a 272 mm footprint under a 330 mm top, three legs 120 degrees apart placed at the midpoint of their own slope, then a round top with a 4 mm bevel, ash grain up the legs and a deliberately weak key.

## Project 59: A cedar birdhouse

Five boards around a 164 by 144 mm cavity with a 40 mm entrance cut by a boolean and set 142 mm above the floor, then two roof boards meeting at a 30 degree ridge with 31 mm of overhang, a 50 mm post at 1.2 m, cedar grain and a Cycles render.

## Project 60: A stone garden lantern

Hexagonal prisms from a six-vertex cylinder, a light chamber hollowed by Solidify at 28 mm with six windows cut by boolean, a six-sided cone roof with 140 mm of overhang, a granite material with Voronoi speckle and a candle lighting it from inside.

## Project 61: A copper watering can

A truncated cone body from 270 to 200 mm with a shoulder, a neck and a torus rim, smooth shading with a 35 degree auto smooth angle, then a Bezier spout with a 34 mm bevel tapering to 21 mm by point radius, a rose that flares to 40 mm, a handle curve, hammered copper and a Cycles render.

## Project 62: A bronze candelabra

Three arms from ten vertices and nine edges with the Skin modifier, a radius per vertex and Subdivision Surface to blend the arms into one stem, then a foot, four cups and candles, bronze that stays bronze under a 55 W key, and a Cycles render.

## Project 63: A wire basket

A cylinder cage with loop cuts, a poked base and a flared wall, then the Wireframe modifier turning 56 faces into 448 at a 3.5 mm gauge, plus a torus rim, a Bezier handle with bevel depth, blackened steel and a grey floor that shows thin wire.

## Project 64: A hanging bird feeder

A stack of primitives on one axis: a steel tray and rim, a clear tube with transmission at 0.92, a cone roof that overhangs the tray by 53 mm and a hanger ring, then a seed fill that leaves the tube half empty, a ring perch placed against the tray, a 30 W key with a rim and a 48 sample Cycles render.

## Project 65: A wooden cake stand

A turned object on one axis: a foot half the radius of the plate, a tapered stem and a bead torus over the joint, then a 64 sided plate with a torus lip, walnut at 8 W so it does not wash out, a low camera for a wide object and a Cycles render.

## Project 66: A wooden toy car

Two rounded blocks and four wheels: a block with an applied scale and one 9 mm bevel, a narrower cabin that gives the car its shoulder, four bevelled wheels whose radius sets the ride height, axles through the body, red paint beside bare beech, a key at 3.6 W and a Cycles render.

## Project 67: A wind chime

A walnut plate and five aluminium tubes, with the length of each tube setting its note: tubes in a ring at 72 degrees, strings hung two ninths from the top so they do not damp the ring, a striker and a sail on a central cord, aluminium at 0.35 roughness in a dark room and a Cycles render.

## Project 68: A headphone stand

A weighted base and a post, then a hook made from one Bezier curve: a base six times the post radius so it does not tip, a collar torus over the joint, a curve with a bevel depth that becomes a bending tube, a radius on each point for the taper, fill caps, steel beside oiled wood and a Cycles render.

## Project 69: A paper lantern

A squashed sphere with the top and bottom cut off, the arithmetic that fixes the size of the openings, a Solidify shell, a wooden ring and base, then a Principled subsurface paper shader with an emission mix, an emissive sphere inside, a dark room and a Cycles render.

## Project 70: A knife block

A cube with its front face sheared back, one bevel, five tilted slot cutters driven by an Array modifier and cut with a single Boolean difference, then the clean-up, flat shading over auto smooth, a walnut material, a dark room and a Cycles render.

## Project 71: A spice rack

One side panel mirrored across an empty at the origin, one shelf tilted 12 degrees and arrayed up the frame with a constant offset, then six tins built from two cylinders each, sat on tilted shelves without gaps, in three colours and one metal.

## Project 72: A mirror in a frame

A bevelled outer box and one cutter that makes the opening, the border arithmetic behind the two sizes, then a metal with roughness 0.045, a key light moved off the camera axis and a second wall, because a mirror only shows what is in front of it.

## Project 73: A cutlery tray

An open box made by deleting a face and solidifying inward, one divider arrayed into four bays, then four spoons built from a squashed sphere and a bevelled handle, fitted to the bay width and finished in steel.

## Project 74: A bowl of fruit

A ceramic bowl made from a sphere with its top half deleted and solidified inward, then four apples and two oranges built from squashed spheres with cylinder stems, placed so each fruit rests on the one below, in a warm three-quarter render.

## Project 75: A teapot

A body made from a flattened sphere with a bevelled foot ring, then a spout and a handle built as Bezier curves with a round bevel and a taper set by the per-point radius, finished with a lid and a cream glaze.

## Project 76: A doormat

A 59 x 39 cm coir pad on a rubber backing that is 15 mm larger all round, both bevelled, then shaded with no image textures at all: a Wave texture for the ribs, a Noise texture for the fibre, and both pushed into a Bump node.

## Project 77: A shoe rack

Two 22 mm side panels 578 mm apart, then one 556 mm slat arrayed five times at a 60 mm pitch into a shelf, a second shelf above it and a back rail, finished in bamboo.

## Project 78: A paper towel holder

A 150 mm disc and a 10 mm post, then an 8 mm arm with a ball end carrying a 110 mm roll whose 24 mm bore is cut with a Boolean and lined with a cardboard core.

## Project 79: A hanging planter

A 64 mm ring and four Bezier cords with a 3.5 mm bevel, then a tapered pot from a cone with a rolled rim, soil 5 mm below it and nine leaves from squashed spheres.

## Project 80: A desk letter holder

A 150 x 90 mm base, two 95 mm side walls and a 10 mm back, then three dividers at 36 mm pitch leaning 15 degrees so the slots hold a stack of mail.

## Project 81: A two-bottle wine rack

A 250 x 240 mm base and two 130 mm panels with four V notches cut by Boolean, then two bottles sitting at r / sin 45 above the notch apex.

## Project 82: A linen table runner

A 1.1 m table and a 1.3 x 0.34 m grid sheet, then a cloth simulation: quality 6, mass 0.34 kg, bending 0.6, a 60-frame bake and a 1.8 mm Solidify for the hem.

## Project 83: A canvas apron

A bib and a skirt from two planes, a hem widened from 420 to 580 mm, then a Bezier neck loop, two waist ties and a pocket that stands 12 mm proud so it reads at all.

## Project 84: A cotton tablecloth

A 1.34 by 0.86 m sheet over a 1.1 m table with 120 mm of overhang, then a cloth bake with quality 5, mass 0.30 kg and bending 0.35 so all four corners fall at once.

## Project 85: A walnut desk organiser

A 240 by 130 mm tray carved out of one cube, 6 mm walls and a 12 mm base, a 105 mm back panel, then two dividers that split it into 69, 78 and 75 mm compartments.

## Project 86: A slatted umbrella stand

A 240 mm disc with a drip tray cut into it, then sixteen 18 mm slats on a 114 mm radius driven by one rotated empty, tied together by a rim ring.

## Project 87: A boot jack

A 300 mm board with a 60 mm round-backed notch cut into one end, tilted 15 degrees on a single foot so the notch catches a heel 4 mm off the floor.

## Project 88: A firewood log holder

Two A-shaped end frames joined by two rails set 66 mm apart, so a 90 mm log drops into the gap and the pile cannot roll off the bed.

## Project 89: A cookbook stand

A 240 mm back panel leaning 15 degrees, hinged on its own bottom edge, with a base, a front lip and a closed book that stays put.

## Project 90: A wall-mounted tool rack

A 420 mm backboard cut into five 84 mm bays with loop cuts, a shelf along the bottom and five pegs snapped to the bay centres.

## Project 91: A jewellery box with a lift-out tray

A 180 mm box with 6 mm walls, a four strip ledge that lifts the tray 6 mm off the floor so a finger reaches under it, and a lid with a 2 mm reveal.

## Project 92: A tea box with a sliding lid

A 220 mm box hollowed to 8 mm walls, two grooves cut 12 mm below the rim so the lid slides in and cannot lift out, and two dividers that leave three compartments.

## Project 93: A through dovetail

Two 22 mm boards, a 100 mm layout of two tails and two half-pins, a 1 in 6 slope built as a tapered prism, and a Boolean that turns the same prism into the pins.

## Project 94: A bridle joint

A 38 mm post keeps a 19.6 mm tongue, the rail loses a 20.4 mm slot and keeps two 8.8 mm cheeks, and an 8 mm pin stops the rail lifting off.

## Project 95: A half-lap joint

Two 38 mm arms each notched by 19 mm, a 38 by 38 mm overlap, and a 9 mm peg through both halves.

## Project 96: A mortise and tenon with a wedge

A 24 by 56 mm mortise through a 38 mm stile, a 22.5 by 54 mm through tenon, and a walnut wedge that spreads the cheeks to lock it.

## Project 97: A box joint

Ten 11 mm divisions across a 110 mm board: five square fingers on each piece, interlocking like clasped hands.

## Project 98: A chamfered leg

A 40 by 40 by 300 mm oak leg with the four top edges cut back 6 mm, so the end grain ends in a flat band instead of a sharp arris.

## Project 99: A housed shelf

An 18.2 mm dado cut 6 mm deep across a 300 by 140 mm panel, and an 18 mm shelf standing in it with 0.1 mm of clearance on each side.

## Project 100: A turned leg

A 300 mm leg revolved from a thirteen-point profile: a 40 mm block, a bead and cove, a 25 mm shaft and a foot bead.

## Project 101: A frame and panel door

A 300 by 400 mm door in four pieces: 6.4 mm grooves down every inner edge, and a 6 mm panel that sits in them and is glued to nothing.

## Project 102: A mitred frame

A 260 by 340 mm picture frame in four trapezoids: every end cut at 45 degrees, and four corners that have to add up to 360.

## Project 103: A slatted panel

Nine oak slats across 300 mm, from one modelled slat and an Array modifier: the pitch, the eight gaps, and the count that falls out of the arithmetic.

## Project 104: A sliding dovetail

A 20 mm groove with a 1:6 undercut in a 300 mm board, and the rail that can only enter from one end: the slope, the floor width, and the clearance that lets it slide.

## Project 105: A cove moulding

A 30 by 35 mm profile with a 20 mm radius cove, extruded 300 mm: the centre that puts the arc on both planes, and how many segments it takes to read as a curve.

## Project 106: A bowtie inlay

A walnut patch 80 mm long with 30 mm ends and a 14 mm waist, set into a 12 mm pocket in a 22 mm board: the 1:5 slope, and the offset that fits it.

## Project 107: A louvre panel

A 300 by 200 frame with nine slats tilted 30 degrees at a 14 mm pitch: what a leaning slat costs in height, and what angle it actually blocks.

## Project 108: A scarfed beam

Two 260 mm pieces joined end to end with a 120 mm overlap at 1 in 6: the slope that makes the joint strong, and the slide that makes it creep.

## Project 109: A dowelled corner

An 80 mm stile and a 200 mm rail held by three 8 mm dowels: the pattern that avoids splitting, and the void that lets the joint close.

## Project 110: A square carcass

A 400 by 300 frame of four hinged corners: the diagonal that tells you it is square, and the brace that keeps it that way.

## Project 111: A bent lamination

A 70 degree rail bent from eight 2.5 mm strips on a 250 mm form: the lengths that make the arc, and the strain that decides how thin a strip has to be.

## Project 112: A coopered trough

Ten staves over 180 degrees, each edge bevelled at 9: the angles that close the joints, and the 1.85 mm each flat face falls short of the curve.

## Project 113: A compound mitre

A sprung crown moulding in an inside corner: the two saw settings a 38 degree spring demands, and the plane both cut faces have to land on.

## Project 114: A wedged through tenon

A tenon through a post, split by one saw cut and locked by two tapered wedges: the geometry of the cut, and how far the wedge has to travel.

## Project 115: A breadboard end

A cross piece on the end of a table top: three tenons so the top can move, one pin to hold the centre, and a hole drilled off centre to draw it shut.

## Project 116: A torsion box shelf

Two thin skins and a grid of ribs: why the gap between them does the work, and how far apart the ribs can go.

## Project 117: A kerf-bent panel

A flat 18 mm board curved through ninety degrees by saw cuts on its inside face: how deep to cut, and how the radius falls out of the kerf.

## Project 118: A chip-carved panel

Twenty-eight triangular cuts in offset rows, each one three flat facets meeting at a point: the geometry of a single chip, then the pitch that turns chips into a pattern.

## Project 119: A shave horse

A bench you sit on to hold work for a drawknife: an arm on a pin, a head and a fixed jaw that leave a 32 mm mouth, legs splayed in two directions, and a treadle on a cord.

## Project 120: A wooden plane

A beech body with a 45 degree bed: the throat and the 6 mm mouth that make it cut, then the iron, the cap iron and the wedge that hold the blade in place.

## Project 121: A panel gauge

A beam through a mortised head for scribing a line down a wide panel: the 16.2 mm mortise and its 0.10 mm of play, then the pin, the wedge and what that play costs at the tip.

## Project 122: A holdfast

A bent iron bar that holds work to a bench: 16 mm in a 17 mm hole, the lean that play produces, then the reach and the spring that turn a hammer blow into grip.

## Project 123: An F-clamp

A 500 mm bar with a fixed jaw, a sliding jaw and a screw: the play in the slot and the tilt it causes, then the pitch that turns a hand push into 7.9 kN.

## Project 124: A bevel-edge chisel

A 130 mm blade ground at 25 degrees and a turned handle: the bevel that makes the edge, then the ferrule and hoop that keep the handle in one piece.

## Project 125: A bow saw

A wooden frame holding a narrow blade: two 400 mm arms and the crossbar that set the depth of cut, then the cord and toggle whose twist puts the blade in tension.

## Project 126: A drawknife

A 250 mm blade with a handle at each end: the taper that makes an edge a drawknife can lever with, then the right-angled handles and the two-handed pull.

## Project 127: An adze

A 160 mm blade scooped on a 70 mm radius: why an adze cuts on the swing, then the socket and the handle at 60 degrees.

## Project 128: A screwdriver

A wedge on the end of a lever: the tip that has to fill the slot before anything else matters, then the handle that makes 1.6 N m and what a screw does with it.

## Project 129: A plumb bob

A weight that finds vertical on its own: the cone and where its mass sits, then the line, the swing and the 16 mm that keeps it honest.

## Project 130: A chalk line

Fifteen metres of cord on a 40 mm drum: how the length fits, then the 5.5 mm the line sags and why a snap mark is still straight.

## Project 131: A hatchet

A 30 degree edge and 8.8 degree cheeks on a 25 mm eye block, then the handle it hangs on: a tapered eye, a wedge, and 300 mm of swing radius.

## Project 132: A spirit level

A vial bent to a 2 m radius that moves the bubble 2 mm per millimetre per metre, then the 600 mm frame that turns that reading into 0.3 mm of error.

## Project 133: An awl

A 1.7 degree taper per side that parts wood fibres instead of cutting them, and the 90 mm handle and brass ferrule that take the push.

## Project 134: A froe

A 300 mm blunt blade that follows the grain instead of cutting it, and the 400 mm handle across its end that turns a 200 N push into 280 N of splitting force.

## Project 135: A try square

A 150 mm wooden stock with a brass plate and two rivets, and the 1.6 mm blade that turns a 0.2 mm gap between two scribed lines into 0.67 mm of error per metre.

## Project 136: A card scraper

A 0.6 mm steel card bowed 3 mm into a 9.17 degree arc and held at 75 degrees, plus the 12 mm burnisher that rolls a 0.05 mm hook onto its edge.

## Project 137: A honing guide

A 90 x 45 x 12 mm steel body with a brass knob and a 12 mm roller, holding a 150 x 60 x 6 mm blade at 25 degrees, and the projection distances that set the bevel.

## Project 138: A saw vice

Two 600 x 80 x 20 mm hardwood jaws with a 9 mm slot, an M8 bolt at each end, and a 0.5 mm saw plate standing 25 mm proud with 189 teeth at 8 TPI.

## Project 139: A shooting board

A 500 x 300 x 18 mm base with a 500 x 40 x 60 mm fence, a 45 degree ramp 60 mm high, and a stop block: the flip test that doubles a fence error, and the 4.9 mm gap one degree of ramp opens.

## Project 140: A scratch stock

A 150 x 55 x 25 mm oak body with two cheeks and a 1.2 mm scraper blade 0.2 mm proud of the sole: the projection that sets the depth of cut, a 2500 N clamp, and the 60 advances a 3 mm bead costs.

## Project 141: A trestle

A 900 x 75 x 50 mm beam on edge with four legs splayed 12 degrees along it and 8 across: the 6.0 MPa of bending stress under 200 kg, the 0.96 mm of deflection, and the 664.5 mm leg a 650 mm drop actually needs.

## Project 142: A glue pot

A 120 mm water pot with an 84 mm glue pot standing in an 18 mm jacket: the 60 kJ it takes to reach 70 C, why collagen cannot take 90, and the 1 to 1.8 mix that has to be weighed.

## Project 143: A router plane

A 200 x 60 x 12 mm sole bridging the groove with a 12 mm iron hanging 2 mm below it: the 0.05 mm of hollow that transfers straight into the work, and a depth screw that moves the iron 0.25 mm a quarter turn.

## Project 144: A planing stop

A 60 x 5 mm toothed plate in a 6 mm mortise, standing 12 mm proud of a 40 mm bench top: the 94 MPa of bite under a plane's push, the 1500 N the mortise carries, and the eight teeth you file yourself.

## Project 145: A mitre box

A 480 x 180 mm trough with a 90 degree slot and two at 45 degrees, a back saw standing in one of them: a 1.2 mm slot against a 1.0 mm kerf, 0.13 degrees of tilt over a 63 mm cut, and the doubling that turns 0.2 degrees into a millimetre of daylight.

## Project 146: A waterstone

A 200 x 60 x 25 mm stone standing 3 mm proud of a 240 x 100 mm box, with the blade on it: 0.3 mm of dish over a 60 mm blade band, 0.57 degrees of crowned bevel, 3600 mm3 to flatten and 15 micrometres of scratch at 1000 grit against a 0.5 micrometre edge.

## Project 147: A tool roll

A 520 x 320 mm canvas roll with 140 mm pockets at a 40 mm pitch and two ties at the middle: 15 mm of cloth between a 25 mm chisel and its neighbour, a 39 mm bundle from 300 mm of 3 mm canvas, and 200 kPa through a 20 mm webbing.

## Project 148: A bench hook

A 300 x 230 mm bed with a 45 mm hook over the bench edge and a 20 mm stop at the far edge: 100 kPa on the stop's glue line, 1 degree out of square is 5.2 mm across a cut, and a 1.2 mm kerf that skins the bed a dozen cuts at a time.

## Project 149: A sliding bevel

A 220 x 40 mm stock and a 180 mm steel blade on one brass screw: a screw 2 mm off the reference face is 0.76 degrees on every angle, half a degree of slop is 1.6 mm at the tip, and 1.5 Nm on a 6 mm brass face holds 1250 N.

## Project 150: A plane hammer

A 22 mm brass face and a 29 mm wooden one on a 150 g head, with a 200 mm tapered hickory handle: 0.3 J in a tap against the 0.15 J a wedge needs, 74 percent more area on the wood, and a balance point 70 mm from the head.

## Project 151: A saw till

A 400 x 120 x 220 mm case with a kerf board and a comb: 4.9 N of saw going straight down into the base, a 1.2 mm plate in a 4 mm slot, and a 15 degree lean that puts the mass 31 mm behind the toe.

## Project 152: Winding sticks

Two 20 x 150 x 50 mm sticks stood on a 600 x 150 x 20 mm board: one arcminute is 0.15 mm at half a metre, a 0.2 mm difference between the pair reads as 4.6 arcminutes of twist, and a 0.5 degree fault lifts one end 1.31 mm.

## Project 153: A bench vice

A 200 x 100 mm vice hanging under a 700 mm bench top: a 24 mm screw on a 4 mm pitch and a 200 mm handle give 157 to 1, 100 N arrives at the jaws as 4.7 kN, and two 16 mm bars 140 mm apart stop the jaw turning.

## Project 154: A hand drill

An eggbeater drill lying on a bench: a 60 tooth wheel driving a 15 tooth pinion, a 55 mm crank throw turning 60 N into 11.2 N·m at the chuck, 480 rpm at the bit, and a side knob on the spindle axis to take the thrust.

## Project 155: A paddle strop

A leather faced paddle on a bench with a chisel lying on it: 4 mm of leather on 18 mm of board, a 25 degree bevel touching over its full 1 mm width, 200 mm strokes that stop 50 mm short of each end, and 1 micrometre compound at 7.7 MPa under the edge.

## Project 156: A trammel

A beam compass on a bench: two brass sliders 500 mm apart on a 600 mm beam, needles tapering to 0.3 mm, a 1000 mm circle, a 0.5 mm setting error that is 1.25 percent at 40 mm and 0.1 percent at 500, and 0.23 mm of sag with the width in the plane of the arc.

## Project 157: A sawbench

A low pine bench on splayed legs: a 600 x 250 x 40 mm top at knee height, four legs leaning out 12 degrees onto a 419 mm footprint, a 19.3 degree tipping angle, 85 mm of overhang past the leg line so the saw clears, and rails at 200 mm that cut the racking by 22 times.

## Project 158: A marking knife

A marking knife on a board: a 0.1 mm cut against a 0.5 mm pencil line, 8.3 MPa under a 0.02 mm edge, a 3.5 mm single bevel with a flat back that runs against the square, and a blade set 25 degrees off a 110 mm handle so the knuckles clear the stock.

## Project 159: An oil can

An oil can on a bench: a 2.2 mm spout tip metering 0.03 mL drops, flow falling with the fourth power of the bore, oil climbing 5.9 mm up the spout on its own, and a 68 mm diaphragm that moves 2.2 mL per press, just more than the 2.04 mL the spout holds.

## Project 160: A bench grinder

A bench grinder on a bench: a 150 mm wheel at 2850 rpm running at 22.4 m/s and a worn 100 mm wheel down to 14.9 m/s, 0.84 N m from a 250 W motor, guards built as half annuli so the wheel sits inside them, and a tool rest held 2 mm from the wheel face.

## Project 161: A spring pole lathe

A pole lathe on the shop floor: a 250 mm treadle stroke turning a 50 mm blank 1.59 times, a 2.6 kN/m ash pole storing 4.7 J against a 2.9 J return, 353 N on the foot through a 0.26 m treadle, and a tool rest 5 mm from the work at 10 mm below centre.

## Project 162: A cyclone dust separator

A cyclone on a 380 mm bin: 20 m/s of transport velocity through a 50 mm hose carrying 141 m3/h, a shop vacuum managing 17.0 m/s, 306 g of spin at the vortex finder, and 0.38 s inside the cone to throw the coarse dust at the wall.

## Project 163: A board jack

A board jack holding the far end of a 2.4 m board: 27.6 N of board on the arm plus 133 N from a 100 N hand at the overhang, 115 kPa of bearing, 48 N m at the foot that lifts it against its own 42 N, and a 140 mm collar taking 343 N as a couple.

## Project 164: A bench drill

A bench drill in Blender 4.5: a 1420 rpm motor on four pulley steps from 761 to 2651 rpm, a 10 mm bit at 55 m/min and a 25 mm bit at 60 m/min, 150 mm of handle arc for 18 mm of quill travel and 167 N of thrust, and a 5 mm bit that bends 0.17 mm under 50 N of side load.

## Project 165: A screw box

A wooden screw box in Blender 4.5: a 6.4 degree helix on a 17 mm mean diameter and a 14 degree friction angle that makes the screw self-lock, 8.9 to 1 ideal against 3 to 1 real, 1262 N of thrust from 20 N on a 200 mm handle, and a 14 mm core carrying 6.5 MPa against beech at 10.

## Project 166: A shaving horse

A shaving horse in Blender 4.5: a treadle lever of 3 to 1 feeding an arm of 1.8 the other way, so 150 N of foot arrives as 250 N at the jaw, 0.10 MPa on a 50 mm face, 150 N of grip against a 100 N cut, and a jaw face at 12 degrees that stays under beech's 16.7 degree friction angle.

## Project 167: An air cleaner

An air cleaner in Blender 4.5: a 57.6 m cubed shop wanting 345 m cubed an hour, a 0.25 m squared filter at 0.40 m a second passing 360, 33 W of motor against 100 Pa of drag, and a 10 micron wood particle that falls 2.1 mm a second and stays up for 19 minutes.

## Project 168: A spindle sander

A spindle sander in Blender 4.5: a 12 mm drum at 1725 rpm running 1.08 m a second against a 75 mm drum at 6.77, a 25 mm stroke at 60 a minute against 28.75 turns a second so each turn advances 0.87 mm, and a 12 mm gap that tips anything under 24 mm.

## Project 169: A thicknesser

A thicknesser in Blender 4.5: two knives at 8000 rpm on a 6 m a minute feed advancing 0.38 mm per knife, 68 cuts to the inch, 25 cubic centimetres a second at 1 mm deep, and rollers 200 mm apart that make every board snipe at both ends.

## Project 170: A bandsaw

A bandsaw in Blender 4.5: two 460 mm wheels 700 mm apart take a 2845 mm blade, a 470 mm throat and 390 mm of resaw, the wheel turns 692 rpm for a 1000 m a minute blade, and the 6 x 0.5 mm blade at 900 N bends 0.12 mm over a 60 mm guide span.

## Project 171: A table saw

A table saw in Blender 4.5: a 254 mm blade at 4000 rpm running 53.2 m a second and taking 0.062 mm a tooth at a 10 m a minute feed, a 3.2 mm kerf closed by a 3.0 mm riving knife within 5 mm of the teeth, and a fence that walks the work 0.1 mm sideways per 0.019 degrees.

## Project 172: A hollow chisel mortiser

A mortiser in Blender 4.5: a 12.7 mm square chisel with 2 mm walls cutting 102 square millimetres, a 10 mm auger at 3000 rpm leading it by 4 mm, and a 5 to 1 lever turning 200 N into 1000 N, which is 9.8 MPa against oak at 10.

## Project 173: A vacuum veneer press

A vacuum veneer press in Blender 4.5: 101.3 kPa is 10.3 tonnes a square metre, a 0.768 m2 platen sees 7.9 tonnes at full vacuum and 6.3 at 80 kPa, a 0.078 m3 bag takes 56 seconds to pull down, and why no bag can beat one atmosphere.

## Project 174: A steam bending box

A steam box in Blender 4.5: one hour of steam per 25 mm of thickness, a 20 mm plank at 48 minutes, a 0.040 m3 box needing 0.1 kg of water against a boiler making 3 kg an hour, and a 20 mm plank on a 300 mm radius stretching 3.3 per cent against oak's limit of 2.

## Project 175: A dust extractor

A dust extractor in Blender 4.5: a 100 mm duct at 20 m a second carrying 9.4 m3 a minute against a 50 mm hose at 2.4, chips settling at 15, 288 Pa of loss in 3 m of hose, and a 0.63 m2 bag that takes the flow down 40 per cent before it looks full.

## Project 176: An anvil on a stump

An anvil in Blender 4.5: a 1 kg hammer at 4 m a second leaving 18 per cent of its energy in a 20 kg anvil and 4 per cent in a 100 kg one, a 250 mm rebound test, a face at knuckle height, and a horn from a 58 mm radius to 14.

## Project 177: A slip roll

A slip roll in Blender 4.5: a top roll 12 mm below the line of two bottom rolls 120 mm apart bending a sheet to 156 mm, the roll radius as the tightest bend, 4 per cent springback, 60 mm of flat end, and a capacity that falls with the cube of the width.

## Project 178: A spot welder

A pedestal spot welder in Blender 4.5: 6000 A through 100 micro-ohms for 0.15 s putting 540 joules into the joint, a nugget five times the square root of the thickness, copper arms at a tenth of steel's resistance, 2 kN of force and a 0.15 s hold.

## Project 179: A hydraulic shop press

A 20 tonne H-frame press in Blender 4.5: a 75 mm ram at 44 MPa giving 196 kN from a 250 N push on a 20 to 1 lever, a 39 to 1 area ratio that costs 39 strokes for a 20 mm stroke, a beam that springs 0.18 mm and 32 mm table pins at 122 MPa.

## Project 180: An English wheel

An English wheel in Blender 4.5: 2 kN over a 0.5 mm nip is 800 MPa, a 250 mm crown stretches a 1 mm sheet by 0.2 per cent and 0.6 mm a pass, fifty passes for a 60 mm dish, and 5 mm tracks that have to overlap or leave a ridge.

## Project 181: A gas forge

A two-burner gas forge in Blender 4.5: a 1.2 mm jet passing 0.9 kg of propane an hour for 11.5 kW, air cut to 10 volumes for a reducing flame, a 0.4 m/s flame speed that sets the burner tube, and 25 mm of ceramic fibre that costs 3.3 kW against 6.1 kW for one open 150 mm port.

## Project 182: A manual tube bender

A hand tube bender in Blender 4.5: a 145 mm die on a 25 mm tube is a 5.8 to 1 ratio, a 90 degree bend at a 157.5 mm centreline eats 247 mm of tube and stretches the outer wall 7.9 per cent, and mild steel springs back 2 degrees and 3 per cent of radius.

## Project 183: A box and pan brake

A box and pan brake in Blender 4.5: an 880 mm sheet of 1.2 mm steel held flat by a clamp bar and three screws, a 2.4 mm setback that puts the bend line out past the clamp edge, a shortest flange of about 6 mm before the sheet slips, and a 0.33 K factor giving 2.5 mm of bend allowance and 2.3 mm of deduction.

## Project 184: A pair of blacksmith tongs

Blacksmith tongs in Blender 4.5: a 420 mm rein on a 95 mm jaw is 4.4 to 1, so a 150 N squeeze grips with 660 N; stepped jaws keep the reins parallel on 12 mm stock; and a 500 mm taper from 20 mm to 11 mm keeps the hand out of the inverse square of a 267 kW flame.

## Project 185: A swage block

A swage block in Blender 4.5: five half-round grooves from 20 to 42 mm across the mouth so a bar is held along its whole underside, a bar in an oversize groove flattening instead of drawing out, and 40 kg of cast iron that needs 1.84 MJ, about 115,000 hammer blows, to warm by 100 K.

## Project 186: A lever punch

A hand lever punch in Blender 4.5: a 340 mm lever on a 42 mm ram is 8 to 1 and gives 3.2 kN, which makes a 3 mm hole in 1.5 mm steel but not an 8 mm hole in 2 mm; and the die hole runs 0.2 to 0.3 mm larger than the punch, because that clearance is what shears instead of tearing.

## Project 187: A cone mandrel

A blacksmith's cone mandrel in Blender 4.5: a 140 to 80 mm cone over 360 mm turns circumference into height, so a 110 mm ring reads 345.6 mm and 2 mm of circumference is 3.8 mm of height; and steel that cools from 900 degrees comes back 1.06 per cent smaller, which is 7 mm lower on the cone.

## Project 188: A bit brace

A carpenter's bit brace in Blender 4.5: the side handle 125 mm off the bit axis is a 250 mm sweep, so 200 N on the handle is 25 newton metres, 157 joules a turn, and a 5 mm lead screw turns a 40 mm hole in 8 turns; and the bit grips on an 11 mm square tang because friction in a round chuck carries only 4 of those 25 newton metres.

## Project 189: A soldering copper

A tinsmith's soldering copper in Blender 4.5: half a kilogram of copper at 385 joules per kilogram kelvin holds 63.5 kilojoules at 350 degrees, which is about 48 pipe joints, because a 20 gram fitting takes 1.3 kilojoules and the solder takes 25 joules; and the face is tinned because a wet face passes 138 watts where a dry oxide face passes 18.

## Project 190: A draw plate

A wire draw plate in Blender 4.5: 4.00 mm wire is 12.57 square millimetres and a 3.60 mm die leaves 10.18, a 19 per cent cut that takes 2.24 kilonewtons of pull, and the hole is a bell, a 16 degree cone and a land half the diameter, 12 mm of it inside a 14 mm plate.

## Project 191: A V-block

A hardened V-block in Blender 4.5: in a 90 degree V the centre of a bar sits 1.414 radii above the apex, so a 20 mm bar is 14.14 mm up and its axis stays on the bisector at any diameter, while the sensitivity of 1 over sin theta is 1.414 here, 1.155 at 120 degrees and 2.0 at 60.

## Project 192: A bearing puller

A two-jaw bearing puller in Blender 4.5: a 16 mm forcing screw at 9 newton metres pulls 2.8 kilonewtons through a thread whose 25 to 1 ramp friction cuts to about one in eight, and each 12 by 18 mm jaw leg then carries 1.4 kilonewtons over 110 mm for 237 megapascals, which is what makes this a 300 kilogram tool.

## Project 193: A sine bar

A sine bar in Blender 4.5: the sine of the angle is the stack height over the 100 mm between the roller axes, so 30 degrees is 50.000 mm and 1 degree is 1.745 mm, a 0.01 mm stack error at 30 degrees is 24 arc seconds, and the same error at 60 degrees is nearly double because the cosine halves.

## Project 194: An outside micrometer

An outside micrometer in Blender 4.5: a 0.5 mm screw pitch and 50 thimble divisions give 0.01 mm per mark, a 25 mm range is fifty turns, a reading of 7.5 plus 23 marks is 7.73 mm, the ratchet holds the measuring force at 5 to 10 newtons, and 1.5 kelvin of hand heat on the frame moves the reading more than 20 newtons of force does.

## Project 195: Aviation snips

Aviation snips in Blender 4.5: a 150 mm handle at 300 newtons puts 1.1 kN on the blade and the compound link doubles it to about 2.2 kN, the curved edge keeps the contact at 4 mm so 1.2 mm mild steel needs 1.44 kN instead of 14.4, and the offset decides which way the waste curls and how tight a curve the blade can follow.

## Project 196: A countersink

A countersink in Blender 4.5: an 82 degree included angle is 41 degrees a side and a tangent of 0.869, so an M6 head with 3.0 mm to sink needs 3.45 mm of depth while a 90 degree hole is only 3.0 mm deep and leaves the head 0.45 mm proud, and at 318 rpm the rim runs at 25 metres a minute while a point 1 mm from the axis runs at 2.

## Project 197: A hand file

A hand file in Blender 4.5: single-cut teeth lean about 60 degrees off the axis so a 24 mm blade needs 13.9 mm of length to cross, a double cut crosses them at 45 degrees for faster rougher work, the teeth bite only on the push, and the tang is left soft at the end of a blade hardened to about 65 HRC.

## Project 198: A spherometer

A spherometer in Blender 4.5: three feet on a 50 mm circle and a screw that measures the sagitta, so the radius is r squared over 2s plus s over 2 and 1.00 mm of sagitta is 1250.5 mm, while the sensitivity r squared over 2 s squared means 0.01 mm of error is 12.5 mm of radius at 1.00 mm and 200 mm at 0.25 mm.

## Project 199: A telescoping bore gauge

A telescoping bore gauge in Blender 4.5: the plungers store a chord, and a chord is only the diameter when it passes the centre, so a 5 degree tilt in a 50 mm bore stores 49.81 mm and the tilt has to stay under 1.15 degrees to hold 0.01 mm; the gauge then hands the size to a micrometer, which doubles the error and makes the spring force and the part's heat matter as much as the screw.

## Project 200: A feeler gauge

A feeler gauge in Blender 4.5: each leaf is a strip of known thickness and the gap is measured by whether it fits, so 0.15 mm in and 0.20 mm out means the gap lies between them; a 0.50 mm leaf needs 1.4 newtons to bend 5 mm and a 0.05 mm leaf 1.4 millinewtons, and because a leaf is rolled to plus or minus 0.005 mm the thin end of the set is ten per cent uncertain.

## Project 201: A hand reamer

A hand reamer in Blender 4.5: it follows the drilled hole and cannot move it, so a drill that wanders 0.1 to 0.3 mm stays wandered; a 10 mm reamer takes 0.2 mm on diameter from a 9.8 mm hole, about 94 cubic millimetres over 30 mm, its lead tapers 0.8 mm of radius in 12 for a 3.8 degree half angle, and it is turned forward only at 3.1 metres a minute.

## Project 202: A vernier caliper

A 150 mm vernier caliper in Blender 4.5: its vernier has 50 divisions over 49 mm so each is 0.02 mm shorter than a main division and a reading of 12.74 mm comes from the 37th line, the jaws have to close to 0.00 or the error is carried into every reading, the four faces measure outside, inside and depth, and 5 K of hand heat on 150 mm of steel is 8.6 microns.

## Project 203: Combination pliers

A pair of combination pliers in Blender 4.5: each half is a lever with the pivot between hand and jaw, so a 100 mm handle driving a 20 mm jaw multiplies grip five times and the cutter notch at 6 mm multiplies sixteen, the jaws stay parallel at one opening only so they grip two edges and round a nut at its corners, the serrations bite 0.05 mm, and the rivet carries the sum of both jaw forces.

## Project 204: An adjustable wrench

An adjustable wrench in Blender 4.5: a knurled worm drives a rack at about 1.5 mm a turn so 20 turns sweeps a 30 mm capacity, the fixed jaw carries the load in compression while the moving jaw pushes through the rack and worm so the wrench is pulled with the fixed jaw leading, the head sits 15 degrees off the handle so a flip takes a fresh bite 30 degrees round, and 200 mm at 200 N is 40 newton metres.

## Project 205: Bolt cutters

Bolt cutters in Blender 4.5: a 600 mm handle on a 45 mm cam link multiplies thirteen times and the jaw stage another 1.67, so two hands at 300 N put about 13 kN on the jaws, an 8 mm mild steel bolt needs 12 kN and a 10 mm one needs 19, the two edges ride on one plane and pass each other so the bolt is sheared rather than crushed, and a bolt at the jaw tips gets half the force it gets at the throat.

## Project 206: A tap wrench

A tap wrench in Blender 4.5: the tap drill is the major diameter minus the pitch, so M10 by 1.5 takes 8.5 mm and leaves about 80 per cent of the thread while a 9.0 mm drill leaves 55 per cent and half the load, taper and plug and bottoming taps differ only in how much lead is ground off, and the two handles 100 mm from the axis give 12 newton metres at 60 N a hand because a tap at 62 to 64 HRC breaks in bending rather than torsion.

## Project 207: A wheelbarrow

A wheelbarrow in Blender 4.5: the wheel is the fulcrum and the hands are the effort, so a load whose centre of gravity sits a third of the way back puts two thirds of 735 N on the wheel and 245 N on the hands, loading it forward lightens the hands and makes it tip sooner, a 25 mm kerb under a 350 mm wheel needs about 60 per cent of the weight to climb, and one wheel is one line of support so the load has to stay centred over the contact patch.

## Project 208: A padlock

A padlock in Blender 4.5: five holes cross from the plug into the body and each holds a key pin and a driver pin, so the plug turns only when all five gaps sit on the shear line at once, bitting steps of about 0.5 mm over five or six depths give 3,125 or 7,776 combinations, the springs carry no security, and the load runs through the shackle, its notch, the bolt and the body wall so the weakest of those four decides the strength.

## Project 209: A crowbar

A crowbar in Blender 4.5: the bar is a lever, so the force at the nail is your push times the long arm over the short arm and a 1.2 m bar with the notch 30 mm from the nail turns 250 N into about a tonne, while the bar itself bends before the nail pulls; the claw forks so a nail head slides between two prongs, its curved underside rolls along the board to keep the lift coming, and the hardened tip sits on a softer shaft so it bends instead of snapping.

## Project 210: A butt hinge

A steel butt hinge in Blender 4.5: the weight runs from the screws into the leaf, into the five barrels, across the pin in double shear and back out through the other leaf, so the pin is the only part that carries the whole door and a third hinge stops the door rocking rather than adding strength; the 0.8 mm gap between the leaves and the slots between the barrels are what let it close and turn, the squeak is steel on steel once the grease is gone, and the countersink is a wedge that pulls the leaf tight.

## Project 211: A snatch block

A steel snatch block in Blender 4.5: a fixed sheave only changes the direction of a pull, while a sheave on the load puts two rope parts on it and halves the force at twice the rope travel, so you count the parts at the moving block rather than the wheels and allow about 5 per cent per sheave for friction; the groove holds the rope in line with the pin so the tension stays radial, and the sheave diameter sets rope life at about 8 to 1 for a static hold and 15 to 1 or more for a running rope.

## Project 212: A garden spade

A garden spade in Blender 4.5: a flat steel plate buckles along its middle, so the blade is dished and the load has to stretch the surface before it can fold, which is why two shallow planes do the work of a much thicker plate; the edge is ground to about 20 degrees on one side so the flat back runs straight down the cut, the socket is a taper rather than a tube so the shaft is gripped all the way round over 115 mm, and the mouth of the socket is where the bending moment meets the smallest section, which is where a spade breaks.

## Project 213: A screwgate carabiner

A screwgate carabiner in Blender 4.5: the load runs along the spine, so a 24 kN frame is marked 24 kN along its major axis, about 8 kN across its short width and about 7 kN with the gate open, because an open gate turns the closed ring into a C and the two bends have nothing holding them apart; the spring only holds the gate shut and carries no load, the gate nose seats in a notch in the frame and the sleeve covers that joint so it cannot lift out, and the wear that retires a carabiner is in the fine threads and the nose notch rather than the frame.

## Project 214: A brick trowel

A brick trowel in Blender 4.5: the blade is a rhombus because the narrow point picks mortar out of the heap and the broad heel spreads it into a flat bed, the plate is about 1.2 mm of hardened spring steel so it is stiff enough to carry the load and still springs back, and a bent blade leaves a bed in ridges; the tang is bent twice so the handle sits about 40 mm above the blade and behind its heel, which lets the blade lie flat on the bed while the knuckles clear the course below, the handle is set at 15 to 20 degrees so the wrist stays neutral, and the tang and the ferrule are the two parts that break when a trowel is used as a lever.

## Project 215: A lever grease gun

A lever grease gun in Blender 4.5: the handle pivots close to the plunger so a 100 N squeeze becomes about 1,000 N, and a 6 mm piston turns that into roughly 35 MPa, which is why a hand tool can push grease past a bearing seal; a follower spring keeps the grease against the inlet and a check valve holds the pressure between strokes; and the coupler is a sleeve with four sprung jaws that open over the nipple and drop into the groove behind it, while the zerk on the machine is a spring-loaded ball valve that only opens when a gun is on it, and the tip is the one place where dirt can be pushed straight into a bearing.

## Project 216: A turnbuckle

A jaw and eye turnbuckle in Blender 4.5: one end of the body is a right-hand thread and the other is a left-hand thread, so turning the body winds both rods in at once and one revolution takes up two thread pitches, which is how a stay can be tensioned when both ends are already pinned; the whole fitting is in tension and every part sits on the body axis, the thread root sets the strength rather than the rod diameter, the clevis pin works in double shear across two forged plates, and the eye is only meant to be pulled along the axis because a sideways pull bends the ring open.

## Project 217: A P-trap

A white plastic P-trap in Blender 4.5: the U stays full after the sink drains and that standing water is the seal that keeps sewer gas out, measured from the weir down to the bottom of the bend where codes want 50 to 100 mm, so a shallow trap evaporates or gets pulled out and a deep one holds solids; a vent admits air at the top of the trap arm so the falling slug of water cannot siphon the seal away, the arm falls about a quarter inch per foot so it does not hold water, and the lowest point of the assembly is the bend, which is why the cleanout plug sits there.

## Project 218: A circlip

A grooved steel shaft and a circlip in Blender 4.5: the ring is stamped from spring steel and left open on one side so its diameter can change, an external ring being opened to pass over a shaft and an internal one squeezed into a bore, and the lugs carry holes for circlip pliers; the ring does not grip by friction but sits in a machined groove and is pushed sideways into the groove shoulder, the groove is wider than the ring and deeper than its inside diameter so the ring never bottoms, a circlip locates a part rather than carrying thrust, and the groove is a stress raiser where a fatigue crack starts.

## Project 219: A ball bearing

A deep groove ball bearing in Blender 4.5: a bearing turns sliding into rolling because a ball deforms its track very slightly instead of rubbing on it, which drops friction from about 0.15 to 0.001; the rings are hardened steel with a groove a little larger than the ball so the ball touches on a narrow band and steers itself, and the deep groove lets the bearing carry a push along the shaft as well as across it; without a cage the balls migrate and crowd into the loaded side and rub against each other at twice the orbital speed, the pockets hold them 40 degrees apart on a nine ball bearing, the cage guides but carries no load, and the ring that turns with the load takes an interference fit while the stationary ring is a push fit.

## Project 220: A pair of spur gears

A steel and a bronze spur gear in mesh in Blender 4.5: a real gear tooth is an involute, the curve traced by unwinding a string from a circle, because two involute faces transmit a steady angular ratio instead of pulsing once per tooth; the force always acts along one line at the pressure angle, usually 20 degrees, so the teeth roll at the pitch point and slide everywhere else, fastest at the tip against the root, which is why gears need oil and why a worn gear fails at the root and the tip; the module is the pitch diameter divided by the tooth count, and two gears mesh only if they share the module and the pressure angle, the circular pitch is the module times pi and a tooth is half that thick at the pitch circle, and teeth are cut slightly thin to leave backlash so the pair does not jam when it warms up.

## Project 221: A ball valve

A brass ball valve in Blender 4.5 with the chrome ball set in front of the body: a quarter turn takes the valve from open to shut because the ball has a hole bored straight through it, and in the open position the bore is part of the pipe, so an open ball valve hardly restricts flow; the lever ends up along the pipe when open and across it when shut; the stem is sealed by O-rings and made so pressure cannot blow it out; the valve is not a throttle, because half open the edge of the bore jets water past the soft seat and erodes it; and the ball seals on two rings of soft PTFE rather than on the metal body, because a yielding seat conforms to a polished chrome ball, line pressure gets behind the seat and presses it harder on as pressure rises, and the soft seat is why a standard ball valve is a water fitting, since much above about 200 degrees Celsius PTFE softens and creeps.

## Project 222: A swivel castor

A swivel castor in Blender 4.5: a castor has no steering, and the wheel swings round to follow because its contact with the floor sits behind the vertical axis the castor swivels on, so the floor drags the wheel back and the drag on that offset swings the bracket into line with the direction of travel; it is the same trail that steers a bicycle fork and a car, too little offset makes the castor shiver and too much makes it flop, and most trolleys mix two fixed castors with two swivel ones; the load runs from the bolted plate into the top race, through a ring of balls, into the bottom race and down the bracket to the axle and the wheel, so the swivel bearing is a thrust bearing that lets the bracket turn while carrying the weight straight down, a plain nylon bush is quiet and cheap but drags, twelve balls share the load, the wheel has its own axle bearing, and the rating on a castor is usually set by the wheel, since soft rubber flat-spots and nylon carries more but is noisy.

## Project 223: A jaw coupling

A flexible jaw coupling in Blender 4.5: two hubs each carry three tapered jaws, the jaws of the two hubs interlock like fingers and an amber polyurethane spider fills the six gaps between them, so turning one shaft squeezes the rubber and the rubber pushes back on the other hub, which means the torque travels through the elastomer in compression and no metal touches metal; the gap lets the coupling take a small parallel or angular misalignment that would fight the bearings of a bolted rigid coupling, the driven hub lags the driving one by a few degrees under load and that lag is spring rather than slack, and three jaws give six short fat rubber arms in compression that share the load and cannot buckle, with tapered jaws trapping each arm so it cannot walk out; the rubber absorbs the torque kicks of a motor and the shocks of a jammed load, takes up the clearance so the joint runs quiet and damps torsional vibration, but it takes only a fraction of a millimetre of parallel offset and about one degree of angle, past which the spider is squeezed on one side and pulled away on the other and wears out in weeks, and the failure is quiet, since the machine keeps running while the rubber turns to crumbs until the jaws meet metal.

## Project 224: A hose clamp

A worm drive hose clamp in Blender 4.5: the screw sits in a sheet metal housing at a tangent to the band and its thread drops into the slots punched along the band, so turning the screw walks the thread along the slot edges and drags the band through the housing by one pitch per turn, which means the clamp tightens by pulling its own tail in rather than by spring or lever; a 4.6 mm pitch on a thread nearly 10 mm across the tips is a helix of about eight degrees, under the fourteen degrees that steel needs to run downhill on itself, so the thread holds where it is left with nothing locking it, the same trick that lets a worm gearbox hold a load with the motor off; the cost is speed, twenty five turns to close a 120 mm band, and the gain is a clamp that holds whatever force you screw into it on any hose size, where a spring clamp has one force and one size; the slots are windows that give the thread something to push against and the bridges between them are the teeth it pushes on, with two rails carrying the tension, and the band is only about 0.7 mm of stainless because it has to follow a soft hose and squeeze it evenly over a strip 8 mm wide, which is why the edges are rolled and the housing has a lip, and why past the point where the hose is compressed more turns crush the wall or strip the slot rather than sealing better.

## Project 225: A blind rivet

A blind rivet in Blender 4.5: a tube with a flange on one end and a rod through it whose far end is a ball, so pulling the rod drags the ball into the tail and swells the tube into a second head against the far side of the sheets, which is how one person on one side of the work closes a joint they cannot see; the rod snaps at a groove machined just above the flange and that break load is the whole clamping force of the joint, so a rivet pulls until the mandrel gives way and not one bit harder, and the ball stays captive in the tail, rattling if the hole was too large; the fixing cannot be undone, because there is no slot to turn and no thread to back out, only a drill; every size is sold with a narrow grip range, and outside it the joint either rattles because the tail folded out into open air or never closes because the body did not come through far enough, with the hole at the rivet diameter plus about a tenth of a millimetre; the body is soft aluminium because it has to fold and the mandrel is hard steel because it must not stretch, and a joint that works loose needs another rivet rather than a spanner.

## Project 226: A compression spring

A helical compression spring in Blender 4.5: the wire is a torsion bar rather than a stack of bending hoops, which is why a spring stores so much energy in a small space, and the coils are in series, so the same force passes through every one and the deflections add, which is why more active coils means a softer spring; the rate of a round wire spring is the shear modulus times the wire diameter to the fourth power over eight times the mean coil diameter cubed times the number of active coils, so 1.6 mm wire on a 16 mm mean diameter comes out at about 2 newtons per millimetre, and doubling the wire diameter makes the same spring sixteen times stiffer while doubling the coil diameter makes it eight times softer; the closed end coils are left out of the count because they barely move, which is why nine and a half coils is called an eight coil spring, and they are wound tight and ground flat so the load arrives square instead of on the round of the wire, which keeps the spring compressing along its axis rather than leaning; they also set the solid length, about 15.2 mm here, past which the rate jumps to that of a solid tube, and they are where a spring usually breaks, because the pitch changes abruptly there and the closed coil frets against its neighbour.

## Project 227: A cable gland

A brass cable gland in Blender 4.5, taken apart into its stack: a hexagon body that screws into the enclosure, a rubber insert inside it, and a dome nut that squeezes the insert down a taper so the rubber has nowhere to go but inward and closes on the cable sheath, which is the whole seal, with no gasket to cut and nothing to glue; the seal is on the sheath rather than the conductors, so what matters is the sheath diameter and the gland is chosen for the cable, because a gland fitted to a cable outside its range closes as far as it can and leaves a gap that looks sealed and is not; the second seal is the O-ring or moulded lip under the body shoulder where the thread enters the box; the same squeeze that seals also grips, so a pull on the cable is taken at the gland instead of at the terminals, which is strain relief and is required on any cable leaving a fixed installation, while too much tightening crushes or cuts the sheath and lets water in where the cable flexes; and the locknut is not part of the seal, it pulls the body tight from inside the wall and stops it turning later.

## Project 228: A cable tie

A white nylon cable tie in Blender 4.5, looped into a ring with its tail standing out of the head: a flat strap bent into a circle, a small rectangular head at the top with a strip across its face, a row of shallow teeth stepping along the strap just below the head, and a short straight tail leaving the head and angling up and back; the tie holds with a ratchet, because the strap carries teeth and the head carries a small tongue, the pawl, that sits in their path, so pushing the tail through lifts the pawl tooth by tooth and letting go drives the teeth backwards into it, which is the one direction it will not move, and the load tightens the grip instead of releasing it; the teeth are shallow because every notch is a place a loaded strap can tear, and the pawl is short because a long tongue is a lever that bends or snaps; everything happens in a head about nine millimetres long that holds the pawl, carries the slot the strap threads through and, on a releasable tie, the wedge that lifts the pawl so the strap can be pulled back out; the slot and the strap are the same width so the teeth arrive in line with the pawl, since a strap narrower than its slot rides up on one side and a tooth that passes beside the pawl does not catch; the strap is flat so it cannot twist in a flat slot and so it spreads its pressure on the bundle; nylon because it is strong, moulds teeth and pawl in one shot and does not corrode, but it creeps under a steady load, so a tie loses tension over months without ever slipping; and a plain tie is single use because the pawl cannot be reached from outside, while a reused one holds less each time as the pawl wears and the tooth edges round.

## Project 229: A wall plug

A grey plastic wall plug in Blender 4.5 standing on its collar with a steel screw driven into it: a tapered plug with four fins down its length, a split running down one side, a flared collar at the bottom, and a cross-head screw with a ridged shank entering the top; a screw driven straight into brick holds almost nothing because the hole has to be wider than the screw, so the plug fills the hole and gives the steel thread something soft to cut, which makes it a nut the screw cuts for itself, and because the plug is split at the nose and the shank is wider than the space inside it, driving the screw forces the halves apart so they press out against the wall of the hole, which is where the strength comes from; the load goes screw to plastic thread to expanded nose to masonry as pressure, and the screw never touches the brick, so a plug loose in an oversize hole opens into air and pulls out with the screw still in it; the plug is longer than the screw for a reason that has nothing to do with the screw, because a wall is a hard masonry core under a soft layer of plaster that holds nothing, so the plug has to pass through the skin and sit in the masonry, which is why plugs come in length steps; the collar is a stop that keeps the plug out of the hole and stops it being driven deeper as the screw turns, and the fins centre the plug in a hole that is never round and stop it spinning while the screw cuts in; the drill, the plug and the screw all have to agree, since a screw outside the plug range either strips a shallow thread or splits the plug, and a hollow block or a brick near its edge needs a different anchor rather than a longer plug.

## Project 230: A grommet

A dark rubber grommet in Blender 4.5 set into the edge of a round grey panel with a black cable running through it: two rounded flanges clamped either side of the panel with a narrow groove between them, and the cable passing straight through the bore; the groove is the whole idea, because the panel sits in it and the flanges bear on both faces of the hole, so the grommet can neither be pushed through nor pulled out and nothing is glued or screwed; its first job is protection, since a drilled hole leaves a sharp corner that a flexing cable wears through at exactly that point, and the grommet puts a soft radius between the two and spreads the bend over a few millimetres instead of one line; the groove width is the panel thickness and has to be a close fit, because too narrow and the flanges stand off the panel and the grommet rocks, too wide and there is nothing clamping it and it works out; the bore should grip the cable rather than rattle around it; rubber is used for two properties that pull in opposite directions, since the grommet holds because it is compressed slightly and keeps holding because compressed rubber springs back, which is why the fit is an interference fit; the material matters as much as the size, with EPDM for weather, nitrile for oil and fuel and silicone for heat; and a grommet is not a gland or a clamp, so it seals dust and splash but not pressure, and where a cable is pulled or vibrated something else has to carry that load.

## Project 231: A washer

A zinc plated hex bolt in Blender 4.5 standing upright on a flat steel washer with a split spring washer on the floor beside it: the bolt has a hexagon head and a shank of stacked thread ridges, the flat washer is a plain ring under the head, and the spring washer is a ring with a narrow gap cut through it and one end standing above the other; a washer looks like a part that does nothing but it takes the force under the bolt head and hands it to the material over a wider ring, so the force is unchanged while the pressure falls, which is what stops soft aluminium, plastic or wood being crushed and losing the preload; the bore is clearance, the outside diameter is the load spreading, and the thickness is what stops the washer dishing into a cone under a hard tightened bolt, which is why high-tension joints use hardened washers; the chamfered face goes to the bolt head because the burr on the other side would score the part being clamped; and the spring washer, whose reputation is better than its performance, does not stop bolts coming loose because loosening happens when the joint slips sideways and the washer neither stops the slip nor adds friction to the thread, and because it is a spring it takes some of the bolt stretch so the same torque gives less clamp force; what actually holds is the preload and the friction it creates, with a threadlocker, a nylon insert nut, a distorted thread nut or a pair of wedge-locking washers where vibration is real, while a spring washer is a cheap way to keep some tension in a joint that is settling.

## Project 232: A spacer

A zinc plated steel spacer in Blender 4.5 standing upright on a dark floor beside a shorter brass spacer and a hex bolt lying in front: the steel spacer is a 30 mm tube with a chamfered top and a clean bore, the brass spacer is a wider ring with the same bore, and the bolt lies on its side with its threaded shank towards the camera; a spacer is a piece of tube of a fixed length that the bolt passes through, which makes it a positive stop, because the clamp goes through the spacer instead of squeezing the parts together, so the gap is set by the spacer length and not by how hard somebody turns the bolt; the length is a tolerance rather than a number nobody measures, since every spacer error adds to the error of everything above it in the stack, which is why spacers are machined square and to length instead of cut with a hacksaw; a pile of washers is not a spacer because each brings its own tolerance and they shift under load; the bore is clearance so the spacer carries compression while the bolt carries tension and the two do not fight; and the part is a tube because the bolt has to pass through it and because the middle of a part in compression does less work than the outside, so a tube of the same outside diameter is nearly as stiff as a solid bar and weighs a fraction as much; the ends have to be square to the axis and parallel, because otherwise the load goes through one edge and the bolt is bent sideways on top of its tension, which is one of the quiet ways a bolt breaks; and the material has to take the whole clamp force, so aluminium deforms at the faces in a hard joint and plastic creeps and loses the preload.

## Project 233: A machine key

A brass hub with a 25 mm bore and a keyway notch in the bore, standing on a dark floor beside a 25 mm steel shaft whose own keyway holds a bright steel key standing proud, in Blender 4.5 Cycles; a key is a short steel bar half in a slot in the shaft and half in a slot in the hub, so every newton metre that goes into the shaft leaves through it, and it works in shear across its width, which means the force is the torque divided by the radius, so a small shaft is harder on its key than a large one for the same power; torsion in a shaft is carried near the surface and a keyway cuts a slot out of exactly that surface, so a keyed shaft is weaker than the plain bar it was machined from; the key is made of softer steel and sized to be the first thing to fail, shearing cleanly when the machine jams and saving the gearbox, so a sheared key is a diagnosis rather than a disaster; a key transmits torque only, holding nothing axially, setting no alignment and taking no thrust; and it is a tight fit in the shaft and a sliding fit in the hub, because a key that rattles hammers its slot into a ramp, while a key that touches the roof of the hub slot lifts the hub off its bore; the hub slot is deeper than the key is tall, a key should fill its slot along its length, and where the torque is large two keys are set 180 degrees apart rather than one long key.

## Project 234: A hex nut

A zinc plated M10 hex bolt standing on its head on a dark floor with a plain hex nut threaded halfway up its shank and a brass nut lying in front of it, in Blender 4.5 Cycles, the thread ridges visible above and below the nut; a nut is not just a tapped hole, because the length of thread it engages decides whether the joint fails in the bolt or in the nut; the load is not shared evenly, since the first thread inside the nut takes about a third of the whole load, the second about a quarter, and the rest trails off, which is why a nut cannot be thin and why a half nut used as a jam nut strips first; the rule of thumb is that a nut about as tall as the bolt is thick develops the full strength of the bolt, so a nut is made as short as it can be and still be stronger than the bolt; a nut is matched to its bolt by property class, a class 8 nut with a class 8.8 bolt, and its threads are deliberately a little softer so an overloaded joint strips the cheap replaceable nut rather than the bolt; and the other way a nut fails is by bursting, since the wedge of the thread pushes outward and a nut with too little wall splits down a corner; six sides because of the spanner rather than the nut, since a hexagon offers a new grip every 60 degrees so the spanner needs only 30 degrees of swing, a spanner being marked with the distance across the flats, 17 mm for an M10 nut, while the distance across the corners is about 19.6 mm; both faces are turned with a 30 degree chamfer down to the bore, which removes the sharp edge and acts as a lead-in so the nut starts square and does not cross-thread, and because the chamfer is on both faces a plain nut goes on either way up, unlike a nut with a machined washer face.

## Project 235: A pot magnet

A pot magnet in Blender 4.5 Cycles, a steel cup 32 mm across with a dark nickel plated magnet recessed inside its bore, standing on a dark floor with a bare dark magnet disc on the left and its flat steel keeper plate lying in front; a magnet pull is not a fixed number but a curve that falls off a cliff, since moving a magnet twice as far leaves roughly a quarter of the force, which is why almost every holding magnet is a magnet inside a steel cup that acts as a return path and concentrates the field in the narrow ring between the face and the rim instead of spraying it in every direction; because the useful field only exists in the gap, paint, powder coat, rust or a rough casting all cost distance, so a pot magnet grips bare flat clean steel, a fraction as much on a painted panel, touches a curved tube on a line and does nothing on aluminium, brass, copper or 300 series stainless; a pot magnet resists sliding far better than lifting because sliding has to beat friction as well as the magnet; and a magnet does not have one strength but a strength at a temperature and after whatever it has been through, since standard neodymium has a maximum working temperature around 80 degrees Celsius and above that it loses strength permanently, while the higher grades marked M, H and SH trade strength for 120, 150 or 200 degrees; a hard knock can demagnetize a magnet partly, and the flat steel keeper plate closes the magnetic circuit so the flux runs through steel instead of air and the face cannot chip or collect swarf.

## Project 236: A shaft collar

A steel shaft collar with a dark socket set screw in its top, clamped on a 20 mm steel shaft lying on a dark floor, with a brass collar of the same size in front showing its bore and its own set screw, in Blender 4.5 Cycles; a collar is a ring with a screw and everything about it comes down to how much force it holds along the shaft before it slides, which is friction, so the clamp force multiplied by the friction between bore and shaft; a set screw collar gets its clamp from one screw driven into the shaft, its cup or cone point deforming the shaft and sitting in the dent it makes, which is cheap but leaves a burr that makes the collar hard to remove and stops the next part sliding past, and on a hardened or ground shaft the point skids so the collar slips at a fraction of the load; a clamp collar is split with a screw across the split so the whole ring squeezes down and grips all the way round, holding more and leaving no mark, at the cost of price and of needing a hex key in a tight place; a collar grip is much smaller than the screw torque suggests, so it is a positioner rather than a fastener; what a collar is for is axial position, the cheap answer to a shoulder on a stock shaft, with one on each side of a part the stronger arrangement because the part is trapped rather than pushed; a collar carries thrust where a key carries torque, and a collar set against a bearing inner ring passes that thrust through the balls, which is fine in light duty and wrong in heavy duty; a collar has to be tight before the load arrives, and a collar is not a running face, since nothing lubricates it and it is not hardened for it.

## Project 237: A clevis pin

A clevis fork in Blender 4.5 Cycles, a flat steel bar with a slot cut in its open end and a hole through both ears, with a smooth steel clevis pin standing through it, its round head on top and a hole through the shank above the fork, and a brass split pin lying on the floor in front; a clevis is a fork and a clevis pin is the smooth bar through it, with the fork two ears and the eye of the rod side by side so the joint hinges on the pin; the pin has no thread, no shoulder and no nut, its head stopping it falling through one way and a hole near the other end taking a split pin, because a pin in a clevis is loaded across its axis in shear and shear is the one thing a thread is bad at; the load comes in through the eye and leaves through the two ears, so the pin is cut in two places at once, which is double shear with each plane carrying half the load; a bolt will physically fit a clevis and is the wrong part, since the thread is the smallest section and a row of sharp roots that concentrate stress and wear against the hole, so the joint works at the thread, the hole goes oval and the bolt breaks where it is thinnest; nothing holds the pin in except a split pin through a small hole, bent apart at its legs, carrying no load at all and doing its job by being bent rather than tight; a clevis pin without its split pin walks out a fraction of a millimetre at a time until the joint drops, which is the classic way a linkage comes apart; a split pin straightened and reused is weaker at the bend and breaks at the loop, R-clips and lynch pins do the same job without pliers where a joint comes apart often, and the hole must sit clear of the ear so the pin is long enough that the hole is outside the joint.

## Project 238: A collet

A slotted steel collet in Blender 4.5 Cycles, a tapered sleeve with eight slots cut alternately from each end, standing on a dark floor beside a 12 mm cutter shank and a brass collet nut in front of it; a collet is a sleeve with slots in it and a taper on the outside, and the nut pulls the sleeve into a matching taper so the taper squeezes it inward while the slots let it move; the taper is shallow at about one in ten, which is the point, because pulling the collet 10 mm into its socket closes it by about 1 mm so a modest pull becomes a large squeeze on the tool; the slots run most of the way along the sleeve and alternate from front and back, leaving a ring of solid metal at each end so the collet does not fall apart while every finger between two slots can flex, and because there are eight fingers the grip arrives from all round rather than from three points; a collet is made for one diameter or a very narrow range, so closing a 12 mm collet on an 11.5 mm shank makes the fingers meet at their tips with the middle of the sleeve never touching the tool; and a three-jaw chuck touches at three points whose errors add up to runout of a few hundredths of a millimetre, while a collet closes all round along its fingers so runout drops to a few thousandths and the tool is damped, which is why a thin shank is not deformed or pushed off centre in a collet; too little torque lets the tool spin and score the bore, too much squeezes the collet past its elastic limit, which is what the maker's torque figure is for.

## Project 239: A spring pin

A coiled spring pin and a slotted spring pin in Blender 4.5 Cycles, two steel tubes standing on a dark floor with a solid dowel pin lying in front of them, the coiled pin showing the gap where its strip ends; a spring pin is a tube with a split in it, so squeezing it makes it smaller and letting go springs it back to size, which is why it holds in a plain drilled hole with nothing else to keep it there; the coiled pin is a strip of spring steel wound into a spiral, so its wall is several layers of the same strip with a C-shaped cross section, and pressing it into a hole smaller than itself closes the whole spiral like a watch spring with each turn sliding a little closer to the next, while the slotted pin is a thick-walled tube with one straight slot cut along its length so it closes by bending the wall instead of winding up; both hold by radial preload, pushing outward on the bore all the way round, so unlike a dowel that needs an interference fit and a hole made to tolerance, a spring pin is made to be squeezed and a hole a few hundredths over or under size still gives a firm hold; that preload is what keeps a vibrating joint from walking loose, it survives being driven out and back in, and it does not score the bore the way a taper pin does; and the coiled pin touches the bore along a long arc so every coil shares the load and it can be squeezed much further than a solid tube, while the slotted pin is stiffer with one gap and a thick wall and holds more for the same size but needs a closer hole, and neither is for a joint that comes apart often, which is a clevis pin's job.

## Project 240: A grease nipple

A grease nipple in Blender 4.5 Cycles, one fitting cut in half to show the spring and ball inside it and one whole fitting beside it, both standing on a dark floor; a grease nipple is a one-way door that has to let grease in under pressure and keep it there, and inside it a small steel ball sits on a cone-shaped seat at the bottom of the bore with a light spring holding it there, so grease arriving from the coupler at a few hundred bar pushes the ball off its seat and flows past it down the passage, and when the coupler comes off the spring puts the ball back while the pressure of the grease in the joint pushes it harder into the seat, so the higher the pressure inside the tighter it seals; that is a check valve and it is why a fitting does not weep, the ball being lapped into its seat at the factory so metal meets metal over a line thin enough to hold pressure; the head has a groove turned round it under the dome which the coupler grips with three hardened jaws sealed by a rubber cone, and the dome above the groove is what the jaws slide over on the way in and the reason you wipe it before coupling, because grit on the dome goes straight into the bore; and the fitting is the easy half, since what it screws into is a drilled passage to the bearing, so a passage that is blocked or packed with old hard grease takes pressure at the fitting and gives nothing at the bearing, the grease finding the easiest way out past the seal, which is why a housing has a relief plug so you pump until clean grease appears rather than counting strokes, and why the angle of the fitting is about access and not about grease, the neck being the weakest part of the fitting.

## Project 241: A plain bushing

A flanged bronze bushing with a steel shaft through it in Blender 4.5 Cycles, standing on a dark floor beside a second bushing lying on its side with its bore and flange showing; a plain bushing is a bearing with nothing to roll, just a sleeve of bronze with a hole in it, a shaft running in that hole and a film of oil between the two; everything about it comes from the clearance, the bore being a few hundredths of a millimetre bigger than the shaft so oil sits in the gap, and as the shaft turns it drags oil round and builds pressure on the loaded side so the shaft climbs onto a film and stops touching metal, which is hydrodynamic lubrication and only works if the clearance, the oil thickness and the speed suit each other; a bushing gives silence, a small envelope and tolerance for abuse, shrugging off shock loads, working in dirt better than a ball bearing because there are no rolling elements to crush, and taking misalignment without complaint, but it does not give speed with a thin lubricant or a low starting torque, because at rest there is no film and the shaft sits on metal, which is why the oil hole exists; and in a bearing something has to be willing to lose, so bronze is softer than the steel shaft and takes the wear, embeds grit, holds oil in a sintered body and runs with low friction even when the film fails, while the flange locates the bushing and gives a face for axial thrust, and the one thing that goes wrong in a press fit is the oil hole not lining up with the housing drilling, which leaves a sealed tube that looks right and gets no oil.

## Project 242: A toggle clamp

An over-centre toggle clamp in Blender 4.5 Cycles, a steel base plate with two upright brackets, a dark blued handle with a ball grip, a link bar and a spindle with a pad pressing down on a brass block; a toggle clamp holds by going past a line, with no spring, no latch and no thread doing the holding, because the handle pushes a linkage until two pivots line up and once they are past that line the load itself keeps the clamp shut; the handle swings on a pin in the bracket, a short link hangs off the handle and drives the spindle down, and when the handle comes down the link straightens and pushes the spindle towards the work until the three pivots fall into a straight line at the dead point; push a little further and the joint crosses that line, so any force trying to lift the spindle has to push the joint back through the dead point, and pushing straight through a straight line gives no leverage at all, which is why the clamp stays closed with nothing holding it and why vibration does not open it; that is also why a toggle clamp snaps, the last few degrees of handle travel doing the work, and why the same geometry multiplies force, since a linkage near its dead point has a very high mechanical advantage so a wide arc at the handle becomes a short travel at the spindle with the force multiplied by that ratio, which is how a hand closes a clamp on a few hundred kilos of work; the price is travel, so a toggle clamp is not a vice but a holder for something already in place, which is why every toggle clamp has an adjustable spindle set so the joint reaches its dead point exactly when the pad touches the work, and why a clamp set too tight cannot go over centre so the load goes into the pins, a clamp set too loose goes over centre early and holds nothing, and a clamp that has lost its snap usually has three worn pivot holes rather than a bent handle.

## Project 243: A ball detent

A ball detent in Blender 4.5 Cycles, an exploded view of a plain steel housing block with a 12 mm cross bore and a small vertical hole, a shaft with a circular groove lying in front of it, a loose 5 mm steel ball, a four coil spring and a dark blued hex grub screw; a detent is the opposite of a lock, because it does not stop a part from moving but makes the part tell you when it has moved far enough, so inside the housing a small blind hole crosses the bore and in that hole sit a spring and a ball, the spring pushing the ball into the bore, and the shaft has a shallow circular groove so that when the groove arrives under the ball the ball drops into it and the shaft sits in a place it can feel; push the shaft on and the ball is forced back up the hole against the spring and the shaft carries on, so nothing is locked and the detent sets a threshold and not a limit, set by how deep the groove is and how stiff the spring is; that is why a detent is used where a part has to be positioned but still be movable by hand, and why the click is the point of it; what makes it hold is the angle of the groove, since the spring pushes the ball towards the shaft and the ball sits on two flanks each at an angle to the axis, and a ball on a slope converts a push along the shaft into a lift in the ratio of the tangent of the angle, so the force to cam the shaft past the detent is roughly the spring force times the tangent of the flank angle; a shallow wide groove holds lightly and a narrow or V groove holds hard, a steeper flank giving a firmer position but a harsher click and a shallower one giving way too easily; and two details make it last, the ball must be free to rotate because a ball that cannot turn wears a flat and the detent becomes a notch, which is why detent balls are hardened and the housing is not, and the spring needs a fixed seat, which is what the grub screw provides, so a detent that has gone soft is usually a grub screw that has backed out, a spring that has collapsed, or a groove worn into a rounded lip.

## Project 244: A thread insert

A thread insert in Blender 4.5 Cycles, a grey aluminium plate cut open through the hole with a coiled diamond section wire insert sitting in the thread, and a steel bolt exploded above it; a thread in soft metal is the weakest part of a joint, because aluminium, magnesium and cast iron all strip long before a steel bolt breaks, so a thread insert is a coil of diamond section wire wound into a helix the shape of a thread and hardened; the hole is drilled and tapped with a special oversize tap, the coil is screwed in with a tool that grips its top turn, the coil outer diamond edge seats in the thread cut in the soft metal and the inner face of the same wire becomes the thread the bolt runs on, hard stainless instead of soft aluminium; two things make it stay put, since the coil is wound slightly larger than the hole so it presses outwards on the tapped thread all along and friction alone stops it turning, and because the wire is a spring that pressure is still there after the bolt has been tightened and loosened a hundred times; and the reason it holds better than the thread it replaces is that it spreads the load over every turn, since a bolt pushes on the coil inner face and the coil passes that push outwards on all eight turns, while a plain thread in aluminium rarely engages more than two or three turns before the first yields and the next takes double and goes too, which is how a thread strips, turn by turn from the top; fitting one is a sequence with no shortcuts, drill to the insert maker's size, tap with the insert tap, screw the coil in until it sits half a turn below the surface, then break off the small tang at the bottom so the bolt has a clear passage, and the failures are as specific as the steps, an oversize hole lets the whole insert pull out, one set too deep leaves a gap the bolt bottoms in, and one that comes out on the end of the bolt was never locked.

## Project 245: A splined shaft coupling

A splined shaft coupling in Blender 4.5 Cycles, a steel shaft with six straight splines on the left and a hub cut open on the right so its internal splines show, the two parts exploded apart on the same axis; a key puts one piece of steel in one slot and lets it carry the whole torque, while a spline does the same job with teeth all the way round, so the shaft has six straight ribs milled along it and the hub has six matching slots inside its bore, and when the hub slides on every rib sits in a slot; torque goes from the shaft into six teeth at once instead of one key, so the same shaft diameter carries far more load, and because the teeth are spread evenly the hub centres itself on the shaft; the teeth are straight and parallel to the axis, which is the point of a spline rather than a gear, since the hub can slide along the shaft while it is turning, which is how a power take-off shaft works and how the sliding gear in a motorcycle gearbox moves between ratios while the engine is driving it; and the fit is what the joint feels like, since the slot in the hub is cut a little wider than the rib on the shaft and that gap is backlash, so a close fit is quiet and accurate while a loose fit lets the hub rock under a reversing load; the ends of the splines are chamfered so the hub can be pushed on at a slight angle and find its way into the slots, and where a spline fails is at the tooth flanks, a loose joint hammering them into a step and a tight dry joint fretting until the metal welds and tears, which is why splined shafts are usually greased and often hardened and why a worn spline is diagnosed by rocking the hub.

## Project 246: A universal joint

A universal joint in Blender 4.5 Cycles, two steel yokes on shafts bent 25 degrees apart with a dark steel cross lifted above them, four bright bearing caps on the cross trunnions, and the eyes in both forks open and empty; a universal joint is two hinges bolted together at right angles, since each yoke carries a fork, each fork holds a pair of trunnions, and the two pairs meet in the middle of a cross, so turning one shaft pivots the first pair in its fork and the cross carries the motion round a quarter turn to the second pair; because the second hinge can stand at any angle to the first, the joint keeps driving while the shafts are bent, which is why it sits at the end of a propshaft, at the bottom of a steering column and on a socket extension; each trunnion runs in a cup of needle rollers pressed into the eye, the needles letting the joint turn at shaft speed under load where a plain bush would wear oval, and the cross is drilled so grease reaches all four cups; the joint does not pass rotation through evenly, because a single joint makes the output run about ten percent fast and ten percent slow twice per revolution at 25 degrees, and the fix is a second joint with the yokes lined up so the two unevennesses cancel, which is why a propshaft has a joint at each end, why the yokes are marked, and why both joints are set to the same angle.

## Project 247: A single-plate clutch

A single-plate clutch in Blender 4.5 Cycles, its five parts spread apart along one axis: a grey flywheel, a friction disc with a splined hub and a facing on each side, a dark steel pressure plate with three drive lugs on its rim, a conical diaphragm spring ring, and a short gearbox input shaft; a clutch is three flat parts held together by a spring, with the flywheel bolted to the engine, the disc splined to the gearbox input shaft and the pressure plate driven by lugs so it turns with the flywheel while sliding to clamp and release, so the engine torque crosses into the disc through plain friction on two faces and down the splines into the gearbox, and the clamp is friction coefficient times clamping force times mean radius times two faces; the spring is one dished steel ring slotted into fingers, its outer edge on the pressure plate and its middle on a pivot in the cover, so the release bearing pushes the fingers and the ring rocks over its pivot to let go, which replaces six to nine coil springs and their levers with a single pressing and holds a nearly constant clamp as the facing wears.

## Project 248: A taper pin

A taper pin in Blender 4.5 Cycles, a bright steel hub 52 mm across and 34 mm long on a 24 mm shaft, an 8 mm tapered hole cut down through the hub and shaft at 1 in 48, and a blued taper pin of the same taper floating above the hole; a taper pin is driven into a reamed hole cut with the same taper, so it fills the hole exactly with no clearance and wedges itself in by friction with no nut or circlip, which is why the hole is reamed rather than drilled and reamed in place with the hub already on the shaft; driving the pin in tightens it, since ten millimetres of travel grows the diameter by about 0.2 mm, and it comes out again driven from the small end; all the torque crosses through the pin as a shear load at two planes either side of the shaft, about 4.2 kN per plane for 100 newton metres on a 24 mm shaft, so a single pin carries roughly 250 newton metres before it shears, which is why taper pins locate handwheels and light couplings rather than drive shafts.

## Project 249: A banjo bolt joint

A banjo bolt joint in Blender 4.5 Cycles, exploded from the bottom up: a dark cast port boss, a copper washer, a steel eye 25 mm outside and 11 mm thick with a tube stub off its side, a second copper washer, and a bright bolt with a hex head and a 3.2 mm cross hole drilled through its shank; a banjo joins a pipe to a port the pipe cannot screw straight into, with the bolt clamping the eye between the head and the port face so the eye can be turned to any angle before the bolt is tightened, and the fluid passes from the pipe round the eye, through the cross hole and down the bolt into the port; nothing seals on the thread, because the seal is made on the two flat faces of the eye by two copper washers, and copper is used because a fresh annealed washer flows at the high spots and fills the scratches underneath, while a washer that has been crushed and heat-cycled hardens, sits on its high spots and weeps, which is why they are replaced whenever the joint is opened.

## Project 250: A thrust needle bearing

A thrust needle bearing in Blender 4.5 Cycles: a bright hardened washer, a brass cage holding a ring of short steel needles, a second hardened washer, all on a steel shaft and lifted apart so the needles show; a thrust bearing carries load along the shaft rather than across it, because instead of balls in grooves it is two flat hardened washers with a ring of rolling elements between them, one on the turning part and one on the fixed part, and the washers are separate races ground flat and hardened to about 60 HRC so the needles do not brinell them; it takes no radial load, so the washers must stay flat and parallel or the whole load lands on one edge; the cage spaces the needles and holds each one square to the rolling direction, since a free needle skews and slides instead of rolling, and short needles are used because a long roller skews and loads unevenly, which is why fourteen short needles carry more than four long ones in the same space, at the cost of a speed limit well below a ball bearing's.

## Project 251: A rotary shaft lip seal

A rotary shaft lip seal in Blender 4.5 Cycles: a steel shaft through a dark housing, a black rubber seal pressed into the bore with its lip on the shaft, a bright garter spring behind the lip and a steel case at the outside, cut open through the axis so the section shows; the lip is moulded smaller than the shaft so it is stretched over it and presses on a contact band a fraction of a millimetre wide, and its edge is angled so pressure from the oil side pushes on the back of the lip and presses it harder onto the shaft, which is why the same shape holds a splash and a hydraulic pump; the garter spring keeps a steady load on the lip because rubber takes a compression set and a plain rubber lip pressed on a shaft for a year stops pushing back and weeps, while the steel spring does not; the dust lip on the air side runs dry and keeps grit off the sealing lip, since a seal fails far more often from dirt under the edge than from pressure, and the lip faces the fluid with the spring on the fluid side, so a seal pressed in the wrong way round holds for a while and then leaks.

## Project 252: Belleville disc springs

A stack of Belleville disc springs in Blender 4.5 Cycles: five hardened steel conical washers on a bright guide rod with a nut on top, three nested the same way up and two opposed, standing on a dark floor; a disc spring is a cone that carries load by flattening, and it holds far more force for its size than a coil spring because the load runs in compression straight through the material from the inner edge to the outer edge instead of twisting a long wire, so a stack the size of a coin can hold a tonne; what it gives up is travel, since a disc flattens only by its own cone height, which is why it is used where a large force is needed over a short movement, and a cone taller than about 1.4 times the thickness makes the force peak and fall so the disc snaps through to its inverted shape; stacking changes the rate in one of two ways, because nested the same way up the discs act in parallel and give as much force as the number of discs at the travel of one, while flipped alternately they act in series and give as much travel as the number of discs at the load of one, which is how a spring is tuned without a new part and why assembly direction matters, since a stack put together in the wrong order still fits and still tightens and then holds a fraction of the load it was designed for.

## Project 253: Floating disc brake caliper

A floating disc brake caliper in Blender 4.5 Cycles straddling the rim of a steel brake disc: a C-shaped cast body whose mouth wraps the disc edge with a friction pad on either side, and the section face of the body cut open in mid grey; a brake pedal is a lever of about four to one, and the hydraulics multiply again because pressure is force divided by area, so a small master cylinder bore builds a pressure that the much larger caliper piston turns back into a short hard push, with the ratio of the two areas setting the clamp force and the same ratio trading travel for force; the caliper floats on two guide pins, so the piston pushes the inboard pad while the same pressure on the closed end of the body pushes the body the other way and its fingers pull the outboard pad in, which is why one piston clamps both pads and why a seized guide pin quietly costs half the braking force.

## Project 254: A worm gear

A worm drive in Blender 4.5 Cycles: a bright steel worm shaft with a single helical thread lying across the bottom, meshing with a 30-tooth wheel that stands above it, its rim brighter than its grey face and a blued collar on the right end of the worm shaft; a worm is a screw meshing with a gear on a crossed axis, so one turn of the screw feeds the wheel one tooth and thirty teeth give thirty to one in a single stage, with the ratio set by the number of teeth divided by the number of starts; the teeth slide instead of rolling, which makes the pair quiet and strong and costs efficiency, and a thread whose lead angle is shallower than the friction angle locks, so the load holds itself and the drive needs no brake.

## Project 255: A cam and roller follower

A cam and roller follower in Blender 4.5 Cycles: a bright cam plate with a base circle and a raised nose standing on a dark base plate, the follower's roller resting on the lobe, its stem rising through a guide collar under a bracket plate, and a coil spring above; the plate turns at a steady speed and the follower rises, dwells and falls because that pattern is cut into the outline, with the base circle setting the lowest point, the nose the highest, the difference the lift and the angle at full lift the dwell; a roller rolls rather than slides so it wears less than a flat face, and a cam can only push, so a spring keeps the follower on the profile during the fall, which is why a weak spring or too much speed lets the roller leave the cam and land with a blow.

## Project 256: A Geneva mechanism

A Geneva mechanism in Blender 4.5 Cycles: a bright driver disc with a crank arm and a steel pin carrying a four slot star wheel round one quarter at a time, with a blued hub at its centre and a dark base plate below.

- Lesson 521: One Turn, Four Pauses: https://openlearn-eg26.github.io/blender/lessons/geneva-index.html
- Lesson 522: The Arc That Locks: https://openlearn-eg26.github.io/blender/lessons/geneva-lock.html

## Project 257: A cycloidal drive

A cycloidal speed reducer in Blender 4.5 Cycles: a bright disc with eleven shallow lobes running inside a ring of twelve steel pins, its profile cut by the pins themselves, and an output pin sitting off centre in an oversize hole so the disc can orbit while the carrier turns.

- Lesson 523: Eleven Lobes, Twelve Pins: https://openlearn-eg26.github.io/blender/lessons/cycloid-disc.html
- Lesson 524: One Turn in Eleven: https://openlearn-eg26.github.io/blender/lessons/cycloid-output.html

## Project 258: An Oldham coupling

An Oldham coupling in Blender 4.5 Cycles: two steel hubs, each carrying one slot or tongue, and a bright disc between them with a tongue on one face and a slot on the other at right angles, so two parallel shafts a few millimetres out of line drive each other at exactly 1:1 while the disc slides in both directions at once.

- Lesson 525: The Disc That Slides Twice: https://openlearn-eg26.github.io/blender/lessons/oldham-disc.html
- Lesson 526: Twelve Millimetres, Two Slides: https://openlearn-eg26.github.io/blender/lessons/oldham-offset.html

## Project 259: A dog clutch

A dog clutch in Blender 4.5 Cycles: two steel hubs with four square jaws each, meshed by dropping one set into the gaps of the other, so the shafts are locked positively with no friction facing and no slip, at the cost of four degrees of lash and a window of a few milliseconds in which the jaws can be shifted together.

- Lesson 527: Four Jaws, No Slip: https://openlearn-eg26.github.io/blender/lessons/dog-jaws.html
- Lesson 528: Caught Mid Shift: https://openlearn-eg26.github.io/blender/lessons/dog-shift.html

## Project 260: A Hooke's joint

A Hooke's joint in Blender 4.5 Cycles: two steel yokes on shafts set thirty degrees apart, each gripping one pair of trunnions on a brass cross, so the driven shaft follows the driver through any angle, at the price of a driven shaft that speeds up and slows twice per revolution.

- Lesson 529: The Cross: https://openlearn-eg26.github.io/blender/lessons/hooke-cross.html
- Lesson 530: Ninety Degrees Out: https://openlearn-eg26.github.io/blender/lessons/hooke-phase.html

## Project 261: A planetary gear set

A planetary gear set in Blender 4.5 Cycles: a twelve tooth sun, three twelve tooth planets and a thirty six tooth ring with its teeth cut inside, all held by a brass carrier, so that holding any one member gives a fixed ratio and holding the ring gives four turns of the sun to one of the carrier.

- Lesson 531: The Carrier: https://openlearn-eg26.github.io/blender/lessons/planet-carrier.html
- Lesson 532: Teeth That Add Up: https://openlearn-eg26.github.io/blender/lessons/planet-teeth.html

## Project 262: An overrunning clutch

An overrunning clutch in Blender 4.5 Cycles: a dark inner race inside a steel outer race with eight brass sprags lying across the gap, tilted a few degrees off the radius so that turning one way jams them and locks the two races together, while turning the other way lets them fall back and the clutch free runs.

- Lesson 533: The Wedge: https://openlearn-eg26.github.io/blender/lessons/sprag-wedge.html
- Lesson 534: The Angle That Grips: https://openlearn-eg26.github.io/blender/lessons/sprag-angle.html

## Project 263: A flyball governor

A flyball governor in Blender 4.5 Cycles: a steel spindle with a pivoted head, two 120 mm arms reaching out to brass balls, and two matching links running back to a sliding sleeve, so that the speed of the shaft becomes a position the engine can act on.

- Lesson 535: Arms and Balls: https://openlearn-eg26.github.io/blender/lessons/governor-arms.html
- Lesson 536: The Speed That Sets the Height: https://openlearn-eg26.github.io/blender/lessons/governor-lift.html

Note: shipped in one commit 4dc007204f96 with nine files (two lessons, the previous lesson's next link, four images, index, sitemap). 661 lesson pages, 263 projects, 670 sitemap locs. Figure for 534 was re-rendered twice the same day at main's order: first as a true section (f85be36), then shaded and relabelled (4602645, 87ab923).

### Ship check (mechanical, added 18 Dec after project 263)

Uploads must go to directory-scoped pages: lessons from /upload/main/lessons, images from /upload/main/img, root files (index.html, sitemap.xml) from /upload/main. Never the root page for anything else. Then, before the ship is called done, run the path assertion against the commit itself:

  tools web_fetch --url "https://api.github.com/repos/openlearn-eg26/blender/commits/<sha>" --json | jq -r '.[0].text' > /tmp/c_<sha>.json
  tools workspace put --path /tmp/c_<sha>.json
  python3 /tmp/pathcheck.py <clean-tree> /tmp/c_<sha>.json

It fails when a file the tree holds under lessons/ or img/ was committed at the repository root, which is exactly how 263 shipped a correct-looking commit that 404'd. A blob sha match proves content, not location. Project 263 history: 4dc007204f96 (nine files, seven at the wrong paths, 7 failures from the checker), 27bf2e4bffdb and 06384567a039 (correct paths, 0 failures), then seven single-file deletes of the strays, HEAD bf62023c093f.

## Project 264: An axial piston pump

An axial piston pump in Blender 4.5 Cycles: a dark barrel on a shaft with five pistons standing out of its face, all running against one brass plate tilted fifteen degrees to the shaft, so that a turn of the shaft becomes a 24 mm stroke in every piston and 24 cc of oil per revolution.

- Lesson 537: Five Pistons on a Tilted Plate: https://openlearn-eg26.github.io/blender/lessons/swashplate.html
- Lesson 538: The Tilt Sets the Stroke: https://openlearn-eg26.github.io/blender/lessons/swash-stroke.html

Shipped in three commits with the directory-scoped upload pages: 17f0e7d5f38a (lessons), a5f7245fd43d (images), f80807b14381 (index and sitemap), HEAD f80807b14381. All nine blob shas matched git hash-object and the path assertion reported 0 failures before the ship was called done. Counts: 663 lesson pages, 264 projects, 672 sitemap locs. Geometry: bolt circle 45 mm, plate 15 degrees, bore 16 mm (201 mm2), stroke 24.1 mm, displacement 24.2 cc per turn, 36 litres a minute at 1,500 rpm.

## Project 265: A four-bar linkage

A four-bar linkage in Blender 4.5 Cycles: a 30 mm crank turning on a brass hub, a 90 mm brass coupler, a 70 mm rocker between two fixed pins 100 mm apart, and the closed curve a point 42 mm off the coupler draws in one turn, traced in white on the base plate.

- Lesson 539: Four Links, One Loop: https://openlearn-eg26.github.io/blender/lessons/fourbar-links.html
- Lesson 540: The Curve the Coupler Draws: https://openlearn-eg26.github.io/blender/lessons/fourbar-coupler.html

Three commits, directory-scoped upload pages: e56cfee0284a (lessons), 7e0330d17ba9 (images), dd5840a4d2b4 (index and sitemap), HEAD dd5840a4d2b4. All nine blob shas matched git hash-object and the path assertion reported 0 failures. Counts: 665 lesson pages, 265 projects, 674 sitemap locs. Geometry: Grashof 30+100 = 130 <= 90+70 = 160, crank-rocker; rocker swing 51.8 deg; coupler point at half the coupler, 42 mm off it; curve 64 x 42 mm.

## Project 266: An Archimedes screw

An Archimedes screw in Blender 4.5 Cycles: a four turn brass helical flight, 90 mm across at 60 mm pitch, on a 24 mm steel shaft inside an open dark trough with a bearing plate at each end, so that one turn of the shaft carries every pocket of water one pitch up the incline.

- Lesson 541: The Plane Wrapped Round a Shaft: https://openlearn-eg26.github.io/blender/lessons/screw-flight.html
- Lesson 542: Pitch, Fill and Speed: https://openlearn-eg26.github.io/blender/lessons/screw-flow.html

Three commits, directory-scoped upload pages: 89a78bd97764 (lessons), 2403517aba8b (images), 5098bbd9f4f7 (index and sitemap), HEAD 5098bbd9f4f7. All nine blob shas matched git hash-object; path check 0 failures. Counts: 667 lesson pages, 266 projects, 676 sitemap locs. Numbers: annulus 5,909 mm2, one turn encloses 355 mL, about 106 mL per turn at a third fill, 6.4 L/min at 60 rpm. Topic check: rack and pinion was rejected because drill-press-quill already covers pinion-rack-quill and gear-module covers pitch and backlash; archimedes, screw conveyor and pelton had zero hits.

Correction: the first full render of the flight came out with a sunburst of specular streaks across every turn, which was flat shading on 36-segment quads under a metallic material, not a modelling fault. Raising the helix to 110 segments per turn and shading the flight smooth fixed it; the geometry itself never changed.

## Project 267: A leaf spring

A five leaf semi-elliptic leaf spring in Blender 4.5 Cycles: graduated steel leaves from 1,200 mm down to 480 mm, 60 mm wide and 8 mm thick, clamped at the centre above an axle with two collars, built with 120 mm of camber and marked in the render with a dimension line reading camber 120 mm.

- Lesson 543: Five Leaves, One Spring: https://openlearn-eg26.github.io/blender/lessons/leaf-spring-stack.html
- Lesson 544: Camber, Rate and the Load It Carries: https://openlearn-eg26.github.io/blender/lessons/leaf-spring-camber.html

Three commits, directory-scoped upload pages: 30f5310eaea5 (lessons), 9621fd975b7a (images), ac2d2ee364c1 (index and sitemap), HEAD ac2d2ee364c1. All nine blob shas matched git hash-object; path check 0 failures. Counts: 669 lesson pages, 267 projects, 678 sitemap locs. Numbers: arc radius 1.50 m for 120 mm camber over a 1.2 m span, rate 12.2 N/mm, 1,200 N gives 98 mm of deflection. Topic check: scissor, toggle clamp, over-centre, torsion bar, sprocket and turnbuckle all had partial coverage; leaf spring, damper, dashpot, gas strut, ball screw, cable carrier and iris were zero.

Correction: the first framing was wrong twice, once with the whole 1.2 m span cropped and once with a close view aimed off the stack, and the spring eyes were separate tori that read as floating rings, so they were removed. The camber annotation was moved to the full view, where it measures the height between the middle and the end level in open air instead of sitting behind a leaf.

Correction after main's review (18 Dec 12:00): the camber figure had no chord, so 120 mm measured from nothing. Added a dashed chord line between the two leaf ends, moved the dimension to run from that chord up to the crown of the main leaf, and lifted the lighting (key 165 W, fill 105 W, rim 120 W, exposure -2.6) because the first pass read as flat grey plates. Two follow-up commits: 5bc72df662cc (lesson 543 alt text and figure) and c1318984bc7d (img/l751-leaf-spring.jpg and its card), HEAD c1318984bc7d, blob shas 8d031b63ecdd / 250f876fcccc / 39b6acd4e167 all matched and path check reported 0 failures.

## Project 268: A capstan winch

A capstan winch in Blender 4.5 Cycles: a 150 mm dark drum carrying three turns of 14 mm pale rope between two painted flanges on a base plate, with a lever arm and knob on the shaft above and the rope running off to the load, so that friction over the wrap turns a 200 N pull into 57 kN of holding force.

- Lesson 545: Three Turns Hold a Ship: https://openlearn-eg26.github.io/blender/lessons/capstan-drum.html
- Lesson 546: Why the Rope Creeps and the Drum Tapers: https://openlearn-eg26.github.io/blender/lessons/capstan-creep.html

Three commits, directory-scoped upload pages: a82b6968c0ca (lessons), b191b7dfbd91 (images), 63da2e9cf11a (index and sitemap), HEAD 63da2e9cf11a. All nine blob shas matched git hash-object; path check 0 failures. Counts: 671 lesson pages, 268 projects, 680 sitemap locs. Numbers: 18.85 rad of wrap, mu 0.30, ratio 286:1, 200 N holding 57 kN; wet rope at mu 0.20 drops the same wrap to 43:1. Topic check: ratchet, pawl, detent, worm and sprag all had coverage; capstan, escapement, centrifugal clutch, timing belt, v-belt, pulley block, ball screw, gas strut, dashpot and iris were zero.

Note for later runs: the workspace sandbox restarted mid-run and /tmp/mkchunks.py was gone, so the chunker was rewritten from its contract (base64 parts per file in window.__p, one _fin.js that rebuilds File objects from atob into Uint8Array, sets input.files through a DataTransfer and fires change). The upload worked first time with it; keep a copy in /downloads/blendsite/ so a restart cannot cost another ship.

## Project 269: An anchor escapement

An anchor escapement in Blender 4.5 Cycles: a 30 tooth brass escape wheel of 90 mm with five spokes and a steel anchor above it whose two arms end in dark pallet stones that straddle the rim, so the wheel advances exactly one tooth per swing of the pendulum.

- Lesson 547: A Wheel That Ticks: https://openlearn-eg26.github.io/blender/lessons/escapement-wheel.html
- Lesson 548: Thirty Teeth and a Second: https://openlearn-eg26.github.io/blender/lessons/escapement-teeth.html

Three commits, directory-scoped upload pages: e00d33f58197 (lessons), d4c57ea4f13e (images), 0e4f96bd96b0 (index and sitemap), HEAD 0e4f96bd96b0. All nine blob shas matched git hash-object; path check 0 failures. Counts: 673 lesson pages, 269 projects, 682 sitemap locs. Numbers: 30 teeth, one tooth per beat, 60 beats a minute on a 994 mm seconds pendulum, wheel turning once per 30 s, 9.4 mm tooth pitch on a 90 mm wheel. Topic check: pendulum, pallet and verge each had 1-2 incidental hits and clock 12, but escapement, escape wheel and balance wheel were zero, and no lesson covers a locking escapement.

Render notes for later: the first pass put a back plate and a centre post behind the wheel, which read as an abstract sculpture, and the second put the post through the wheel centre. The version that shipped drops the plate, moves the frame to two thin side posts, and builds the anchor as two cylinders from the arbor to dark pallet stones. The pendulum rod is modelled but does not read in either figure, so both lessons describe it in prose and the figures stay on the escapement itself.

## Project 270: A cable carrier

A cable carrier, or energy chain, in Blender 4.5 Cycles: 62 black links of 14 mm pitch laid along a loop that runs straight, curls through a 60 mm bend and runs back on itself, carrying a 9 mm cable and a smaller one inside, with a bracket at each end.

- Lesson 549: A Chain That Only Bends One Way: https://openlearn-eg26.github.io/blender/lessons/energy-chain-loop.html
- Lesson 550: Why the Bend Radius Matters: https://openlearn-eg26.github.io/blender/lessons/energy-chain-bend.html

Three commits, directory-scoped upload pages: 9b2e085bdbe8 (lessons), 6d54fe3cb991 (images), 03ce04e5cc2a (index and sitemap), HEAD 03ce04e5cc2a. All nine blob shas matched git hash-object; path check 0 failures. Counts: 675 lesson pages, 270 projects, 684 sitemap locs. Numbers: 14 mm pitch, 62 links, 40 mm chain width, 60 mm bend radius, 9 mm cable, 600 mm travel, flex life scaling about R^5.

Topic check: cable carrier, drag chain, energy chain and cable track were all zero on the site; bend radius had two incidental hits (sheet metal) and chain sixteen generic ones. No lesson covered a cable carrier.

Builder note for later: mkb270.py was copied from mkb269.py and its prev-page patch still pointed at capstan-creep.html, so the builder asserted out after writing the lesson pages, index and sitemap but before adding the next link to escapement-teeth.html. The link was patched directly into that page instead of re-running the builder, which would have added the index card twice. Check the pp line when cloning a builder.

Render notes: first pass framed the loop well but the close shot was too tight and the bend-radius label sat outside the frame; the label was moved to z 0.118 and reads clearly over the links.

Fix pass on 270 (main, 18 Dec 14:52): the close figure's label floated with nothing measuring it and the links rendered light grey while the prose said black. One commit a2663277190c changed only the four images: a radius leader from a marked bend centre out to the inner face of the links with the label on it, and the link material dropped to near-black at exposure -2.9, which reads dark against the light floor. Blob shas cefd3213315f, d52319a86c94, 73344e993337, efd80d5273de all match local git hash-object; Pages build for a2663277190c succeeded. Lesson text and alt unchanged, so no page needed a new blob.

Project 271 (18 Dec 2026): A rack and pinion. Lessons 551 "Rotation Into a Straight Line" (rack-pinion-travel.html) and 552 "Straight Flanks and Backlash" (rack-pinion-backlash.html). Model: bar 300 mm x 30 mm x 10 mm, 23 teeth of module 4 mm cut by boolean difference from the solid bar (gap cutters 4 mm deep, 6.28 mm wide), pitch 12.57 mm; pinion 18 teeth module 4 mm, pitch radius 36 mm, pitch diameter 72 mm, centre z 51 mm with its pitch circle tangent to the rack pitch line at z 15 mm and a tooth phased into a gap; 226 mm of rack travel per pinion turn (pi x 72, and 18 x 12.57). Close figure is rack-only with the pitch line drawn at the tooth roots, a 12.57 mm pitch bracket on the same root face, and a leader from the "straight flank" label to one flank.

Defects found and fixed in the model before publishing: the tooth-gap cutters were placed on top of the bar, so the cuts were 0.3 mm deep and the rack read as fins in a slotted bar; cutters moved to cut 4 mm down into the solid bar. The pinion then floated and its teeth crossed rack flanks; the rack tooth phase was shifted so a gap sits at x = 0 and the pinion tooth pointing straight down lands in it. The brass hub was moved back along its axis (y +28 mm) so it stops occluding the contact.

Commits: 1337cb464564 (lessons, wrong paths), b08bbbcb6b5f (lessons correct), b47fe6768271 (images, wrong paths), d9fa74c5ea70 (images correct), c13bdc3ce50a (index card, counters 677/271, ItemList to 271, sitemap to 686 locs), then seven delete commits 3eaa672, 136d583, d53058d, 45c9c9c, 0f02d65, 75a470c, 1c1eb71 (HEAD) removing the doubled lessons/lessons/ and img/img/ copies.

Upload lesson learned: mkchunks.py must be run from inside the target directory with bare file names. Passing names that already carry the directory prefix ("lessons/x.html") while uploading from the /upload/main/lessons page makes GitHub store them at lessons/lessons/x.html. GitHub's file delete flow needs the "More file actions" menu, then "Delete file", then the "Commit changes..." button, then the confirm button inside the commit modal - the top-right button only opens that modal, so the confirm click must target the last "Commit changes" button in the tree.

Blob shas (local git hash-object, all matching the API): lessons dfd0c3726218 / cfb060d5eac5 / 3501dc0b2097, images ce5649639e8e / 650de4c04745 / d7143757afe5 / 1a6e90e1077d, index 24a2a77eb43d, sitemap 20eef4501591. Live: both lesson pages 200 with "Project 271, lesson 1/2", index shows 677 lesson pages / 271 projects, sitemap 686 locs.

Close-figure legibility fix (main, 18 Dec 16:22): the white annotation labels on the close rack frame nearly vanished at card size, and "pitch 12.57 mm" sat on top of a tooth. Labels switched to a dark ink material (0.02 grey, roughness 0.55) so they read dark on the light rack; the pitch bracket ticks were lengthened to z 22.5 mm so its label clears the tooth tops; "pitch line" moved left of the bracket with its own short leader down to the pitch line. Only img/l760-rack-pinion-mesh.jpg and its card were re-uploaded (commit ebf522f68c08, blob shas a7c481969796 and ad00ee73e204 matching local git hash-object); lesson text and alt text unchanged.

Project 272 (18 Dec 2026): A Scotch yoke. Lessons 553 "A Slot That Turns a Circle Into a Sine" (scotch-yoke-motion.html) and 554 "Why the Yoke Needs a Guide" (scotch-yoke-guide.html). Model: base plate 260 mm x 160 mm x 12 mm, two guide rails 240 mm long with their tops at z 22 mm and inner faces 32 mm apart (y +/-16 mm), yoke block 100 mm x 20 mm x 90 mm with a 60 mm wide x 70 mm tall window cut by boolean from the solid block (window centre z 57 mm), crank disc radius 40 mm on the input shaft at y +78 mm, brass crank pin radius 6 mm at crank radius 24 mm so the stroke is 48 mm (twice the crank radius). Full figure looks along the rails so the pin sits in the window at the pitch line; close figure is the yoke in its guide with the stroke bracket on the base plate and a leader to the crank pin. Text numbers: 24 mm crank radius, 48 mm stroke, 60 x 70 mm window, 6 mm pin, 60 rpm gives 151 mm/s and 0.95 m/s^2 peak, 200 N at the pin gives an 11 N m tipping couple and about 350 N on each rail.

Commit: 5fe7cc908220 (all nine files in one directory-root upload: three lessons, four images, index, sitemap). Note: the commit summary box rejected the fill and the commit landed with GitHub's default message "Add files via upload"; file contents and paths verified, message only.

Blob shas (local git hash-object, all matching the API): lessons 8222472606c1 / 08599a9db52d / e8556f9e0152, images c240e397a2ce / 4457579df2ec / 6b4227fdc4e5 / 88e6b817fd76, index e2c06bdb69f1, sitemap 2fc4a7bda316. Live: both lesson pages 200 with "Project 272, lesson 1/2", index shows 679 lesson pages / 272 projects, sitemap 688 locs.

Label style fix (main, 18 Dec 17:03): the 272 close figure repeated the 271 label fault - light grey text at a size that vanished on the card, "crank pin" against the top edge and the stroke bracket cut off by the bottom edge. Cause fixed rather than the image: a shared module /downloads/blendsite/labels.py now owns the style for every figure. It makes the ink material unlit (black base colour with a 0.02 emission, so a close key light cannot blow a label out to white), sets the text size from the camera so glyphs land at TARGET_PX in the render (about 20 px at 700 wide, 16 px at 560), and pushes every label and both ends of every leader inside a 16 px margin using world_to_camera_view. One trap worth remembering: the clamp needs bpy.context.view_layer.update() after the camera is placed, or the camera matrix is still stale and the clamp throws the geometry toward the lens. The 272 close figure was re-rendered through the module with a wider lens (46 mm) so the whole yoke and the plate fit, the stroke bracket moved below the pin with extension lines up to the pin's height, and both labels placed on light faces. Commit 409ad427abe8 re-uploaded img/l762-scotch-yoke-guide.jpg and its card alone (blob shas 60d45c485772 and 62babfda0abb matching local git hash-object); lesson text and alt text unchanged.

Upload lesson learned (second): the GitHub upload page's commit summary is a textbox; fill it with cloud_browser form-input --value, not --text (there is no --text flag, and the click still commits, which is how the 272 content commit landed as "Add files via upload").
