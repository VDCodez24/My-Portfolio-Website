from config import dimensions as dim
from geometry.mesh_utils import add_chamfered_slab, add_bevel_box
from core.symmetry import mirror_x


def build_structural_plinth(mats: dict, collection, parent):
    """Build the 6 DU thick chamfered stone plinth (Z=10.5..16.5) with layered courses, cornices, and quoins."""
    # Course 1: Lower heavy plinth (Z=10.5..12.8)
    add_chamfered_slab("Plinth_Course_Lower", 47.0, 37.0, 2.3, 3.2, dim.Z_PLINTH_BOTTOM, mats["stone_shadow"], collection, parent)
    # Course 2: Shadow inset band (Z=12.8..13.5)
    add_chamfered_slab("Plinth_Shadow_Band", 45.8, 35.8, 0.7, 3.0, 12.8, mats["stone_shadow"], collection, parent)
    # Course 3: Main plinth masonry (Z=13.5..15.8)
    add_chamfered_slab("Plinth_Course_Main", 47.4, 37.4, 2.3, 3.1, 13.5, mats["stone_primary"], collection, parent)
    # Course 4: Projecting upper terrace cornice & deck (Z=15.8..16.5)
    add_chamfered_slab("Plinth_Terrace_Cornice", dim.PLINTH_WIDTH, dim.PLINTH_DEPTH, 0.7, 3.2, 15.8, mats["stone_light"], collection, parent)

    # Corner bastions / quoins on the plinth corners
    for sx in mirror_x([21.5]):
        for sy in (-16.5, 16.5):
            add_bevel_box(
                f"Plinth_Bastion_{'R' if sx > 0 else 'L'}_{'B' if sy > 0 else 'F'}",
                (3.6, 3.6, 6.2),
                (sx, sy, 13.5),
                mats["stone_light"],
                collection,
                parent,
                bevel_width=0.06,
            )

    # Perimeter terrace parapet rails (leaving front X: -11..+11 open for the grand staircase!)
    # Front parapet left & right of staircase
    for side, sx in [("L", -17.2), ("R", 17.2)]:
        add_bevel_box(f"Terrace_Parapet_Front_{side}", (11.2, 0.45, 0.85), (sx, -18.6, dim.Z_TERRACE_TOP + 0.42), mats["stone_light"], collection, parent)
    # Rear parapet
    add_bevel_box("Terrace_Parapet_Rear", (44.0, 0.45, 0.85), (0.0, 18.6, dim.Z_TERRACE_TOP + 0.42), mats["stone_light"], collection, parent)
    # Side parapets
    for side, sx in [("L", -23.6), ("R", 23.6)]:
        add_bevel_box(f"Terrace_Parapet_Side_{side}", (0.45, 34.0, 0.85), (sx, 0.0, dim.Z_TERRACE_TOP + 0.42), mats["stone_light"], collection, parent)
