#!/usr/bin/env python3
"""Build embedded room-map data for every TOML area in the 九州江湖 atlas."""

from __future__ import annotations

import argparse
import collections
import json
import math
import pathlib
import re
import tomllib


VECTORS = {
    "north": (0, -1), "south": (0, 1), "east": (1, 0), "west": (-1, 0),
    "northeast": (1, -1), "northwest": (-1, -1),
    "southeast": (1, 1), "southwest": (-1, 1),
    "northup": (0, -1), "northdown": (0, -1),
    "southup": (0, 1), "southdown": (0, 1),
    "eastup": (1, 0), "eastdown": (1, 0),
    "westup": (-1, 0), "westdown": (-1, 0),
}
PORTAL_DIRECTIONS = {"up", "down"}
DIAGONALS = {"northeast", "northwest", "southeast", "southwest"}
DIRECTION_LABELS = {
    "northup": "北上", "northdown": "北下", "southup": "南上", "southdown": "南下",
    "eastup": "东上", "eastdown": "东下", "westup": "西上", "westdown": "西下",
}
CIRCLED = list("①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳")
MANUAL_KEYS = {"daohuacun": "daohua", "woniuling": "woniu", "litiandu": "litian"}
MANUAL_AREAS = set(MANUAL_KEYS)
PREFERRED_ORDER = [
    "taoxishan", "shuangxicun", "wuyue", "xiangmazhai",
    "luoyang_west", "luoyang", "luoyang_north", "cangfengji", "hongfenggu", "daozong",
    "luoyang_east", "shaolin", "luoyang_south", "luoyicun", "chatianao", "luoyinsi",
    "gusu", "hanshansi", "luopanshanzhuang", "shanmianya", "sanqingshan", "xuanyi",
    "tangmen", "shier", "ceshi",
]

