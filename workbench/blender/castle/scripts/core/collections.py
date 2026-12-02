import bpy


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def get_or_create_collection(name: str, parent=None):
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    col = bpy.data.collections.new(name)
    if parent is not None:
        parent.children.link(col)
    else:
        bpy.context.scene.collection.children.link(col)
    return col


def link_to_collection(obj, collection, parent=None):
    for col in list(obj.users_collection):
        col.objects.unlink(obj)
    collection.objects.link(obj)
    if parent is not None:
        obj.parent = parent
    return obj


def create_empty(name: str, location=(0.0, 0.0, 0.0), collection=None, parent=None, display_type='PLAIN_AXES', size=1.0):
    empty = bpy.data.objects.new(name, None)
    empty.empty_display_type = display_type
    empty.empty_display_size = size
    empty.location = location
    if collection is not None:
        link_to_collection(empty, collection, parent)
    elif parent is not None:
        empty.parent = parent
    return empty
