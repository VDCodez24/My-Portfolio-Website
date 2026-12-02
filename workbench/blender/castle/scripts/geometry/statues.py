import math
import bpy
from core.collections import create_empty, link_to_collection
from core.symmetry import mirror_x
from geometry.mesh_utils import add_bevel_box, add_cylinder


def _build_single_elephant(name: str, loc: tuple[float, float, float], mats: dict, collection, parent):
    """Build a small carved stone elephant statue with raised trunk pointing to the sky."""
    root = create_empty(name, location=loc, collection=collection, parent=parent)

    # Plinth cap connecting cleanly to stair pedestal
    add_bevel_box(f"{name}_Plinth", (1.35, 1.85, 0.25), (0.0, 0.0, 0.125), mats["stone_light"], collection, root)

    # Four sturdy legs (front at -Y, rear at +Y)
    for lx in (-0.32, 0.32):
        for ly in (-0.42, 0.42):
            add_cylinder(f"{name}_Leg_{lx:.1f}_{ly:.1f}", 0.16, 0.72, 10, (lx, ly, 0.60), mats["stone_light"], collection, root)

    # Barrel body
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=0.58, location=(0.0, 0.02, 1.12))
    body = bpy.context.active_object
    body.name = f"{name}_Body"
    body.scale = (0.85, 1.35, 0.88)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    for p in body.data.polygons:
        p.use_smooth = True
    body.data.materials.append(mats["stone_light"])
    link_to_collection(body, collection, root)

    # Ceremonial bronze saddle blanket
    add_bevel_box(f"{name}_Blanket", (0.98, 0.72, 0.45), (0.0, 0.05, 1.38), mats["antique_bronze"], collection, root, bevel_width=0.04)

    # Head (facing -Y)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=14, ring_count=10, radius=0.38, location=(0.0, -0.78, 1.34))
    head = bpy.context.active_object
    head.name = f"{name}_Head"
    for p in head.data.polygons:
        p.use_smooth = True
    head.data.materials.append(mats["stone_frost"])
    link_to_collection(head, collection, root)

    # Flared Ears
    for side, ex in [("L", -0.42), ("R", 0.42)]:
        add_bevel_box(f"{name}_Ear_{side}", (0.12, 0.46, 0.56), (ex, -0.68, 1.36), mats["stone_light"], collection, root, bevel_width=0.03)

    # Two upward-curved Tusks
    for side, tx in [("L", -0.18), ("R", 0.18)]:
        bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=0.06, radius2=0.015, depth=0.48, location=(tx, -1.16, 1.24))
        tusk = bpy.context.active_object
        tusk.name = f"{name}_Tusk_{side}"
        tusk.rotation_euler = (math.radians(55), 0.0, 0.0)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
        tusk.data.materials.append(mats["antique_gold"])
        link_to_collection(tusk, collection, root)

    # Raised Trunk sweeping forward (-Y) and high up into the sky (+Z)
    trunk_pts = [
        (0.0, -1.10, 1.26, 0.13),
        (0.0, -1.30, 1.48, 0.11),
        (0.0, -1.42, 1.82, 0.095),
        (0.0, -1.36, 2.18, 0.08),
        (0.0, -1.20, 2.46, 0.065),
    ]
    for idx in range(len(trunk_pts) - 1):
        x0, y0, z0, r0 = trunk_pts[idx]
        x1, y1, z1, r1 = trunk_pts[idx + 1]
        mx, my, mz = (x0 + x1) * 0.5, (y0 + y1) * 0.5, (z0 + z1) * 0.5
        dy, dz = y1 - y0, z1 - z0
        seg_len = math.sqrt(dy * dy + dz * dz) + 0.06
        bpy.ops.mesh.primitive_cylinder_add(vertices=10, radius=(r0 + r1) * 0.5, depth=seg_len, location=(mx, my, mz))
        seg = bpy.context.active_object
        seg.name = f"{name}_Trunk_{idx+1}"
        seg.rotation_euler = (math.atan2(dy, dz), 0.0, 0.0)
        for p in seg.data.polygons:
            p.use_smooth = True
        seg.data.materials.append(mats["stone_frost"])
        link_to_collection(seg, collection, root)