# 洛阳的十字街同时拥有八个方向的出口。自动布局会把四条斜向支路和
# 四条主街压进同一格，周边店铺也容易被碰撞处理推到难以辨认的位置。
# 因此只为洛阳主连通区域固定一套人工坐标；房间和出口仍全部从 TOML 读取。
POSITION_OVERRIDES: dict[str, dict[str, tuple[float, float]]] = {
    "luoyang": {
        # 十字街八方向核心
        "luoyang_shizijie": (0, 0),
        "luoyang_leitai": (-1.5, -1.5),
        "luoyang_juyiting": (1.5, -1.5),
        "luoyang_yaojinlou": (-1.5, 1.5),
        "luoyang_jubao_ge": (1.5, 1.5),

        # 北街与沿街房间
        "luoyang_qingshi_beijie_3": (0, -3),
        "luoyang_diandanghang": (-1, -3),
        "luoyang_zahuopu": (1, -3),
        "luoyang_qingshi_beijie_2": (0, -4),
        "luoyang_biaoju_damen": (-1, -4),
        "luoyang_luoyang_biaoju": (-2, -4),
        "luoyang_baima_kezhan": (1, -4),
        "luoyang_houyuan": (2, -4),
        "luoyang_kefang1": (3, -4),
        "luoyang_majiuc": (2, -5),
        "luoyang_kefang2": (2, -3),
        "luoyang_qingshi_beijie_1": (0, -5),
        "luoyang_minfang2": (-1, -5),
        "luoyang_minfang1": (1, -5),
        "luoyang_luoyang_beichengmen": (0, -6),

        # 西街与沿街房间
        "luoyang_qingshi_xijie_3": (-3, 0),
        "luoyang_zuiyue_jiulou": (-3, -1),
        "luoyang_zuiyue_jiulou2": (-3, -2),
        "luoyang_wangzhai_damen": (-3, 1),
        "luoyang_qiantang": (-3, 2),
        "luoyang_xiangfang1": (-3, 3),
        "luoyang_qingshi_xijie_2": (-4, 0),
        "luoyang_luoyang_yaotang": (-4, -1),
        "luoyang_luoyang_yaotang2": (-4, -2),
        "luoyang_wuguan_menkou": (-4, 1),
        "luoyang_luoyang_wuguan": (-4, 2),
        "luoyang_lianggongfang": (-5, 2),
        "luoyang_qingshi_xijie_1": (-5, 0),
        "luoyang_beishi_pailou": (-5, -1),
        "luoyang_luoyang_shusi": (-5, 1),
        "luoyang_luoyang_xichengmen": (-6, 0),

        # 东街、东市与洛帮
        "luoyang_qingshi_dongjie_4": (3, 0),
        "luoyang_minfang5": (3, -1),
        "luoyang_luoyang_qianzhuang": (3, 1),
        "luoyang_qingshi_dongjie_3": (4, 0),
        "luoyang_nuanchunlou": (4, -1),
        "luoyang_nuanchunlou2": (4, -2),
        "luoyang_yanzhi_pu": (4, 1),
        "luoyang_qingshi_dongjie_2": (5, 0),
        "luoyang_mugongpu": (5, -1),
        "luoyang_minfang6": (5, 1),
        "luoyang_qingshi_dongjie_1": (6, 0),
        "luoyang_dongshikou": (6, -1),
        "luoyang_minfang7": (6, 1),
        "luoyang_luoyang_dongchengmen": (7, 0),
        "luoyang_shizilu3": (6, -2),
        "luoyang_shucaitan": (5, -2),
        "luoyang_roupu": (7, -2),
        "luoyang_shizilu2": (6, -3),
        "luoyang_zahuotan": (5, -3),
        "luoyang_baozipu": (7, -3),
        "luoyang_shizilu1": (6, -4),
        "luoyang_yuanmen": (5, -4),
        "luoyang_polan_minju2": (7, -4),
        "luoyang_polan_minju1": (6, -5),
        "luoyang_luobang": (4, -4),
        "luoyang_xiangfang3": (4, -5),

        # 南街与府衙
        "luoyang_qingshi_nanjie_3": (0, 3),
        "luoyang_luoyang_chaguan": (-1, 3),
        "luoyang_zhuanghuaxiu_zhuang": (1, 3),
        "luoyang_qingshi_nanjie_2": (0, 4),
        "luoyang_minfang3": (-1, 4),
        "luoyang_fuya_damen": (1, 4),
        "luoyang_fuya_qianting": (2, 4),
        "luoyang_fuya_datang": (3, 4),
        "luoyang_fuya_houting": (4, 4),
        "luoyang_xiangfang2": (2, 3),
        "luoyang_shufang": (2, 5),
        "luoyang_pian_ting": (3, 3),
        "luoyang_juanzongshi": (3, 5),
        "luoyang_qingshi_nanjie_1": (0, 5),
        "luoyang_minfang4": (-1, 5),
        "luoyang_xiucai_jia": (1, 5),
        "luoyang_luoyang_nanchengmen": (0, 6),
    },
}


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--rooms", type=pathlib.Path, required=True)
    parser.add_argument("--fragment", type=pathlib.Path, required=True)
    return parser.parse_args()


def area_title(path: pathlib.Path) -> str:
    first = path.read_text(encoding="utf-8").splitlines()[0]
    return first.lstrip("# ").strip() or path.stem


def sign(value: float) -> int:
    return (value > 0) - (value < 0)


def unique_room_labels(rooms: list[dict]) -> dict[str, str]:
    totals = collections.Counter(room["name"] for room in rooms)
    seen: collections.Counter[str] = collections.Counter()
    labels = {}
    for room in rooms:
        name = room["name"]
        seen[name] += 1
        if totals[name] == 1:
            labels[room["id"]] = name
        else:
            index = seen[name]
            suffix = CIRCLED[index - 1] if index <= len(CIRCLED) else f"（{index}）"
            labels[room["id"]] = f"{name}{suffix}"
    return labels


