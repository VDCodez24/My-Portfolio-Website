import math
import os
import sys
import bpy
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)


def setup_presentation_lighting():
    scene = bpy.context.scene
    scene.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in [e.identifier for e in scene.render.bl_rna.properties['engine'].enum_items] else 'BLENDER_EEVEE'
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720
    scene.render.resolution_percentage = 100

    # Dark navy-blue world background (#101B2B)
    world = bpy.data.worlds.new("Sefirah_World")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.015, 0.032, 0.060, 1.0)
        bg.inputs["Strength"].default_value = 0.8

    col_light = bpy.data.collections.new("Lighting_Cameras")
    scene.collection.children.link(col_light)

    def add_sun(name, energy, color, rot_deg):
        light_data = bpy.data.lights.new(name=name, type='SUN')
        light_data.energy = energy
        light_data.color = color
        light_obj = bpy.data.objects.new(name, light_data)
        light_obj.rotation_euler = tuple(math.radians(a) for a in rot_deg)
        col_light.objects.link(light_obj)
        return light_obj

    # Cool key, gentle fill, silhouette rim, and underside bounce light
    add_sun("Key_Light", 2.8, (0.82, 0.89, 1.0), (50, 0, -35))
    add_sun("Fill_Light", 1.2, (0.68, 0.78, 0.92), (60, 0, 130))
    add_sun("Rim_Light", 2.0, (0.55, 0.72, 0.95), (45, 0, 180))
    add_sun("Underside_Fill", 1.5, (0.65, 0.78, 0.95), (165, 0, 0))

    cam_data = bpy.data.cameras.new("QA_Camera")
    cam_obj = bpy.data.objects.new("QA_Camera", cam_data)
    col_light.objects.link(cam_obj)
    scene.camera = cam_obj
    return cam_obj


def point_camera_at(cam_obj, pos, target):
    cam_obj.location = Vector(pos)
    direction = Vector(target) - Vector(pos)
    cam_obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()


def render_all():
    wb_root = os.path.abspath(os.path.join(SCRIPT_DIR, ".."))
    blend_path = os.path.join(wb_root, "source", "sefirah-castle-master.blend")
    bpy.ops.wm.open_mainfile(filepath=blend_path)

    cam = setup_presentation_lighting()
    renders_dir = os.path.join(wb_root, "renders")
    for sub in ("orthographic", "perspective", "details", "turntable"):
        os.makedirs(os.path.join(renders_dir, sub), exist_ok=True)

    # 1. Orthographic Views
    cam.data.type = 'ORTHO'
    cam.data.ortho_scale = 58.0
    ortho_views = [
        ("front", (0, -65, 17.5), (0, 0, 17.5)),
        ("back", (0, 65, 17.5), (0, 0, 17.5)),
        ("left", (-65, 0, 17.5), (0, 0, 17.5)),
        ("right", (65, 0, 17.5), (0, 0, 17.5)),
        ("top", (0, -0.01, 65), (0, 0, 17.5)),
        ("bottom", (0, -0.01, -40), (0, 0, 10.0)),
    ]
    for name, pos, tgt in ortho_views:
        point_camera_at(cam, pos, tgt)
        bpy.context.scene.render.filepath = os.path.join(renders_dir, "orthographic", f"{name}.png")
        bpy.ops.render.render(write_still=True)

    # 2. Perspective & Detail Views
    cam.data.type = 'PERSP'
    cam.data.lens = 35.0
    persp_views = [
        ("perspective", "front_left", (-46, -48, 28), (0, 0, 16)),
        ("perspective", "front_right", (46, -48, 28), (0, 0, 16)),
        ("details", "main_dome", (-20, -24, 34), (0, 0, 29)),
        ("details", "entrance_doors", (0, -34, 21), (0, -16, 20.5)),
        ("details", "windows_balcony", (-16, -28, 22), (-13.5, -16, 21)),
        ("details", "underside_medallion", (12, -16, -12), (0, 0, 3)),
    ]
    for folder, name, pos, tgt in persp_views:
        point_camera_at(cam, pos, tgt)
        bpy.context.scene.render.filepath = os.path.join(renders_dir, folder, f"{name}.png")
        bpy.ops.render.render(write_still=True)

    # 3. 24-frame 360-degree Turntable QA Preview
    bpy.context.scene.render.resolution_x = 800
    bpy.context.scene.render.resolution_y = 450
    for frame in range(24):
        ang = (2.0 * math.pi * frame) / 24.0
        px = math.sin(ang) * 62.0
        py = -math.cos(ang) * 62.0
        point_camera_at(cam, (px, py, 24.0), (0, 0, 16.5))
        bpy.context.scene.render.filepath = os.path.join(renders_dir, "turntable", f"frame_{frame:02d}.png")
        bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    render_all()
