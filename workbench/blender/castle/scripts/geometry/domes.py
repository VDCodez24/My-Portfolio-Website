import math
import bpy
import bmesh
from core.collections import link_to_collection
from geometry.mesh_utils import add_cylinder


def _build_parametric_dome_shell(name: str, radius: float, rise: float, exponent: float, z_base: float, cx: float, cy: float, segments: int, rings: int, mat, collection, parent):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()

    ring_verts = []
    for r_idx in range(rings):
        t = r_idx / (rings - 1)
        theta = t * (math.pi * 0.485)
        r = radius * (math.cos(theta) ** exponent)
        z = z_base + rise * math.sin(theta)
        row = []
        for s_idx in range(segments):
            phi = (2.0 * math.pi * s_idx) / segments
            row.append(bm.verts.new((cx + r * math.cos(phi), cy + r * math.sin(phi), z)))
        ring_verts.append(row)

    crown_vert = bm.verts.new((cx, cy, z_base + rise))
    for r_idx in range(rings - 1):
        r0 = ring_verts[r_idx]
        r1 = ring_verts[r_idx + 1]
        for s_idx in range(segments):
            s_next = (s_idx + 1) % segments
            bm.faces.new([r0[s_idx], r0[s_next], r1[s_next], r1[s_idx]])

    top_row = ring_verts[-1]
    for s_idx in range(segments):
        s_next = (s_idx + 1) % segments
        bm.faces.new([top_row[s_idx], top_row[s_next], crown_vert])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    for p in obj.data.polygons:
        p.use_smooth = True
    obj.data.materials.append(mat)
    return link_to_collection(obj, collection, parent)


def _build_dome_ribs(name_prefix: str, radius: float, rise: float, exponent: float, z_base: float, cx: float, cy: float, rib_count: int, rib_width: float, mat, collection, parent):
    """Build raised 3D meridional ribs following the exact parametric dome curve."""
    mesh = bpy.data.meshes.new(f"{name_prefix}_Ribs")
    bm = bmesh.new()
    steps = 14
    hw = rib_width * 0.5
    ht = rib_width * 0.65

    for k in range(rib_count):
        phi = (2.0 * math.pi * k) / rib_count
        nx, ny = math.cos(phi), math.sin(phi)
        tx, ty = -ny, nx  # tangent

        prof_rings = []
        for i in range(steps + 1):
            theta = (i / steps) * (math.pi * 0.47)
            r = radius * (math.cos(theta) ** exponent) + ht * 0.35
            z = z_base + rise * math.sin(theta) + ht * 0.25
            px = cx + r * nx
            py = cy + r * ny

            v0 = bm.verts.new((px - tx * hw, py - ty * hw, z - ht * 0.3))
            v1 = bm.verts.new((px + tx * hw, py + ty * hw, z - ht * 0.3))
            v2 = bm.verts.new((px + tx * hw * 0.7, py + ty * hw * 0.7, z + ht))
            v3 = bm.verts.new((px - tx * hw * 0.7, py - ty * hw * 0.7, z + ht))
            prof_rings.append((v0, v1, v2, v3))

        for i in range(steps):
            a0, a1, a2, a3 = prof_rings[i]
            b0, b1, b2, b3 = prof_rings[i + 1]
            bm.faces.new([a0, a1, b1, b0])
            bm.faces.new([a1, a2, b2, b1])
            bm.faces.new([a2, a3, b3, b2])
            bm.faces.new([a3, a0, b0, b3])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(f"{name_prefix}_Ribs", mesh)
    obj.data.materials.append(mat)
    return link_to_collection(obj, collection, parent)


