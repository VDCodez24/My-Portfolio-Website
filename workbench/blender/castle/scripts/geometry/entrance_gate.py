import math
import bpy
from config import dimensions as dim
from core.collections import create_empty, link_to_collection
from core.symmetry import mirror_x
from geometry.columns import build_classical_column
from geometry.mesh_utils import add_bevel_box, add_cylinder


def build_entrance_portal(mats: dict, collection, parent):
    """Build the monumental arched entrance portal centered at X=0, Y=-16.0."""
    py = dim.PORTAL_Y
    pz = dim.Z_TERRACE_TOP

    # Projecting portal piers flanking the 9.2 DU clear opening
    for sx in mirror_x([5.4]):
        side = "R" if sx > 0 else "L"
        add_bevel_box(f"Portal_Pier_{side}", (1.6, 2.2, 9.8), (sx, py - 0.6, pz + 4.9), mats["stone_primary"], collection, parent, bevel_width=0.05)

    # Paired classical columns flanking the portal
    for idx, sx in enumerate(mirror_x([5.0, 6.3])):
        build_classical_column(f"Portal_Col_{idx+1}", (sx, py - 1.5), pz, 8.6, 0.34, mats, collection, parent)

    # Nested stone archivolt rings over the 9.2 DU opening
    for r_idx, (rad, depth, mat) in enumerate([
        (4.8, 1.4, mats["stone_light"]),
        (5.4, 1.7, mats["stone_frost"]),
        (6.0, 1.9, mats["antique_bronze"]),
    ]):
        bpy.ops.mesh.primitive_torus_add(
            major_radius=rad,
            minor_radius=0.28,
            major_segments=32,
            minor_segments=10,
            location=(0.0, py - 0.45, pz + 5.6),
        )
        arch = bpy.context.active_object
        arch.name = f"Portal_Archivolt_{r_idx+1}"
        arch.rotation_euler = (math.pi * 0.5, 0.0, 0.0)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
        # Keep upper half only
        import bmesh
        bm = bmesh.new()
        bm.from_mesh(arch.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < pz + 5.5], context='VERTS')
        bm.to_mesh(arch.data)
        bm.free()
        arch.data.materials.append(mat)
        link_to_collection(arch, collection, parent)

    # Upper entablature & gabled pediment
    add_bevel_box("Portal_Entablature", (dim.PORTAL_OUTER_WIDTH, 2.5, 0.9), (0.0, py - 0.7, pz + 10.1), mats["stone_light"], collection, parent)
    bpy.ops.mesh.primitive_cone_add(vertices=3, radius1=6.8, radius2=0.1, depth=1.9, location=(0.0, py - 0.7, pz + 11.4))
    ped = bpy.context.active_object
    ped.name = "Portal_Pediment"
    ped.scale = (1.15, 0.5, 1.0)
    ped.rotation_euler = (math.pi * 0.5, 0.0, 0.0)
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    ped.data.materials.append(mats["stone_light"])
    link_to_collection(ped, collection, parent)


def build_entrance_doors(mats: dict, collection, castle_root):
    """Build Door_Left_Pivot and Door_Right_Pivot with thick, panelled, bronze-trimmed double leaves."""
    leaf_w = dim.DOOR_LEAF_WIDTH
    leaf_h = dim.DOOR_LEAF_HEIGHT
    thick = dim.DOOR_THICKNESS

    for side, pivot_loc, offset_x in [
        ("Left", dim.DOOR_LEFT_PIVOT, +leaf_w * 0.5),
        ("Right", dim.DOOR_RIGHT_PIVOT, -leaf_w * 0.5),
    ]:
        pivot = create_empty(f"Door_{side}_Pivot", location=pivot_loc, collection=collection, parent=castle_root, display_type='ARROWS', size=1.5)

        # Main dark timber/metal leaf
        leaf = add_bevel_box(
            f"Door_{side}_Mesh",
            (leaf_w, thick, leaf_h),
            (offset_x, 0.0, leaf_h * 0.5),
            mats["door_timber"],
            collection,
            pivot,
            bevel_width=0.03,
        )

        # Raised bronze perimeter trim (front & back faces so inner face is also detailed!)
        for face_name, fy in [("Front", -thick * 0.52), ("Back", thick * 0.52)]:
            add_bevel_box(
                f"Door_{side}_Frame_{face_name}",
                (leaf_w * 0.90, 0.08, leaf_h * 0.92),
                (0.0, fy, 0.0),
                mats["antique_bronze"],
                collection,
                leaf,
                bevel_width=0.01,
            )
            # Recessed dark inner panel
            add_bevel_box(
                f"Door_{side}_Inset_{face_name}",
                (leaf_w * 0.72, 0.06, leaf_h * 0.76),
                (0.0, fy * 1.15, 0.0),
                mats["dark_steel"],
                collection,
                leaf,
                bevel_width=0.01,
            )

        # Pull ring near center seam
        seam_x = (leaf_w * 0.36) if side == "Left" else (-leaf_w * 0.36)
        bpy.ops.mesh.primitive_torus_add(major_radius=0.35, minor_radius=0.05, major_segments=16, minor_segments=8, location=(seam_x, -thick * 0.65, -0.6))
        ring = bpy.context.active_object
        ring.name = f"Door_{side}_PullRing"
        ring.rotation_euler = (math.pi * 0.5, 0.0, 0.0)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
        ring.data.materials.append(mats["antique_gold"])
        link_to_collection(ring, collection, leaf)

        # Hinge straps on outer hinge edge
        hinge_x = -leaf_w * 0.42 if side == "Left" else leaf_w * 0.42
        for hz in (-2.6, 0.0, 2.6):
            add_bevel_box(f"Door_{side}_Hinge_{int(hz+3)}", (0.7, thick + 0.10, 0.22), (hinge_x, 0.0, hz), mats["antique_gold"], collection, leaf, bevel_width=0.01)