def _build_single_guard(name: str, loc: tuple[float, float, float], side_sign: float, mats: dict, collection, parent):
    """Build a standing armored castle guard statue flanking the entrance gate."""
    root = create_empty(name, location=loc, collection=collection, parent=parent)

    # Low octagonal pedestal attached to the terrace
    add_cylinder(f"{name}_Pedestal", 0.72, 0.35, 8, (0.0, 0.0, 0.175), mats["stone_light"], collection, root, smooth=False)

    # Armored Boots / Legs
    for lx in (-0.22, 0.22):
        add_cylinder(f"{name}_Leg_{'L' if lx < 0 else 'R'}", 0.15, 1.05, 10, (lx, 0.0, 0.88), mats["dark_steel"], collection, root)

    # Torso Breastplate & Waist Tassets
    add_bevel_box(f"{name}_Torso", (0.74, 0.44, 0.98), (0.0, 0.0, 1.88), mats["aged_silver"], collection, root, bevel_width=0.04)
    add_bevel_box(f"{name}_Belt", (0.78, 0.48, 0.16), (0.0, 0.0, 1.44), mats["antique_bronze"], collection, root, bevel_width=0.02)

    # Flowing Rear Cloak
    add_bevel_box(f"{name}_Cloak", (0.78, 0.14, 1.85), (0.0, 0.28, 1.35), mats["stone_shadow"], collection, root, bevel_width=0.02)

    # Pauldrons (Shoulders) & Arms
    for ax in (-0.48, 0.48):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.22, location=(ax, 0.0, 2.28))
        sh = bpy.context.active_object
        sh.name = f"{name}_Pauldron_{'L' if ax < 0 else 'R'}"
        sh.data.materials.append(mats["antique_bronze"])
        link_to_collection(sh, collection, root)
        add_cylinder(f"{name}_Arm_{'L' if ax < 0 else 'R'}", 0.12, 0.85, 8, (ax, -0.08, 1.82), mats["dark_steel"], collection, root)

    # Visored Helm & Crest
    bpy.ops.mesh.primitive_uv_sphere_add(segments=14, ring_count=10, radius=0.25, location=(0.0, 0.0, 2.66))
    helm = bpy.context.active_object
    helm.name = f"{name}_Helm"
    helm.scale = (0.9, 1.0, 1.15)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    helm.data.materials.append(mats["aged_silver"])
    link_to_collection(helm, collection, root)

    add_bevel_box(f"{name}_HelmCrest", (0.08, 0.34, 0.24), (0.0, 0.04, 2.95), mats["antique_gold"], collection, root, bevel_width=0.01)

    # Tall Halberd / Spear held vertically on the inner side
    spear_x = -0.58 * side_sign
    add_cylinder(f"{name}_SpearShaft", 0.045, 3.35, 8, (spear_x, -0.22, 2.02), mats["antique_bronze"], collection, root)
    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=0.14, radius2=0.01, depth=0.55, location=(spear_x, -0.22, 3.88))
    blade = bpy.context.active_object
    blade.name = f"{name}_SpearBlade"
    blade.scale = (0.45, 1.0, 1.0)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    blade.data.materials.append(mats["aged_silver"])
    link_to_collection(blade, collection, root)

    # Tower Shield on outer side
    shield_x = 0.62 * side_sign
    add_bevel_box(f"{name}_Shield", (0.14, 0.68, 1.38), (shield_x, -0.18, 1.25), mats["dark_steel"], collection, root, bevel_width=0.02)
    add_bevel_box(f"{name}_ShieldTrim", (0.16, 0.42, 0.92), (shield_x, -0.18, 1.25), mats["antique_bronze"], collection, root, bevel_width=0.01)


def build_castle_statues(mats: dict, collection, castle_root):
    """Build the two staircase elephant statues and two gate sentinel guards attached to the castle."""
    # 1. Pair of Elephant Statues on Left & Right bottom staircase pedestals (attached to rock/staircase)
    # Staircase bottom newels are at X = ±11.45, Y = -25.24, top Z = 12.86
    for sx in mirror_x([11.45]):
        side = "Right" if sx > 0 else "Left"
        _build_single_elephant(f"Stair_Elephant_{side}", (sx, -25.24, 12.86), mats, collection, castle_root)

    # 2. Two Standing Guards flanking the Castle Entrance Gate on the Terrace (Z = 16.5)
    for sx in mirror_x([5.65]):
        side = "Right" if sx > 0 else "Left"
        side_sign = 1.0 if sx > 0 else -1.0
        _build_single_guard(f"Gate_Guard_{side}", (sx, -17.6, 16.5), side_sign, mats, collection, castle_root)