def build_dome_assembly(
    name: str,
    center_xy: tuple[float, float],
    drum_base_z: float,
    drum_height: float,
    radius: float,
    rise: float,
    rib_count: int,
    lantern_h: float,
    finial_h: float,
    mats: dict,
    collection,
    parent,
    segments: int = 24,
):
    cx, cy = center_xy
    # Drum cylinder
    add_cylinder(f"{name}_Drum", radius * 0.96, drum_height, segments, (cx, cy, drum_base_z + drum_height * 0.5), mats["stone_primary"], collection, parent)
    # Lower & upper drum cornice rings
    add_cylinder(f"{name}_Drum_BaseRing", radius * 1.02, 0.32, segments, (cx, cy, drum_base_z + 0.16), mats["stone_light"], collection, parent)
    add_cylinder(f"{name}_Drum_Cornice", radius * 1.04, 0.38, segments, (cx, cy, drum_base_z + drum_height), mats["aged_silver"], collection, parent)

    # Drum colonnade & recessed amber/glass windows
    win_count = 12 if radius > 6.0 else 8
    for k in range(win_count):
        ang = (2.0 * math.pi * k) / win_count
        wx = cx + math.cos(ang) * (radius * 0.96)
        wy = cy + math.sin(ang) * (radius * 0.96)
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(wx, wy, drum_base_z + drum_height * 0.5))
        win = bpy.context.active_object
        win.name = f"{name}_DrumWin_{k+1:02d}"
        win.scale = (0.28, radius * 0.18, drum_height * 0.58)
        win.rotation_euler = (0.0, 0.0, ang)
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        win.data.materials.append(mats["window_amber"] if k % 2 == 0 else mats["window_glass"])
        link_to_collection(win, collection, parent)

        # Engaged drum pier between windows
        p_ang = ang + math.pi / win_count
        px = cx + math.cos(p_ang) * (radius * 0.98)
        py = cy + math.sin(p_ang) * (radius * 0.98)
        add_cylinder(f"{name}_DrumCol_{k+1:02d}", radius * 0.032, drum_height * 0.85, 8, (px, py, drum_base_z + drum_height * 0.5), mats["stone_light"], collection, parent)

    # Dome shell + raised ribs + ring bands
    dome_z_base = drum_base_z + drum_height - 0.15
    _build_parametric_dome_shell(f"{name}_Shell", radius, rise, 0.88, dome_z_base, cx, cy, segments, 14, mats["dome_slate"], collection, parent)
    _build_dome_ribs(name, radius, rise, 0.88, dome_z_base, cx, cy, rib_count, 0.16 if radius > 6.0 else 0.10, mats["antique_gold"], collection, parent)

    # Intermediate ring moulding
    bpy.ops.mesh.primitive_torus_add(
        major_radius=radius * (math.cos(0.55) ** 0.88),
        minor_radius=0.10 if radius > 6.0 else 0.06,
        major_segments=segments,
        minor_segments=8,
        location=(cx, cy, dome_z_base + rise * math.sin(0.55)),
    )
    band = bpy.context.active_object
    band.name = f"{name}_MidBand"
    band.data.materials.append(mats["aged_silver"])
    link_to_collection(band, collection, parent)

    # Crown Lantern & Finial Spire
    crown_z = dome_z_base + rise - 0.1
    lantern_r = radius * 0.17
    add_cylinder(f"{name}_Lantern_Base", lantern_r * 1.15, 0.25, 12, (cx, cy, crown_z + 0.12), mats["aged_silver"], collection, parent)
    add_cylinder(f"{name}_Lantern_Drum", lantern_r, lantern_h, 12, (cx, cy, crown_z + lantern_h * 0.5), mats["stone_light"], collection, parent)
    add_cylinder(f"{name}_Lantern_Cap", lantern_r * 1.05, lantern_h * 0.45, 12, (cx, cy, crown_z + lantern_h + lantern_h * 0.2), mats["dome_slate"], collection, parent)

    finial_z = crown_z + lantern_h + lantern_h * 0.35
    bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=lantern_r * 0.45, radius2=0.04, depth=finial_h, location=(cx, cy, finial_z + finial_h * 0.5))
    finial = bpy.context.active_object
    finial.name = f"{name}_Finial"
    finial.data.materials.append(mats["antique_gold"])
    link_to_collection(finial, collection, parent)
