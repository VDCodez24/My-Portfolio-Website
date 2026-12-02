from config import dimensions as dim
from core.symmetry import mirror_x
from geometry.mesh_utils import add_bevel_box


def build_main_palace_mass(mats: dict, collection, parent):
    """Build the 42x32 DU main palace mass, 24x22 DU central keep, belt courses, and roof decks."""
    pz = dim.Z_TERRACE_TOP  # 16.5

    # 1. Lower podium & belt course around palace perimeter (Z=16.5..18.0)
    # Front left & right of portal opening (X: -4.6..+4.6 must stay open)
    for sx in mirror_x([12.8]):
        side = "R" if sx > 0 else "L"
        add_bevel_box(f"Front_Wall_Lower_{side}", (16.4, 1.4, 9.5), (sx, -15.3, pz + 4.75), mats["stone_primary"], collection, parent)

    # Portal lintel & spandrel wall above clear opening (Z=25.0..26.5)
    add_bevel_box("Front_Portal_Spandrel", (10.2, 1.4, 2.0), (0.0, -15.3, pz + 9.2), mats["stone_primary"], collection, parent)

    # Rear wall (Y=+15.3) and Side walls (X=±20.3)
    add_bevel_box("Rear_Wall_Main", (42.0, 1.4, 9.5), (0.0, 15.3, pz + 4.75), mats["stone_primary"], collection, parent)
    for sx in mirror_x([20.3]):
        side = "R" if sx > 0 else "L"
        add_bevel_box(f"Side_Wall_Main_{side}", (1.4, 31.8, 9.5), (sx, 0.0, pz + 4.75), mats["stone_primary"], collection, parent)

    # Horizontal belt courses & upper entablature around the 42x32 DU mass
    for cname, cz, ch, overhang in [
        ("Podium_Course", dim.Z_PODIUM_TOP, 0.45, 0.5),
        ("Mid_Belt_Course", dim.Z_LOWER_TIER_TOP, 0.42, 0.45),
        ("Upper_Entablature", dim.Z_UPPER_TIER_TOP, 0.65, 0.7),
    ]:
        # Rear & Side continuous cornices
        add_bevel_box(f"{cname}_Rear", (42.0 + overhang * 2, 1.8, ch), (0.0, 15.3 + overhang * 0.4, cz), mats["stone_light"], collection, parent)
        for sx in mirror_x([20.3 + overhang * 0.4]):
            side = "R" if sx > 0 else "L"
            add_bevel_box(f"{cname}_Side_{side}", (1.8, 32.0 + overhang * 2, ch), (sx, 0.0, cz), mats["stone_light"], collection, parent)
        # Front left & right cornices (leaving central portal clear)
        for sx in mirror_x([12.8 + overhang * 0.2]):
            side = "R" if sx > 0 else "L"
            add_bevel_box(f"{cname}_Front_{side}", (16.6 + overhang, 1.8, ch), (sx, -15.3 - overhang * 0.4, cz), mats["stone_light"], collection, parent)

    # Stepped Roof Deck (Z=25.6..26.2)
    # Four quadrant roof slabs around the central rotunda opening so oculus light enters the Grand Hall
    add_bevel_box("Roof_Deck_North", (42.0, 7.0, 0.6), (0.0, 12.5, dim.Z_UPPER_TIER_TOP - 0.2), mats["stone_shadow"], collection, parent)
    add_bevel_box("Roof_Deck_South", (42.0, 7.0, 0.6), (0.0, -12.5, dim.Z_UPPER_TIER_TOP - 0.2), mats["stone_shadow"], collection, parent)
    for sx in mirror_x([15.0]):
        side = "R" if sx > 0 else "L"
        add_bevel_box(f"Roof_Deck_Wing_{side}", (12.0, 18.0, 0.6), (sx, 0.0, dim.Z_UPPER_TIER_TOP - 0.2), mats["stone_shadow"], collection, parent)

    # Central Keep / Upper Setback Box (24x22 DU, Z=25.0..26.5)
    add_bevel_box("Central_Keep_Podium", (24.0, 22.0, 1.4), (0.0, 0.0, 25.8), mats["stone_primary"], collection, parent)
