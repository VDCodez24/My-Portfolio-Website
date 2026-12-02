import math


def mirror_x(x_values: list[float]) -> list[float]:
    """Return sorted symmetric X coordinates mirrored across X = 0."""
    result = []
    for x in x_values:
        result.append(-abs(x))
        if abs(x) > 1e-6:
            result.append(abs(x))
    return sorted(set(result))


def evenly_spaced_positions(length: float, target_spacing: float) -> list[float]:
    """Compute centered positions along [-length/2, +length/2] with no leftover end gap."""
    n = max(1, math.floor(length / target_spacing))
    actual_spacing = length / (n + 1)
    start = -length * 0.5 + actual_spacing
    return [start + i * actual_spacing for i in range(n)]
