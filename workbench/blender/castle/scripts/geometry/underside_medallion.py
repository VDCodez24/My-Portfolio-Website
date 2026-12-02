import math
import bpy
from config import dimensions as dim
from core.collections import link_to_collection


def build_underside_medallion(mats: dict, collection, parent):
    """Build the concentric celestial/mechanical stone & bronze medallion integrated into the underside."""
    mz = dim.MEDALLION_Z
    r_outer = dim.MEDALLION_OUTER_RADIUS

    # Recessed stone housing ring
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=r_outer * 1.08, depth=0.9, location=(0.0, 0.0, mz + 0.35))
    housing = bpy.context.active_object
    housing.name = "Underside_Medallion_Housing"
    housing.data.materials.append(mats["stone_shadow"])
    link_to_collection(housing, collection, parent)

    # 4 Concentric Rings
    ring_specs = [
        ("Outer_Ring", r_outer, 0.24, mats["antique_bronze"]),
        ("Mid_Ring", r_outer * 0.74, 0.18, mats["aged_silver"]),
        ("Inner_Ring", r_outer * 0.46, 0.16, mats["antique_bronze"]),
        ("Core_Ring", r_outer * 0.22, 0.12, mats["antique_gold"]),
    ]
    for rname, rad, minor_r, mat in ring_specs:
        bpy.ops.mesh.primitive_torus_add(
            major_radius=rad,
            minor_radius=minor_r,
            major_segments=48,
            minor_segments=10,
            location=(0.0, 0.0, mz - 0.1),
        )
        ring = bpy.context.active_object
        ring.name = f"Medallion_{rname}"
        ring.data.materials.append(mat)
        link_to_collection(ring, collection, parent)

    # Central raised boss
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=r_outer * 0.16, location=(0.0, 0.0, mz - 0.25))
    boss = bpy.context.active_object
    boss.name = "Medallion_Central_Boss"
    boss.scale = (1.0, 1.0, 0.65)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    boss.data.materials.append(mats["antique_bronze"])
    link_to_collection(boss, collection, parent)

    # 20 Radial Spokes
    for k in range(dim.MEDALLION_SPOKES):
        ang = (2.0 * math.pi * k) / dim.MEDALLION_SPOKES
        spoke_len = r_outer * 0.88
        cx = math.cos(ang) * (spoke_len * 0.52)
        cy = math.sin(ang) * (spoke_len * 0.52)
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(cx, cy, mz - 0.08))
        spoke = bpy.context.active_object
        spoke.name = f"Medallion_Spoke_{k+1:02d}"
        spoke.scale = (spoke_len * 0.85, 0.14, 0.22)
        spoke.rotation_euler = (0.0, 0.0, ang)
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        spoke.data.materials.append(mats["dark_steel"] if k % 2 == 0 else mats["antique_bronze"])
        link_to_collection(spoke, collection, parent)
