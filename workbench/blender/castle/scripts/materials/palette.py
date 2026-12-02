import bpy


def _hex_to_linear(hex_str: str) -> tuple[float, float, float]:
    h = hex_str.lstrip('#')
    r, g, b = (int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))

    def srgb_to_lin(c: float) -> float:
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    return (srgb_to_lin(r), srgb_to_lin(g), srgb_to_lin(b))


def _make_pbr_mat(
    name: str,
    hex_color: str,
    metallic: float = 0.05,
    roughness: float = 0.75,
    emission_hex: str | None = None,
    emission_strength: float = 0.0,
    noise_scale: float = 0.0,
):
    if name in bpy.data.materials:
        return bpy.data.materials[name]

    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    base_rgb = _hex_to_linear(hex_color)

    if bsdf:
        bsdf.inputs["Base Color"].default_value = (*base_rgb, 1.0)
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = roughness

        if emission_hex and "Emission Color" in bsdf.inputs:
            em_rgb = _hex_to_linear(emission_hex)
            bsdf.inputs["Emission Color"].default_value = (*em_rgb, 1.0)
            bsdf.inputs["Emission Strength"].default_value = emission_strength

        if noise_scale > 0.0:
            # Subtle procedural bump for Blender renders (Principled BSDF base values still export cleanly to GLB)
            tex_coord = nt.nodes.new("ShaderNodeTexCoord")
            noise = nt.nodes.new("ShaderNodeTexNoise")
            noise.inputs["Scale"].default_value = noise_scale
            noise.inputs["Detail"].default_value = 6.0
            bump = nt.nodes.new("ShaderNodeBump")
            bump.inputs["Strength"].default_value = 0.12
            nt.links.new(tex_coord.outputs["Object"], noise.inputs["Vector"])
            nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
            nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    return mat


def create_palette() -> dict:
    return {
        "stone_primary": _make_pbr_mat("Mat_Stone_Primary", "#777F8B", metallic=0.05, roughness=0.78, noise_scale=3.2),
        "stone_light": _make_pbr_mat("Mat_Stone_Light", "#A9ADB3", metallic=0.06, roughness=0.68, noise_scale=4.0),
        "stone_frost": _make_pbr_mat("Mat_Stone_Frost", "#C3C5C8", metallic=0.08, roughness=0.58),
        "stone_shadow": _make_pbr_mat("Mat_Stone_Shadow", "#343D4A", metallic=0.04, roughness=0.88, noise_scale=2.5),
        "rock_mid": _make_pbr_mat("Mat_Rock_Mid", "#4B5360", metallic=0.02, roughness=0.92, noise_scale=1.8),
        "rock_deep": _make_pbr_mat("Mat_Rock_Deep", "#252D3A", metallic=0.02, roughness=0.96, noise_scale=2.2),
        "dome_slate": _make_pbr_mat("Mat_Dome_Slate", "#33465F", metallic=0.28, roughness=0.48),
        "dome_slate_hi": _make_pbr_mat("Mat_Dome_Slate_Highlight", "#50627A", metallic=0.32, roughness=0.42),
        "dark_steel": _make_pbr_mat("Mat_Dark_Steel", "#35404E", metallic=0.68, roughness=0.38),
        "aged_silver": _make_pbr_mat("Mat_Aged_Silver", "#929AA4", metallic=0.72, roughness=0.34),
        "antique_bronze": _make_pbr_mat("Mat_Antique_Bronze", "#806342", metallic=0.72, roughness=0.43),
        "antique_gold": _make_pbr_mat("Mat_Antique_Gold", "#B39464", metallic=0.70, roughness=0.36),
        "window_glass": _make_pbr_mat("Mat_Window_Glass", "#1B2D43", metallic=0.18, roughness=0.22),
        "window_amber": _make_pbr_mat("Mat_Window_Amber", "#E7B978", metallic=0.05, roughness=0.35, emission_hex="#E7B978", emission_strength=1.4),
        "oculus_blue": _make_pbr_mat("Mat_Oculus_Blue", "#8BA9C6", metallic=0.0, roughness=0.2, emission_hex="#8BA9C6", emission_strength=2.0),
        "door_timber": _make_pbr_mat("Mat_Door_Timber", "#302722", metallic=0.08, roughness=0.58),
        "hall_floor": _make_pbr_mat("Mat_Hall_Floor", "#1D242E", metallic=0.14, roughness=0.42),
    }
