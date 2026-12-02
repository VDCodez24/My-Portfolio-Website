"""Canonical dimensioned specification for Sefirah Castle (1 DU = 1 Blender unit)."""

# Master Bounding Envelope (DU)
TOTAL_WIDTH = 50.0        # X: -25.0 to +25.0
TOTAL_DEPTH = 40.0        # Y: -20.0 to +20.0 (excluding projecting front stair)
TOTAL_HEIGHT = 35.0       # Z: 0.0 (rock tip) to 35.0 (central finial)

# Vertical Datum Schedule (Z)
Z_ROCK_TIP = 0.0
Z_ROCK_SHOULDER = 12.5
Z_PLINTH_BOTTOM = 10.5    # Overlaps rock by 2.0 DU
Z_TERRACE_TOP = 16.5      # 6.0 DU thick structural plinth
Z_PODIUM_TOP = 18.0
Z_LOWER_TIER_TOP = 22.5
Z_UPPER_TIER_TOP = 26.0
Z_MAIN_DRUM_TOP = 28.6
Z_MAIN_DOME_CROWN = 34.0
Z_FINIAL_TOP = 35.0

# Plan Footprint & Massing (DU)
ISLAND_RX_TOP = 25.0      # 50 DU wide
ISLAND_RY_TOP = 20.0      # 40 DU deep
PLINTH_WIDTH = 48.0
PLINTH_DEPTH = 38.0
PALACE_WIDTH = 42.0       # X: -21.0 to +21.0
PALACE_DEPTH = 32.0       # Y: -16.0 to +16.0
KEEP_WIDTH = 24.0
KEEP_DEPTH = 22.0

# Central Dome (Ø 20 DU)
MAIN_DOME_RADIUS = 10.0
MAIN_DOME_RISE = 5.4
MAIN_DOME_EXPONENT = 0.88
MAIN_DOME_RIBS = 16
MAIN_DOME_SEGMENTS = 24
MAIN_LANTERN_RADIUS = 1.7
MAIN_LANTERN_HEIGHT = 1.1

# Four Secondary Domes (Ø 9 DU each)
SECONDARY_DOME_RADIUS = 4.5
SECONDARY_DOME_RISE = 3.2
SECONDARY_DOME_DRUM_H = 1.8
SECONDARY_DOME_BASE_Z = 24.8
SECONDARY_DOME_CENTERS = [
    (-14.0, -9.5),
    (14.0, -9.5),
    (-14.0, 9.5),
    (14.0, 9.5),
]

# Minor Corner Turrets (Ø 1.8 DU)
MINOR_TURRET_RADIUS = 0.9
MINOR_TURRET_CENTERS = [
    (-19.5, -14.0),
    (19.5, -14.0),
    (-19.5, 14.0),
    (19.5, 14.0),
]

# Wing Cupolas
WING_CUPOLA_CENTERS = [
    (-19.5, 0.0),
    (19.5, 0.0),
]

# Underside Medallion
MEDALLION_Z = 2.0
MEDALLION_OUTER_RADIUS = 4.6  # Ø 9.2 DU
MEDALLION_SPOKES = 20

# Entrance Portal & Double Doors (Front faces -Y at Y = -16.0)
PORTAL_Y = -16.0
PORTAL_OUTER_WIDTH = 13.6
DOOR_OPENING_WIDTH = 9.2      # 4.6 DU per leaf
DOOR_LEAF_WIDTH = 4.58
DOOR_LEAF_HEIGHT = 8.2
DOOR_ARCH_APEX = 9.0
DOOR_THICKNESS = 0.42
DOOR_LEFT_PIVOT = (-4.6, -16.0, Z_TERRACE_TOP)
DOOR_RIGHT_PIVOT = (4.6, -16.0, Z_TERRACE_TOP)

# Main Front Staircase (Width 22 DU, 18 risers)
STAIR_WIDTH = 22.0
STAIR_RISERS = 18
STAIR_RISER_H = 0.28
STAIR_TREAD_D = 0.48
STAIR_BOTTOM_Z = Z_TERRACE_TOP - (STAIR_RISERS * STAIR_RISER_H)  # 11.46 DU
STAIR_RUN = STAIR_RISERS * STAIR_TREAD_D                        # 8.64 DU

# Façade Bay Schedule
FRONT_BAY_X_HALF = [8.4, 12.0, 15.6, 19.2]
SIDE_BAY_Y_HALF = [-12.0, -8.0, -4.0, 0.0, 4.0, 8.0, 12.0]
WINDOW_WIDTH = 1.5
WINDOW_HEIGHT_LOWER = 2.7
WINDOW_HEIGHT_UPPER = 2.1