def resolve_collisions(
    positions: dict[str, tuple[int, int]],
    parent: dict[str, str | None],
    depth: dict[str, int],
    children: dict[str, list[str]],
    degrees: dict[str, int],
) -> None:
    def subtree(root: str) -> set[str]:
        result, stack = set(), [root]
        while stack:
            node = stack.pop()
            if node in result:
                continue
            result.add(node)
            stack.extend(children.get(node, []))
        return result

    for _ in range(80):
        groups: dict[tuple[int, int], list[str]] = collections.defaultdict(list)
        for room_id, point in positions.items():
            groups[point].append(room_id)
        collisions = [ids for ids in groups.values() if len(ids) > 1]
        if not collisions:
            return
        changed = False
        for ids in collisions:
            ordered = sorted(ids, key=lambda item: (depth.get(item, 0), -degrees.get(item, 0), item))
            for room_id in ordered[1:]:
                branch = subtree(room_id)
                anchor = parent.get(room_id)
                if anchor and anchor in positions:
                    dx = sign(positions[room_id][0] - positions[anchor][0])
                    dy = sign(positions[room_id][1] - positions[anchor][1])
                else:
                    dx, dy = 1, 0
                if dx == 0 and dy == 0:
                    dx = 1
                outside = {point for rid, point in positions.items() if rid not in branch}
                moved = False
                for distance in range(1, 16):
                    delta = (dx * distance, dy * distance)
                    proposed = {
                        rid: (positions[rid][0] + delta[0], positions[rid][1] + delta[1])
                        for rid in branch
                    }
                    if len(set(proposed.values())) != len(proposed) or any(point in outside for point in proposed.values()):
                        continue
                    positions.update(proposed)
                    changed = moved = True
                    break
                if not moved:
                    for distance in range(1, 24):
                        proposed = {
                            rid: (positions[rid][0] + distance, positions[rid][1]) for rid in branch
                        }
                        if len(set(proposed.values())) == len(proposed) and not any(
                            point in outside for point in proposed.values()
                        ):
                            positions.update(proposed)
                            changed = True
                            break
        if not changed:
            return


def build_components(rooms_by_id: dict[str, dict], geometric_edges: list[dict]) -> list[dict]:
    adjacency: dict[str, list[tuple[str, int, int]]] = {room_id: [] for room_id in rooms_by_id}
    for edge in geometric_edges:
        u, v = edge["u"], edge["v"]
        dx, dy = edge["vector"]
        adjacency[u].append((v, dx, dy))
        adjacency[v].append((u, -dx, -dy))

    unseen = set(rooms_by_id)
    components = []
    while unseen:
        members = set()
        stack = [next(iter(unseen))]
        while stack:
            room_id = stack.pop()
            if room_id in members:
                continue
            members.add(room_id)
            unseen.discard(room_id)
            stack.extend(neighbor for neighbor, _, _ in adjacency[room_id] if neighbor not in members)

        anchor = max(members, key=lambda item: (len({n for n, _, _ in adjacency[item]}), item))
        positions = {anchor: (0, 0)}
        parent: dict[str, str | None] = {anchor: None}
        depth = {anchor: 0}
        queue = collections.deque([anchor])
        while queue:
            room_id = queue.popleft()
            x, y = positions[room_id]
            for neighbor, dx, dy in adjacency[room_id]:
                if neighbor not in members or neighbor in positions:
                    continue
                positions[neighbor] = (x + dx, y + dy)
                parent[neighbor] = room_id
                depth[neighbor] = depth[room_id] + 1
                queue.append(neighbor)

        children: dict[str, list[str]] = collections.defaultdict(list)
        for child, par in parent.items():
            if par is not None:
                children[par].append(child)
        degrees = {room_id: len({n for n, _, _ in adjacency[room_id]}) for room_id in members}
        resolve_collisions(positions, parent, depth, children, degrees)
        components.append({"members": members, "positions": positions})

    components.sort(key=lambda component: len(component["members"]), reverse=True)
    return components


def slope_label(directions: list[str]) -> str:
    labels = []
    for direction in directions:
        label = DIRECTION_LABELS.get(direction)
        if label and label not in labels:
            labels.append(label)
    return " / ".join(labels)


def target_focus(area: str, room_id: str) -> str:
    if area in MANUAL_KEYS:
        return room_id.removeprefix(f"{area}_")
    return room_id


