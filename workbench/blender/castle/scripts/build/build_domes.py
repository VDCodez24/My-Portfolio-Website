import bpy
from config import dimensions as dim
from core.collections import link_to_collection
from geometry.domes import build_dome_assembly
from geometry.mesh_utils import add_bevel_box, add_cylinder


def build_all_domes(mats: dict, col_main, col_sec, col_minor, parent):
    """Build the central Ø20 DU dome (top Z=35), four Ø9 DU secondary domes, and minor corner turrets."""
    # 1. Central Monumental Dome (Ø 20 DU, finial top at Z = 35.0)
    # Drum: Z = 26.0 .. 28.6 (H=2.6)
    # Dome shell: Z = 28.45 .. 33.85 (rise=5.4)
    # Lantern + Finial: Z = 33.75 .. 35.0
    build_dome_assembly(
        name="Main_Dome",
        center_xy=(0.0, 0.0),
        drum_base_z=26.0,
        drum_height=2.6,
        radius=dim.MAIN_DOME_RADIUS,
        rise=dim.MAIN_DOME_RISE,
        rib_count=dim.MAIN_DOME_RIBS,
        lantern_h=0.75,
        finial_h=0.65,
        mats=mats,
        collection=col_main,
        parent=parent,
        segments=dim.MAIN_DOME_SEGMENTS,
    )

    # 2. Four Prominent Secondary Domes (Ø 9 DU each at (±14.0, ±9.5))
    for idx, (dx, dy) in enumerate(dim.SECONDARY_DOME_CENTERS):
        build_dome_assembly(
            name=f"Secondary_Dome_{idx+1:02d}",
            center_xy=(dx, dy),
            drum_base_z=dim.SECONDARY_DOME_BASE_Z,
            drum_height=dim.SECONDARY_DOME_DRUM_H,
            radius=dim.SECONDARY_DOME_RADIUS,
            rise=dim.SECONDARY_DOME_RISE,
            rib_count=12,
            lantern_h=0.55,
            finial_h=0.55,
            mats=mats,
            collection=col_sec,
            parent=parent,
            segments=20,
        )

    # 3. Four Minor Corner Turrets (Ø 1.8 DU at (±19.5, ±14.0)) + 2 Wing Cupolas
    for idx, (tx, ty) in enumerate(dim.MINOR_TURRET_CENTERS + dim.WING_CUPOLA_CENTERS):
        r = dim.MINOR_TURRET_RADIUS
        base_z = dim.Z_UPPER_TIER_TOP
        add_bevel_box(f"Turret_Base_{idx+1:02d}", (r * 2.4, r * 2.4, 1.4), (tx, ty, base_z + 0.5), mats["stone_light"], col_minor, parent)
        build_dome_assembly(
            name=f"Minor_Turret_{idx+1:02d}",
            center_xy=(tx, ty),
            drum_base_z=base_z + 1.1,
            drum_height=1.2,
            radius=r,
            rise=1.1,
            rib_count=8,
            lantern_h=0.30,
            finial_h=0.45,
            mats=mats,
            collection=col_minor,
            parent=parent,
            segments=14,
        )

    # 4. Slender Roofline Pinnacles along corners
    for idx, (px, py) in enumerate([(-20.4, -15.4), (20.4, -15.4), (-20.4, 15.4), (20.4, 15.4)]):
        add_cylinder(f"Corner_Pinnacle_Shaft_{idx+1:02d}", 0.28, 1.6, 8, (px, py, dim.Z_UPPER_TIER_TOP + 0.8), mats["stone_light"], col_minor, parent)
        bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=0.32, radius2=0.03, depth=0.9, location=(px, py, dim.Z_UPPER_TIER_TOP + 2.05))
        cap = bpy.context.active_object
        cap.name = f"Corner_Pinnacle_Cap_{idx+1:02d}"
        cap.data.materials.append(mats["antique_gold"])
        link_to_collection(cap, col_minor, parent)
