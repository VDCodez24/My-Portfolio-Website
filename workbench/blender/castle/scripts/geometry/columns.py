from geometry.mesh_utils import add_bevel_box, add_cylinder


def build_classical_column(name: str, loc_xy: tuple[float, float], z_bottom: float, total_height: float, shaft_radius: float, mats: dict, collection, parent):
    """Create a profiled column with square plinth, base torus, fluted-style shaft, necking, capital, and abacus."""
    x, y = loc_xy
    base_h = max(0.30, total_height * 0.10)
    cap_h = max(0.42, total_height * 0.14)
    shaft_h = max(0.5, total_height - base_h - cap_h)

    # Plinth & torus base
    add_bevel_box(f"{name}_Plinth", (shaft_radius * 2.6, shaft_radius * 2.6, base_h * 0.6), (x, y, z_bottom + base_h * 0.3), mats["stone_light"], collection, parent)
    add_cylinder(f"{name}_Base", shaft_radius * 1.25, base_h * 0.45, 14, (x, y, z_bottom + base_h * 0.8), mats["stone_frost"], collection, parent)

    # Shaft
    add_cylinder(f"{name}_Shaft", shaft_radius, shaft_h, 16, (x, y, z_bottom + base_h + shaft_h * 0.5), mats["stone_light"], collection, parent)

    # Capital & abacus
    z_cap = z_bottom + base_h + shaft_h
    add_cylinder(f"{name}_Cap", shaft_radius * 1.32, cap_h * 0.72, 14, (x, y, z_cap + cap_h * 0.36), mats["antique_gold"], collection, parent)
    add_bevel_box(f"{name}_Abacus", (shaft_radius * 2.7, shaft_radius * 2.7, cap_h * 0.28), (x, y, z_cap + cap_h * 0.86), mats["stone_frost"], collection, parent)