def build_room_details(
    area_rooms: dict[str, list[dict]],
    all_room_areas: dict[str, str],
) -> dict[str, dict[str, dict]]:
    """Build planning-safe room metadata for the interactive atlas."""
    details: dict[str, dict[str, dict]] = {}
    for area, rooms in area_rooms.items():
        map_key = MANUAL_KEYS.get(area, area)
        labels = unique_room_labels(rooms)
        area_details: dict[str, dict] = {}
        for room in rooms:
            exits = []
            for direction, raw_target in room.get("exits", {}).items():
                if isinstance(raw_target, str):
                    target = raw_target
                    label = ""
                    visible = True
                else:
                    target = raw_target["to"]
                    label = raw_target.get("label", "")
                    visible = raw_target.get("visible", True)
                target_area = all_room_areas.get(target, "")
                exits.append({
                    "direction": direction,
                    "target": target,
                    "targetMap": MANUAL_KEYS.get(target_area, target_area),
                    "targetNode": target_focus(target_area, target) if target_area else "",
                    "label": label,
                    "visible": visible,
                })
            for special in room.get("special_exit", []):
                target = special["to"]
                target_area = all_room_areas.get(target, "")
                exits.append({
                    "direction": "",
                    "target": target,
                    "targetMap": MANUAL_KEYS.get(target_area, target_area),
                    "targetNode": target_focus(target_area, target) if target_area else "",
                    "label": special["label"],
                    "visible": special.get("visible", True),
                })
            node_id = target_focus(area, room["id"])
            area_details[node_id] = {
                "sourceId": room["id"],
                "name": room["name"],
                "displayName": labels[room["id"]],
                "desc": room.get("desc", ""),
                "indoor": room.get("indoor", False),
                "flags": room.get("flags", {}),
                "exits": exits,
            }
        details[map_key] = area_details
    return details


