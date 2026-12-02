import math
import random
import bpy
import bmesh
from config import dimensions as dim
from core.collections import link_to_collection


def _superellipse_chamfer_radius(theta: float, rx: float, ry: float, power: float = 4.2) -> tuple[float, float]:
    """Chamfered/rounded-rectangle plan profile rather than a circular disk."""
    ct = math.cos(theta)
    st = math.sin(theta)
    denom = (abs(ct) ** power + abs(st) ** power) ** (1.0 / power)
    if denom < 1e-6:
        return 0.0, 0.0
    return (rx * ct) / denom, (ry * st) / denom


def build_floating_rock_island(mats: dict, collection, parent):
    rng = random.Random(202612)
    n_seg = 96
    n_rings = 24
    z_top = dim.Z_ROCK_SHOULDER
    island_h = dim.Z_ROCK_SHOULDER - dim.Z_ROCK_TIP

    mesh = bpy.data.meshes.new("Floating_Island_Rock")
    bm = bmesh.new()

    rings = []
    for r_idx in range(n_rings):
        t = r_idx / (n_rings - 1)  # 0 at shoulder (Z=12.5), 1 near tip (Z=0)
        rx = (dim.ISLAND_RX_TOP - 1.5) * ((1.0 - t) ** 0.72) + 1.5
        ry = (dim.ISLAND_RY_TOP - 1.2) * ((1.0 - t) ** 0.72) + 1.2

        # Strata shelf steps
        strata_step = 0.0
        if 0.15 < t < 0.85 and (r_idx % 4 == 0):
            strata_step = 0.65

        ring_verts = []
        for s_idx in range(n_seg):
            theta = (2.0 * math.pi * s_idx) / n_seg
            q = (
                1.0
                + 0.045 * math.sin(7.0 * theta + 0.4)
                + 0.025 * math.sin(13.0 * theta + 1.7)
                + 0.018 * math.sin(23.0 * theta + 2.9)
            )
            # Craggy strata noise (attenuated at top edge so it meets plinth cleanly)
            edge_fade = min(1.0, t * 4.5)
            jitter = 1.0 + edge_fade * (rng.uniform(-0.09, 0.11) + strata_step * 0.05)

            bx, by = _superellipse_chamfer_radius(theta, rx + strata_step, ry + strata_step)
            vx = bx * q * jitter
            vy = by * q * jitter

            # Vertical crags, forming a recessed circular socket at the bottom for the medallion
            z_noise = edge_fade * (1.0 - t * 0.4) * rng.uniform(-0.55, 0.45)
            vz = max(dim.Z_ROCK_TIP + 0.3, z_top - island_h * t + z_noise)
            if r_idx == 0:
                vz = z_top
            elif t > 0.80:
                # Carve a flat underside socket around Z=2.3 so the medallion sits proud and visible
                vz = max(vz, 2.35)
            ring_verts.append(bm.verts.new((vx, vy, vz)))
        rings.append(ring_verts)

    # Cap top (hidden inside plinth) & bottom tip
    bm.faces.new(rings[0])
    tip_vert = bm.verts.new((0.0, 0.0, dim.Z_ROCK_TIP))

    for r_idx in range(n_rings - 1):
        r0 = rings[r_idx]
        r1 = rings[r_idx + 1]
        for s_idx in range(n_seg):
            s_next = (s_idx + 1) % n_seg
            bm.faces.new([r0[s_idx], r0[s_next], r1[s_next], r1[s_idx]])

    last_ring = rings[-1]
    for s_idx in range(n_seg):
        s_next = (s_idx + 1) % n_seg
        bm.faces.new([last_ring[s_idx], last_ring[s_next], tip_vert])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    rock_obj = bpy.data.objects.new("Floating_Island_Rock", mesh)
    rock_obj.data.materials.append(mats["rock_mid"])
    link_to_collection(rock_obj, collection, parent)

    # Secondary attached geological rock spurs around the perimeter
    for i in range(18):
        theta = (2.0 * math.pi * i) / 18.0 + rng.uniform(-0.1, 0.1)
        t_pos = rng.uniform(0.22, 0.65)
        rx = (dim.ISLAND_RX_TOP - 2.0) * ((1.0 - t_pos) ** 0.72)
        ry = (dim.ISLAND_RY_TOP - 1.6) * ((1.0 - t_pos) ** 0.72)
        sx, sy = _superellipse_chamfer_radius(theta, rx, ry)
        sz = z_top - island_h * t_pos
        spur_h = rng.uniform(3.2, 5.8)
        bpy.ops.mesh.primitive_cone_add(
            vertices=6,
            radius1=rng.uniform(1.3, 2.2),
            radius2=rng.uniform(0.15, 0.35),
            depth=spur_h,
            location=(sx * 0.96, sy * 0.96, sz - spur_h * 0.35),
        )
        spur = bpy.context.active_object
        spur.name = f"Rock_Spur_{i+1:02d}"
        spur.rotation_euler = (math.pi + rng.uniform(-0.15, 0.15), rng.uniform(-0.15, 0.15), theta)
        spur.data.materials.append(mats["rock_deep"])
        link_to_collection(spur, collection, parent)

    return rock_obj
