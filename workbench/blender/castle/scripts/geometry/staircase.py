from config import dimensions as dim
from core.symmetry import evenly_spaced_positions, mirror_x
from geometry.mesh_utils import add_bevel_box, add_cylinder


def build_grand_staircase(mats: dict, collection, parent):
    """Build the 22 DU wide, 18-riser grand front staircase from Z=11.46 up to Z=16.5."""
    y_top = dim.PORTAL_Y  # -16.0
    n = dim.STAIR_RISERS
    riser_h = dim.STAIR_RISER_H
    tread_d = dim.STAIR_TREAD_D
    w = dim.STAIR_WIDTH

    # Individual stone treads with projecting nosings
    for i in range(n):
        z_tread_top = dim.Z_TERRACE_TOP - i * riser_h
        y_center = y_top - (i + 0.5) * tread_d
        # Solid riser/step block
        add_bevel_box(
            f"Stair_Step_{i+1:02d}",
            (w, tread_d + 0.08, riser_h + 0.18),
            (0.0, y_center, z_tread_top - (riser_h + 0.18) * 0.5),
            mats["stone_primary"],
            collection,
            parent,
            bevel_width=0.02,
        )
        # Projecting tread nosing
        add_bevel_box(
            f"Stair_Nosing_{i+1:02d}",
            (w + 0.1, tread_d + 0.06, 0.09),
            (0.0, y_center - 0.03, z_tread_top - 0.045),
            mats["stone_light"],
            collection,
            parent,
            bevel_width=0.015,
        )

    # Lower landing apron
    y_bot = y_top - dim.STAIR_RUN
    add_bevel_box("Stair_Lower_Landing", (w + 1.6, 2.2, 1.2), (0.0, y_bot - 1.0, dim.STAIR_BOTTOM_Z - 0.55), mats["stone_primary"], collection, parent)

    # Cheek walls & balustrades on left and right
    for sx in mirror_x([w * 0.5 + 0.45]):
        side = "R" if sx > 0 else "L"
        # Solid stepped cheek wall base
        add_bevel_box(
            f"Stair_Cheek_{side}",
            (0.9, dim.STAIR_RUN + 1.4, 3.2),
            (sx, y_top - dim.STAIR_RUN * 0.5 - 0.4, dim.STAIR_BOTTOM_Z + 1.4),
            mats["stone_shadow"],
            collection,
            parent,
        )
        # Top & Bottom Newel Posts
        add_bevel_box(f"Stair_Newel_Top_{side}", (1.1, 1.1, 1.4), (sx, y_top - 0.4, dim.Z_TERRACE_TOP + 0.7), mats["stone_light"], collection, parent)
        add_bevel_box(f"Stair_Newel_Bot_{side}", (1.1, 1.1, 1.4), (sx, y_bot - 0.6, dim.STAIR_BOTTOM_Z + 0.7), mats["stone_light"], collection, parent)
        # Bronze finial on top newel post (bottom newel hosts the elephant statue)
        add_cylinder(f"Stair_Finial_Top_{side}", 0.25, 0.55, 12, (sx, y_top - 0.4, dim.Z_TERRACE_TOP + 1.65), mats["antique_gold"], collection, parent)

        # Evenly spaced balusters along the stair slope
        for idx, offset_y in enumerate(evenly_spaced_positions(dim.STAIR_RUN - 1.2, 0.65)):
            t = (offset_y + (dim.STAIR_RUN - 1.2) * 0.5) / (dim.STAIR_RUN - 1.2)
            by = y_bot + 0.6 + t * (dim.STAIR_RUN - 1.2)
            bz = dim.STAIR_BOTTOM_Z + t * (dim.Z_TERRACE_TOP - dim.STAIR_BOTTOM_Z) + 0.55
            add_cylinder(f"Stair_Baluster_{side}_{idx+1:02d}", 0.11, 0.9, 8, (sx, by, bz), mats["stone_light"], collection, parent)
