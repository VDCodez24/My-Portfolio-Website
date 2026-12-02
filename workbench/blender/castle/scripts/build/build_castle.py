import os
import sys
import bpy

SCRIPT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

from core.collections import clear_scene, get_or_create_collection, create_empty
from materials.palette import create_palette
from geometry.floating_island import build_floating_rock_island
from geometry.underside_medallion import build_underside_medallion
from geometry.staircase import build_grand_staircase
from geometry.entrance_gate import build_entrance_portal, build_entrance_doors
from geometry.statues import build_castle_statues
from build.build_foundation import build_structural_plinth
from build.build_main_mass import build_main_palace_mass
from build.build_domes import build_all_domes
from build.build_facades import build_all_facades
from build.build_interior import build_grand_hall_interior


def build_all():
    clear_scene()
    mats = create_palette()

    col_rock = get_or_create_collection("Foundation_Rock")
    col_stone = get_or_create_collection("Foundation_Stone")
    col_main = get_or_create_collection("Main_Architecture")
    col_dome_main = get_or_create_collection("Central_Dome")
    col_dome_sec = get_or_create_collection("Secondary_Domes")
    col_turrets = get_or_create_collection("Minor_Turrets")
    col_front = get_or_create_collection("Front_Facade")
    col_rear = get_or_create_collection("Rear_Facade")
    col_side = get_or_create_collection("Side_Facades")
    col_portal = get_or_create_collection("Entrance_Portal")
    col_doors = get_or_create_collection("Entrance_Doors")
    col_stair = get_or_create_collection("Staircase")
    col_hall = get_or_create_collection("GrandHall_Architecture")

    castle_root = create_empty("CastleRoot", location=(0.0, 0.0, 0.0), collection=col_main)

    # 1. Floating Rock Island & Underside Medallion
    build_floating_rock_island(mats, col_rock, castle_root)
    build_underside_medallion(mats, col_rock, castle_root)

    # 2. Structural Stone Plinth (Z=10.5..16.5)
    build_structural_plinth(mats, col_stone, castle_root)

    # 3. Main Palace Mass & Roof Decks
    build_main_palace_mass(mats, col_main, castle_root)

    # 4. Central Dome, Four Secondary Domes, Minor Turrets & Pinnacles
    build_all_domes(mats, col_dome_main, col_dome_sec, col_turrets, castle_root)

    # 5. Symmetrical Front, Rear, and Side Elevations
    build_all_facades(mats, col_front, col_rear, col_side, castle_root)

    # 6. Monumental Entrance Portal, Hinged Double Doors, 22 DU Staircase, Elephants & Gate Guards
    build_entrance_portal(mats, col_portal, castle_root)
    build_entrance_doors(mats, col_doors, castle_root)
    build_grand_staircase(mats, col_stair, castle_root)
    build_castle_statues(mats, col_stair, castle_root)

    # 7. Coherent Interior Grand Hall
    build_grand_hall_interior(mats, col_hall, castle_root)

    return castle_root


def main():
    build_all()

    wb_root = os.path.abspath(os.path.join(SCRIPT_DIR, ".."))
    repo_root = os.path.abspath(os.path.join(wb_root, "..", "..", ".."))

    blend_path = os.path.join(wb_root, "source", "sefirah-castle-master.blend")
    wb_glb_path = os.path.join(wb_root, "exports", "sefirah-castle-exterior.glb")
    pub_glb_path = os.path.join(repo_root, "public", "models", "castle", "sefirah-castle-exterior.glb")

    for p in (blend_path, wb_glb_path, pub_glb_path):
        os.makedirs(os.path.dirname(p), exist_ok=True)

    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    print(f"Saved master blend: {blend_path}")

    for glb_out in (wb_glb_path, pub_glb_path):
        bpy.ops.export_scene.gltf(
            filepath=glb_out,
            export_format='GLB',
            export_yup=True,
            export_apply=True,
            export_materials='EXPORT',
        )
        print(f"Exported GLB: {glb_out}")


if __name__ == "__main__":
    main()
