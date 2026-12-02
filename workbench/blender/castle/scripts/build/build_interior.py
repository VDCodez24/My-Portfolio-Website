import math
import bpy
from config import dimensions as dim
from core.collections import create_empty, link_to_collection
from core.symmetry import mirror_x
from geometry.columns import build_classical_column
from geometry.mesh_utils import add_bevel_box, add_cylinder


def build_grand_hall_interior(mats: dict, collection, castle_root):
    """Build the coherent 3D Grand Hall interior directly inside the Sefirah Castle volume."""
    hall_root = create_empty("GrandHallRoot", location=(0.0, 0.0, 0.0), collection=collection, parent=castle_root)
    fz = dim.Z_TERRACE_TOP  # 16.5

    # 1. Grand Hall Polished Stone Floor (X: -19..19, Y: -15..14.5)
    add_bevel_box("GrandHall_Floor", (38.0, 29.5, 0.35), (0.0, -0.2, fz + 0.02), mats["hall_floor"], collection, hall_root, bevel_width=0.0)

    # Central Celestial Floor Inlay Rings
    for rname, rad, mat in [("Outer", 7.8, mats["antique_bronze"]), ("Inner", 4.4, mats["aged_silver"])]:
        bpy.ops.mesh.primitive_torus_add(major_radius=rad, minor_radius=0.09, major_segments=48, minor_segments=6, location=(0.0, 0.0, fz + 0.22))
        inlay = bpy.context.active_object
        inlay.name = f"GrandHall_Floor_Inlay_{rname}"
        inlay.data.materials.append(mat)
        link_to_collection(inlay, collection, hall_root)

    # 2. Eight Monumental Classical Pillars supporting the central rotunda
    for i in range(8):
        ang = (2.0 * math.pi * i) / 8.0 + math.pi / 8.0
        px = math.cos(ang) * 9.5
        py = math.sin(ang) * 9.5
        build_classical_column(f"GrandHall_Pillar_{i+1:02d}", (px, py), fz + 0.2, 9.2, 0.58, mats, collection, hall_root)

    # 3. Interior Coffered Dome Ring & Glowing Pale-Blue Oculus overhead
    bpy.ops.mesh.primitive_torus_add(major_radius=9.4, minor_radius=0.45, major_segments=32, minor_segments=8, location=(0.0, 0.0, fz + 9.4))
    c_ring = bpy.context.active_object
    c_ring.name = "GrandHall_Ceiling_Ring"
    c_ring.data.materials.append(mats["aged_silver"])
    link_to_collection(c_ring, collection, hall_root)

    add_cylinder("GrandHall_Oculus", 2.6, 0.4, 24, (0.0, 0.0, 32.8), mats["oculus_blue"], collection, hall_root)

    # 4. Side Galleries & Unlabelled Non-Interactive Architectural Doorways
    for sx in mirror_x([15.5]):
        side = "R" if sx > 0 else "L"
        add_bevel_box(f"GrandHall_Gallery_{side}", (2.6, 22.0, 0.45), (sx, 0.0, fz + 4.8), mats["stone_light"], collection, hall_root)
        for dy in (-6.5, 0.0, 6.5):
            add_bevel_box(
                f"GrandHall_Unlabelled_Doorway_{side}_{int(dy+7)}",
                (0.55, 2.4, 4.4),
                (sx + (1.2 if sx > 0 else -1.2), dy, fz + 2.4),
                mats["stone_shadow"],
                collection,
                hall_root,
            )

    # 5. North Raised Dais & Ceremonial Staircase (Y = +8.0..+13.5)
    for s in range(5):
        add_bevel_box(
            f"GrandHall_Dais_Step_{s+1:02d}",
            (11.0 - s * 0.6, 5.5 - s * 0.6, 0.32),
            (0.0, 9.2 + s * 0.35, fz + 0.32 + s * 0.30),
            mats["stone_light"],
            collection,
            hall_root,
        )
    add_bevel_box("GrandHall_Sanctuary_Arch", (7.0, 0.9, 7.6), (0.0, 13.0, fz + 5.2), mats["stone_light"], collection, hall_root)
    add_bevel_box("GrandHall_Sanctuary_Glow", (3.6, 0.35, 5.4), (0.0, 13.2, fz + 4.8), mats["oculus_blue"], collection, hall_root)

    # 6. Resting Camera Target inside the Grand Hall
    create_empty("GrandHall_Entry_Target", location=(0.0, 5.0, fz + 3.2), collection=collection, parent=hall_root, display_type='SPHERE', size=0.75)