def build_area(
    area: str,
    title: str,
    rooms: list[dict],
    all_room_areas: dict[str, str],
    titles: dict[str, str],
) -> dict:
    rooms_by_id = {room["id"]: room for room in rooms}
    labels = unique_room_labels(rooms)

    edge_records: dict[tuple[str, str], dict] = {}
    portal_records: dict[tuple[str, str], dict] = {}
    external_records = []
    for room in rooms:
        source = room["id"]
        for direction, target in room.get("exits", {}).items():
            if target not in rooms_by_id:
                external_records.append({"source": source, "direction": direction, "target": target})
                continue
            key = tuple(sorted((source, target)))
            record = portal_records if direction in PORTAL_DIRECTIONS else edge_records
            if key not in record:
                record[key] = {
                    "u": source,
                    "v": target,
                    "vector": VECTORS.get(direction, (1, 0)),
                    "directions": [],
                }
            if direction not in record[key]["directions"]:
                record[key]["directions"].append(direction)

    geometric_edges = list(edge_records.values())
    portals = list(portal_records.values())
    components = build_components(rooms_by_id, geometric_edges)

    override = POSITION_OVERRIDES.get(area)
    if override:
        unknown = set(override) - set(rooms_by_id)
        if unknown:
            raise RuntimeError(f"{area} layout references unknown rooms: {sorted(unknown)}")
        main_members = components[0]["members"]
        missing = main_members - set(override)
        if missing:
            raise RuntimeError(f"{area} layout is missing connected rooms: {sorted(missing)}")
        if len(set(override.values())) != len(override):
            raise RuntimeError(f"{area} layout contains duplicate coordinates")
        components[0]["positions"] = {room_id: override[room_id] for room_id in main_members}

        for room in rooms:
            source = room["id"]
            if source not in override:
                continue
            sx, sy = override[source]
            for direction, target in room.get("exits", {}).items():
                if direction in PORTAL_DIRECTIONS or target not in override or direction not in VECTORS:
                    continue
                tx, ty = override[target]
                expected_x, expected_y = VECTORS[direction]
                actual_x, actual_y = sign(tx - sx), sign(ty - sy)
                if (actual_x, actual_y) != (sign(expected_x), sign(expected_y)):
                    raise RuntimeError(
                        f"{area} layout direction mismatch: {source} --{direction}--> {target}"
                    )

    component_index = {
        room_id: index for index, component in enumerate(components) for room_id in component["members"]
    }

    pair_by_room: dict[str, str] = {}
    for index, portal in enumerate(portals):
        pair = f"auto{index % 6 + 1}"
        pair_by_room[portal["u"]] = pair
        pair_by_room[portal["v"]] = pair

    external_by_component: dict[int, list[dict]] = collections.defaultdict(list)
    for index, record in enumerate(external_records):
        source = record["source"]
        direction = record["direction"]
        dx, dy = VECTORS.get(direction, (1, 0))
        component = components[component_index[source]]
        sx, sy = component["positions"][source]
        occupied = set(component["positions"].values())
        step = 1.35
        while True:
            point = (sx + dx * step, sy + dy * step)
            if all(abs(point[0] - ox) > 0.65 or abs(point[1] - oy) > 0.65 for ox, oy in occupied):
                break
            step += 1
        ext_id = f"__external_{index}_{source}"
        target_area = all_room_areas.get(record["target"])
        external_by_component[component_index[source]].append({
            "id": ext_id,
            "source": source,
            "direction": direction,
            "point": point,
            "target_area": target_area,
            "target_room": record["target"],
        })

    gx, gy, node_w, node_h = 148, 86, 108, 40
    absolute: dict[str, tuple[float, float]] = {}
    nodes = []
    frames = []
    component_bounds = []

    def bounds_for(index: int) -> tuple[float, float, float, float]:
        component = components[index]
        points = list(component["positions"].values()) + [
            item["point"] for item in external_by_component.get(index, [])
        ]
        xs = [point[0] for point in points]
        ys = [point[1] for point in points]
        return min(xs), min(ys), max(xs), max(ys)

    for index in range(len(components)):
        component_bounds.append(bounds_for(index))

    main_min_x, main_min_y, main_max_x, main_max_y = component_bounds[0]
    main_offset_x = 180 - main_min_x * gx
    main_offset_y = 170 - main_min_y * gy
    main_right = main_offset_x + main_max_x * gx + node_w / 2
    main_bottom = main_offset_y + main_max_y * gy + node_h / 2
    canvas_width = max(1500, math.ceil(main_right + 180))

    component_offsets = {0: (main_offset_x, main_offset_y)}
    row_x, row_y, row_height = 40, main_bottom + 120, 0
    for index in range(1, len(components)):
        min_x, min_y, max_x, max_y = component_bounds[index]
        frame_w = (max_x - min_x) * gx + node_w + 80
        frame_h = (max_y - min_y) * gy + node_h + 90
        if row_x + frame_w > canvas_width - 40 and row_x > 40:
            row_x = 40
            row_y += row_height + 28
            row_height = 0
        frame_x, frame_y = row_x, row_y
        offset_x = frame_x + 40 + node_w / 2 - min_x * gx
        offset_y = frame_y + 54 + node_h / 2 - min_y * gy
        component_offsets[index] = (offset_x, offset_y)
        representative = next(room["id"] for room in rooms if room["id"] in components[index]["members"])
        linked = any(
            component_index.get(portal["u"]) == index or component_index.get(portal["v"]) == index
            for portal in portals
        )
        frames.append({
            "x": round(frame_x, 2), "y": round(frame_y, 2),
            "w": round(frame_w, 2), "h": round(frame_h, 2),
            "title": f"独立区域：{labels[representative]}",
            "note": "通过同色圆点与其他区域相连" if linked else "当前数据中未与主区域直接连接",
        })
        row_x += frame_w + 28
        row_height = max(row_height, frame_h)
        canvas_width = max(canvas_width, math.ceil(row_x + 40))

    for index, component in enumerate(components):
        offset_x, offset_y = component_offsets[index]
        hidden = index > 0
        for room_id, (x, y) in component["positions"].items():
            px, py = offset_x + x * gx, offset_y + y * gy
            absolute[room_id] = (px, py)
            kinds = []
            if hidden:
                kinds.append("hidden")
            if room_id in pair_by_room:
                kinds.append("special")
            nodes.append({
                "id": room_id, "name": labels[room_id], "sub": "",
                "x": round(px, 2), "y": round(py, 2), "kind": " ".join(kinds),
                "pair": pair_by_room.get(room_id, ""), "target": "", "focus": "",
            })
        for external in external_by_component.get(index, []):
            x, y = external["point"]
            px, py = offset_x + x * gx, offset_y + y * gy
            absolute[external["id"]] = (px, py)
            target_area = external["target_area"]
            target_key = MANUAL_KEYS.get(target_area, target_area or "")
            target_title = titles.get(target_area, "未知区域") if target_area else "未知区域"
            nodes.append({
                "id": external["id"], "name": f"前往{target_title}",
                "sub": "点击切换地图" if target_key else "目标区域缺失",
                "x": round(px, 2), "y": round(py, 2),
                "kind": ("hidden " if hidden else "") + "external", "pair": "",
                "target": target_key,
                "focus": target_focus(target_area, external["target_room"]) if target_area else "",
            })

    edges = []
    for edge in geometric_edges:
        hidden = component_index[edge["u"]] > 0
        kinds = []
        if hidden:
            kinds.append("hidden")
        if any(direction in DIAGONALS for direction in edge["directions"]):
            kinds.append("diagonal")
        edges.append([edge["u"], edge["v"], slope_label(edge["directions"]), " ".join(kinds)])
    for index, records in external_by_component.items():
        for external in records:
            direction = external["direction"]
            kinds = ["external"]
            if index > 0:
                kinds.append("hidden")
            if direction in DIAGONALS:
                kinds.append("diagonal")
            edges.append([external["source"], external["id"], slope_label([direction]), " ".join(kinds)])

    bottom = main_bottom
    if frames:
        bottom = max(bottom, max(frame["y"] + frame["h"] for frame in frames))
    for node in nodes:
        bottom = max(bottom, node["y"] + node_h / 2)
    canvas_height = max(760, math.ceil(bottom + 50))
    canvas_width = max(1200, canvas_width)
    return {
        "name": title,
        "width": canvas_width,
        "height": canvas_height,
        "compass": [canvas_width - 100, 82],
        "startScroll": {"left": 0, "top": 0},
        "startFocus": "luoyang_shizijie" if area == "luoyang" else "",
        "nodes": nodes,
        "edges": edges,
        "desc": f"{title}房间连接关系图，共{len(rooms)}个房间。跨区域出口可点击切换地图。",
        "frames": frames,
    }


