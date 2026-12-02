import math
from config import dimensions as dim
from core.symmetry import mirror_x, evenly_spaced_positions
from geometry.columns import build_classical_column
from geometry.windows import build_gothic_window
from geometry.mesh_utils import add_bevel_box, add_cylinder


def _build_balcony(name: str, cx: float, cy: float, cz: float, width: float, depth: float, rot_z: float, mats: dict, collection, parent):
    """Build a projecting stone balcony with underside corbels, slab, and evenly spaced balusters."""
    # Balcony slab
    sx, sy = (width, depth) if abs(math.cos(rot_z)) > 0.5 else (depth, width)
    add_bevel_box(f"{name}_Slab", (sx, sy, 0.25), (cx, cy, cz), mats["stone_frost"], collection, parent)
    # Corbels underneath
    for offset in evenly_spaced_positions(width - 0.6, 1.1):
        ox = offset if abs(math.cos(rot_z)) > 0.5 else 0.0
        oy = 0.0 if abs(math.cos(rot_z)) > 0.5 else offset
        add_bevel_box(f"{name}_Corbel_{offset:.2f}", (0.28, 0.45, 0.45), (cx + ox, cy + oy, cz - 0.32), mats["stone_light"], collection, parent)
    # Top rail
    rail_off = depth * 0.42
    rx = cx + math.sin(rot_z) * rail_off
    ry = cy - math.cos(rot_z) * rail_off
    rsx, rsy = (width, 0.16) if abs(math.cos(rot_z)) > 0.5 else (0.16, width)
    add_bevel_box(f"{name}_Rail", (rsx, rsy, 0.14), (rx, ry, cz + 0.72), mats["stone_frost"], collection, parent)
    # Balusters
    for idx, offset in enumerate(evenly_spaced_positions(width - 0.3, 0.34)):
        bx = rx + (offset if abs(math.cos(rot_z)) > 0.5 else 0.0)
        by = ry + (0.0 if abs(math.cos(rot_z)) > 0.5 else offset)
        add_cylinder(f"{name}_Bal_{idx+1:02d}", 0.07, 0.62, 6, (bx, by, cz + 0.38), mats["stone_light"], collection, parent)


def build_all_facades(mats: dict, col_front, col_rear, col_side, parent):
    """Build symmetrical Front, Rear, and Side elevations with columns, windows, and balconies."""
    front_x_all = mirror_x(dim.FRONT_BAY_X_HALF)

    # 1. FRONT FACADE (Y = -16.0, facing -Y -> rot_z = 0)
    for idx, x in enumerate(front_x_all):
        # Lower & Upper Gothic windows
        build_gothic_window(f"Front_Win_Low_{idx+1:02d}", (x, -16.02, 18.4), 0.0, dim.WINDOW_WIDTH, dim.WINDOW_HEIGHT_LOWER, mats, col_front, parent, warm_lit=(idx % 2 == 0))
        build_gothic_window(f"Front_Win_High_{idx+1:02d}", (x, -16.02, 22.8), 0.0, dim.WINDOW_WIDTH * 0.9, dim.WINDOW_HEIGHT_UPPER, mats, col_front, parent, warm_lit=(idx % 2 == 1))
        # Engaged column between bays
        col_x = x + (1.8 if x > 0 else -1.8)
        if abs(col_x) < 20.8:
            build_classical_column(f"Front_Col_Low_{idx+1:02d}", (col_x, -16.15), 18.0, 4.3, 0.25, mats, col_front, parent)
            build_classical_column(f"Front_Col_High_{idx+1:02d}", (col_x, -16.15), 22.5, 3.2, 0.21, mats, col_front, parent)

    # Symmetrical Front Balconies on wings
    for sx in mirror_x([13.8]):
        _build_balcony(f"Front_Balcony_{'R' if sx > 0 else 'L'}", sx, -16.45, 22.4, 5.2, 0.95, 0.0, mats, col_front, parent)

    # 2. REAR FACADE (Y = +16.0, facing +Y -> rot_z = pi)
    # Central rear sanctuary apse feature (balanced, not blank!)
    add_bevel_box("Rear_Central_Projection", (10.5, 1.8, 9.2), (0.0, 16.2, dim.Z_TERRACE_TOP + 4.6), mats["stone_primary"], col_rear, parent)
    for sx in mirror_x([3.4, 4.6]):
        build_classical_column(f"Rear_Apse_Col_{sx:.1f}", (sx, 17.2), dim.Z_TERRACE_TOP, 8.6, 0.30, mats, col_rear, parent)
    build_gothic_window("Rear_Center_Win_Low", (0.0, 17.15, 18.5), math.pi, 2.4, 4.2, mats, col_rear, parent, warm_lit=True)
    build_gothic_window("Rear_Center_Win_High", (0.0, 17.15, 23.0), math.pi, 2.0, 2.4, mats, col_rear, parent, warm_lit=True)

    for idx, x in enumerate(front_x_all):
        build_gothic_window(f"Rear_Win_Low_{idx+1:02d}", (x, 16.02, 18.4), math.pi, dim.WINDOW_WIDTH, dim.WINDOW_HEIGHT_LOWER, mats, col_rear, parent, warm_lit=(idx % 2 == 1))
        build_gothic_window(f"Rear_Win_High_{idx+1:02d}", (x, 16.02, 22.8), math.pi, dim.WINDOW_WIDTH * 0.9, dim.WINDOW_HEIGHT_UPPER, mats, col_rear, parent, warm_lit=(idx % 2 == 0))
        col_x = x + (1.8 if x > 0 else -1.8)
        if abs(col_x) < 20.8:
            build_classical_column(f"Rear_Col_Low_{idx+1:02d}", (col_x, 16.15), 18.0, 4.3, 0.25, mats, col_rear, parent)

    # 3. LEFT & RIGHT SIDE FACADES (X = ±21.0, facing -X / +X)
    for side_name, sx, rot_z in [("Left", -21.02, -math.pi * 0.5), ("Right", 21.02, math.pi * 0.5)]:
        for idx, y in enumerate(dim.SIDE_BAY_Y_HALF):
            build_gothic_window(f"{side_name}_Win_Low_{idx+1:02d}", (sx, y, 18.4), rot_z, dim.WINDOW_WIDTH, dim.WINDOW_HEIGHT_LOWER, mats, col_side, parent, warm_lit=(idx % 2 == 0))
            build_gothic_window(f"{side_name}_Win_High_{idx+1:02d}", (sx, y, 22.8), rot_z, dim.WINDOW_WIDTH * 0.9, dim.WINDOW_HEIGHT_UPPER, mats, col_side, parent, warm_lit=(idx % 2 == 1))
            if idx < len(dim.SIDE_BAY_Y_HALF) - 1:
                col_y = y + 2.0
                col_x = sx - 0.15 if sx < 0 else sx + 0.15
                build_classical_column(f"{side_name}_Col_Low_{idx+1:02d}", (col_x, col_y), 18.0, 4.3, 0.25, mats, col_side, parent)
        _build_balcony(f"{side_name}_Balcony_Center", sx + (-0.45 if sx < 0 else 0.45), 0.0, 22.4, 5.4, 0.95, rot_z, mats, col_side, parent)
