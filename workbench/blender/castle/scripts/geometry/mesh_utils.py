import bpy
import bmesh
from core.collections import link_to_collection


def add_bevel_box(name: str, size: tuple[float, float, float], loc: tuple[float, float, float], mat, collection, parent=None, bevel_width: float = 0.03):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel_width > 0.0:
        bev = obj.modifiers.new(name="Bevel", type='BEVEL')
        bev.width = bevel_width
        bev.segments = 1
        bev.limit_method = 'ANGLE'
    obj.data.materials.append(mat)
    return link_to_collection(obj, collection, parent)


def add_cylinder(name: str, radius: float, depth: float, vertices: int, loc: tuple[float, float, float], mat, collection, parent=None, smooth: bool = True):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=depth, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    if smooth:
        for p in obj.data.polygons:
            p.use_smooth = True
    obj.data.materials.append(mat)
    return link_to_collection(obj, collection, parent)


def add_chamfered_slab(name: str, width: float, depth: float, height: float, chamfer: float, z_bottom: float, mat, collection, parent=None):
    """Create a chamfered rectangular stone slab centered on (0, 0) in XY."""
    hw = width * 0.5
    hd = depth * 0.5
    c = min(chamfer, hw * 0.4, hd * 0.4)
    pts_2d = [
        (-hw + c, -hd),
        (hw - c, -hd),
        (hw, -hd + c),
        (hw, hd - c),
        (hw - c, hd),
        (-hw + c, hd),
        (-hw, hd - c),
        (-hw, -hd + c),
    ]
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bot_verts = [bm.verts.new((x, y, z_bottom)) for x, y in pts_2d]
    top_verts = [bm.verts.new((x, y, z_bottom + height)) for x, y in pts_2d]
    bm.faces.new(list(reversed(bot_verts)))
    bm.faces.new(top_verts)
    n = len(pts_2d)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([bot_verts[i], bot_verts[j], top_verts[j], top_verts[i]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    return link_to_collection(obj, collection, parent)
