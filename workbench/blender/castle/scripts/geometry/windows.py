import math
import bpy
from core.collections import link_to_collection
from geometry.mesh_utils import add_bevel_box


def build_gothic_window(
    name: str,
    loc: tuple[float, float, float],
    rot_z: float,
    width: float,
    height: float,
    mats: dict,
    collection,
    parent,
    warm_lit: bool = True,
):
    """Build a recessed Gothic/Byzantine arched window with jambs, sill, nested archivolt, mullion, and glazing."""
    # Create an empty container for clean orientation
    win_root = bpy.data.objects.new(name, None)
    win_root.location = loc
    win_root.rotation_euler = (0.0, 0.0, rot_z)
    link_to_collection(win_root, collection, parent)

    hw = width * 0.5
    # Sill
    add_bevel_box(f"{name}_Sill", (width + 0.36, 0.45, 0.18), (0.0, -0.10, 0.09), mats["stone_frost"], collection, win_root)
    # Left & Right Jambs
    jamb_h = height * 0.72
    add_bevel_box(f"{name}_Jamb_L", (0.20, 0.38, jamb_h), (-hw - 0.08, -0.06, 0.18 + jamb_h * 0.5), mats["stone_light"], collection, win_root)
    add_bevel_box(f"{name}_Jamb_R", (0.20, 0.38, jamb_h), (hw + 0.08, -0.06, 0.18 + jamb_h * 0.5), mats["stone_light"], collection, win_root)

    # Pointed ogive arch segments (2 curved stone halves meeting at apex)
    arch_base_z = 0.18 + jamb_h
    arch_rise = height * 0.28
    seg_count = 6
    for side in (-1.0, 1.0):
        for i in range(seg_count):
            t0 = i / seg_count
            t1 = (i + 1) / seg_count
            tm = 0.5 * (t0 + t1)
            ax = side * hw * (1.0 - tm)
            az = arch_base_z + arch_rise * math.sin(tm * math.pi * 0.5)
            ang = math.atan2(arch_rise * math.cos(tm * math.pi * 0.5), hw)
            bpy.ops.mesh.primitive_cube_add(size=1.0, location=(ax, -0.07, az))
            seg = bpy.context.active_object
            seg.name = f"{name}_Arch_{'L' if side < 0 else 'R'}_{i}"
            seg.scale = (width * 0.16, 0.36, 0.22)
            seg.rotation_euler = (0.0, side * ang, 0.0)
            bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
            seg.data.materials.append(mats["stone_light"])
            link_to_collection(seg, collection, win_root)

    # Central vertical mullion & transom
    add_bevel_box(f"{name}_Mullion", (0.09, 0.16, height * 0.85), (0.0, 0.02, 0.18 + height * 0.42), mats["aged_silver"], collection, win_root, bevel_width=0.0)
    add_bevel_box(f"{name}_Transom", (width * 0.92, 0.14, 0.09), (0.0, 0.02, arch_base_z), mats["aged_silver"], collection, win_root, bevel_width=0.0)

    # Recessed glass & subtle amber interior panel
    glaze_mat = mats["window_amber"] if warm_lit else mats["window_glass"]
    add_bevel_box(f"{name}_Glass", (width * 0.92, 0.08, height * 0.88), (0.0, 0.12, 0.18 + height * 0.44), glaze_mat, collection, win_root, bevel_width=0.0)