def main() -> None:
    args = parse_args()
    area_rooms: dict[str, list[dict]] = {}
    titles: dict[str, str] = {}
    all_room_areas: dict[str, str] = {}
    for path in sorted(args.rooms.glob("*.toml")):
        rooms = tomllib.load(path.open("rb")).get("room", [])
        area_rooms[path.stem] = rooms
        titles[path.stem] = area_title(path)
        for room in rooms:
            all_room_areas[room["id"]] = path.stem

    auto_areas = [area for area in PREFERRED_ORDER if area in area_rooms and area not in MANUAL_AREAS]
    auto_areas.extend(
        area for area in sorted(area_rooms) if area not in MANUAL_AREAS and area not in auto_areas
    )
    auto_maps = {
        area: build_area(area, titles[area], area_rooms[area], all_room_areas, titles)
        for area in auto_areas
    }
    room_details = build_room_details(area_rooms, all_room_areas)

    source = args.fragment.read_text(encoding="utf-8")
    payload = (
        "      // AUTO_MAPS_START\n"
        f"      const autoMaps = {json.dumps(auto_maps, ensure_ascii=False, separators=(',', ':'))};\n"
        f"      const autoMapOrder = {json.dumps(auto_areas, ensure_ascii=False, separators=(',', ':'))};\n"
        f"      const roomDetails = {json.dumps(room_details, ensure_ascii=False, separators=(',', ':'))};\n"
        "      // AUTO_MAPS_END"
    )
    pattern = re.compile(
        r"      // AUTO_MAPS_START\n.*?      // AUTO_MAPS_END",
        flags=re.DOTALL,
    )
    # Use a callback replacement so JSON escape sequences such as ``\n`` stay
    # literal JavaScript escapes instead of being interpreted by ``re.sub``.
    updated, replacements = pattern.subn(lambda _: payload, source)
    if replacements != 1:
        raise RuntimeError(f"Expected one AUTO_MAPS block, replaced {replacements}")
    args.fragment.write_text(updated, encoding="utf-8")
    print(f"Embedded {len(auto_maps)} generated areas; atlas now contains {len(auto_maps) + 3} maps.")


if __name__ == "__main__":
    main()
