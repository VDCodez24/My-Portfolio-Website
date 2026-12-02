import os
import sys
import bpy
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)


def world_bounds(objects):
    depsgraph = bpy.context.evaluated_depsgraph_get()
    min_v = Vector((float('inf'), float('inf'), float('inf')))
    max_v = Vector((float('-inf'), float('-inf'), float('-inf')))
    for obj in objects:
        if obj.type != 'MESH':
            continue
        eval_obj = obj.evaluated_get(depsgraph)
        for corner in eval_obj.bound_box:
            wc = eval_obj.matrix_world @ Vector(corner)
            min_v.x = min(min_v.x, wc.x)
            min_v.y = min(min_v.y, wc.y)
            min_v.z = min(min_v.z, wc.z)
            max_v.x = max(max_v.x, wc.x)
            max_v.y = max(max_v.y, wc.y)
            max_v.z = max(max_v.z, wc.z)
    return min_v, max_v


def run_validation():
    all_meshes = [o for o in bpy.data.objects if o.type == 'MESH']
    body_meshes = [o for o in all_meshes if not o.name.startswith("Stair_")]

    b_min, b_max = world_bounds(body_meshes)
    f_min, f_max = world_bounds(all_meshes)

    main_dome_shell = [o for o in all_meshes if o.name == "Main_Dome_Shell"]
    md_min, md_max = world_bounds(main_dome_shell)

    sec_dome_shell = [o for o in all_meshes if o.name == "Secondary_Dome_01_Shell"]
    sd_min, sd_max = world_bounds(sec_dome_shell)

    stair_meshes = [o for o in all_meshes if o.name.startswith("Stair_Step_")]
    st_min, st_max = world_bounds(stair_meshes)

    left_pivot = bpy.data.objects.get("Door_Left_Pivot")
    right_pivot = bpy.data.objects.get("Door_Right_Pivot")

    print("\n=== SEFIRAH CASTLE DIMENSION & RIG VALIDATION ===")
    print(f"Body Envelope (excl. stair): W={b_max.x - b_min.x:.2f} DU, D={b_max.y - b_min.y:.2f} DU, H={b_max.z - b_min.z:.2f} DU")
    print(f"  Bounds X:[{b_min.x:.2f}, {b_max.x:.2f}] Y:[{b_min.y:.2f}, {b_max.y:.2f}] Z:[{b_min.z:.2f}, {b_max.z:.2f}]")
    print(f"Full Envelope (incl. stair): W={f_max.x - f_min.x:.2f} DU, D={f_max.y - f_min.y:.2f} DU, H={f_max.z - f_min.z:.2f} DU")
    print(f"Main Dome Diameter: {md_max.x - md_min.x:.2f} DU (Target: 20.0 DU)")
    print(f"Secondary Dome 01 Diameter: {sd_max.x - sd_min.x:.2f} DU (Target: 9.0 DU)")
    print(f"Staircase Width: {st_max.x - st_min.x:.2f} DU (Target: 22.0 DU)")
    if left_pivot and right_pivot:
        print(f"Gate Pivots: Left={tuple(round(c, 2) for c in left_pivot.location)}, Right={tuple(round(c, 2) for c in right_pivot.location)}")
        print(f"Gate Opening Span: {right_pivot.location.x - left_pivot.location.x:.2f} DU (Target: 9.20 DU)")
    print(f"Total Mesh Objects: {len(all_meshes)}")
    print("=================================================\n")


if __name__ == "__main__":
    wb_root = os.path.abspath(os.path.join(SCRIPT_DIR, ".."))
    blend_path = os.path.join(wb_root, "source", "sefirah-castle-master.blend")
    bpy.ops.wm.open_mainfile(filepath=blend_path)
    run_validation()
