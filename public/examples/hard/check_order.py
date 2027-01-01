"""Run with Python 3 from the HARD v0.0.1 repository after cargo build --locked."""

import itertools
import json
import subprocess
from pathlib import Path

EXAMPLE = Path("examples/quickstart")
EXPECTED = {
    "device": "bench_arm",
    "names": ["axis_1", "axis_2", "wrist"],
    "positions": [0.25, -0.5, 0.125],
    "unit": "rad",
}


def check(frame, missing=None, expected=EXPECTED):
    result = subprocess.run(
        ["target/debug/hard", "observe", EXAMPLE / "arm.hard"],
        input=json.dumps(frame), text=True, capture_output=True, timeout=5,
    )
    if missing is None:
        if result.returncode == 0 and json.loads(result.stdout) == expected:
            return
    elif result.returncode and f"missing joint '{missing}'" in result.stderr:
        return
    raise RuntimeError(f"Unexpected result for {frame}: {result}")


def main():
    sample = json.loads((EXAMPLE / "frame.json").read_text())
    if len(sample["names"]) != 3 or len(sample["positions"]) != 3:
        raise ValueError("Expected the three-joint v0.0.1 sample")
    accepted = rejected = 0
    for order in itertools.permutations(range(3)):
        frame = {key: [values[i] for i in order] for key, values in sample.items()}
        check(frame)
        accepted += 1
        for index, name in enumerate(frame["names"]):
            names = frame["names"].copy()
            names[index] = "unknown"
            check(dict(frame, names=names), missing=name)
            rejected += 1
    mislabeled = dict(sample, names=["axis_1", "axis_2", "wrist"])
    check(mislabeled, expected=dict(EXPECTED, positions=[0.125, -0.5, 0.25]))
    print(f"{accepted} permutations matched, {rejected} missing joints detected")
    print("Swapped labels went undetected: wrist=0.25 (expected 0.125)")


if __name__ == "__main__":
    main()
