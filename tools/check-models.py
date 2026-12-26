"""Check the editable scenes with Blender 5.3. No renders or changes are made.

blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P tools/check-models.py
"""
from collections import Counter
import json
from pathlib import Path

import bpy


MODELS = Path(__file__).resolve().parents[1] / "model"


def ensure(value, message):
    if not value:
        raise RuntimeError(message)


def inspect_scene(file):
    bpy.ops.wm.open_mainfile(filepath=str(file), load_ui=False, use_scripts=False)
    data = bpy.data
    scene = bpy.context.scene
    ensure(scene and scene.camera and data.meshes and data.materials, f"{file.name} is incomplete")
    ensure(not data.libraries and not data.texts, f"{file.name} contains linked data or scripts")
    external = [p for p in bpy.utils.blend_paths(absolute=False, packed=False) if p]
    ensure(not external, f"{file.name} has unpacked dependencies")
    images = [i for i in data.images if i.source == "FILE"]
    for image in images:
        ensure(image.packed_files and min(image.size) > 0, f"{file.name} cannot load {image.name}")
    if file.parent == MODELS:
        ensure(images, f"{file.name} has no packed maps")
    keys = sum(
        len(curve.keyframe_points)
        for action in data.actions
        for layer in action.layers
        for strip in layer.strips
        for bag in strip.channelbags
        for curve in bag.fcurves
    )
    ensure(keys, f"{file.name} has no animation keys")
    first, last = scene.frame_start, scene.frame_end
    poses = set()
    for frame in (first, (first + last) // 2, last):
        scene.frame_set(frame)
        poses.add(tuple(
            tuple(round(n, 5) for row in obj.matrix_world for n in row)
            for obj in data.objects
        ))
    ensure(len(poses) > 1, f"{file.name} does not move at sampled frames")
    return Counter(
        files=1, objects=len(data.objects), meshes=len(data.meshes),
        actions=len(data.actions), keys=keys, packed_images=len(images),
    )


series = json.loads((MODELS / "series.json").read_text(encoding="utf-8"))
generated = {entry[2] for entry in series}
individual = {p.stem for p in MODELS.glob("*.sh")} - {"series"}
native = {"engine", "flow", "jt", "reactor"}
expected = generated | individual | native
input_files = {"engine", "flow", "Joule-Thomson", "reactor"}
ensure({p.stem for p in MODELS.glob("*.blend")} == expected, "Model files and rebuild scripts disagree")
ensure({p.stem for p in (MODELS / "input").glob("*.blend")} == input_files, "Missing native input scenes")
total = Counter()
for file in sorted(MODELS.rglob("*.blend")):
    total.update(inspect_scene(file))
print("PASS", json.dumps(dict(total), sort_keys=True))
