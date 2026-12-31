"""使用 Python 3.10+ 从 v0.30 交付快照重建数据表，先验算再写出。"""
from pathlib import Path
import csv
import hashlib
import re

out = Path(__file__).resolve().parent
snapshot = out.parent / "05-设计实施与交付/v0.30-七型同尺标注修订/交付文件"
files = {}


def load(name):
    path = snapshot / (name + ".csv")
    files[path.name] = hashlib.sha256(path.read_bytes().replace(b"\r\n", b"\n")).hexdigest()
    with path.open(encoding="utf-8-sig", newline="") as f:
        return list(csv.reader(f))[1:]


def put(name, header, body):
    with (out / (name + ".csv")).open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(header.split())
        w.writerows(body)


events, links, objects, uses, lengths, layout = [], [], [], [], [], []
dates = {}
sources = {}
for eid, side, level, date, kind, title, text, refs, urls, note, marks in load("记录与出处"):
    start, _, end = date.split()[0].partition("–")
    if end and end.count(".") == 1:
        end = start[:5] + end
    assert eid not in dates
    dates[eid] = start
    events.append([eid, side, level, start, end, "年月日"[start.count(".")], kind, title, text, note])
    for n, (sid, url) in enumerate(zip(refs.split(" / "), urls.split(" | "), strict=True), 1):
        assert sources.setdefault(sid, url) == url
        links.append([eid, n, sid, url])
    if marks:
        objects.extend([eid, obj] for obj in marks.split(" / "))

for eid, obj, unit, where, occasion, date, kind, text, refs, urls, note in load("使用实例与来源"):
    place = where if "未披露" not in where else ""
    env = where.partition("，")[0] if "，" in where else ""
    assert eid in dates and refs.split(" / ") == [x[2] for x in links if x[0] == eid]
    uses.append([eid, obj, unit, place, env, occasion, text, note])

with (snapshot / "年份型号矩阵.csv").open(encoding="utf-8-sig") as f:
    names = next(csv.reader(f))[3:11]
matrix = load("年份型号矩阵")
assert {r[0] for r in matrix} == {e for e in dates if int(dates[e][:4]) >= 2014}
assert sorted(objects) == sorted([r[0], n] for r in matrix for n, v in zip(names, r[3:11]) if v == "标记")
cells = []
for obj in names:
    for year in range(2014, 2027):
        hits = [e for e, n in objects if n == obj and dates[e][:4] == str(year)]
        cells.append([obj, year, int(bool(hits)), len(hits), " ".join(hits)])
art = next(snapshot.glob("*.html")).read_text(encoding="utf-8")
actual = re.findall(r'data-eids="([^"]*)"', art)
assert len(actual) == len(cells)
for ids, cell in zip(actual, cells):
    assert sorted("E"+e for e in ids.split()) == sorted(cell[-1].split()), cell

for obj, variant, value, origin, draw, ref in load("全长对照"):
    numbers = list(map(int, re.findall(r"\d+", value)))
    lo, hi = numbers[0], numbers[-1]
    assert (lo + hi) / 2 == int(draw)
    lengths.append([obj, variant, "估算区间" if lo != hi else "文献单值", lo, hi, origin, ref])

derived = []
for first, last in [("E11", "E13"), ("E22", "E25")]:
    def month(e):
        y, m = map(int, dates[e].split(".")[:2])
        return y * 12 + m
    delta = month(last) - month(first)
    derived.append(["月差", last, first, delta, delta, "月", "截至定型，按年月相减"])
limits = {v[0]: v[3:5] for v in lengths}
for left, right in [("QBZ-95", "QBZ-95-1"), ("QBZ-191", "QBZ-95"), ("QBZ-192", "QBZ-95")]:
    lo, hi = limits[left]
    bottom, top = limits[right]
    derived.append(["记录差", left, right, lo - top, hi - bottom, "毫米",
                    "跨来源，未确认同条件" if lo == hi else "随估算区间变化"])

for x, name in zip([170, 355, 549, 740, 949, 1151, 1362], sorted(limits, key=limits.get), strict=True):
    lo, hi = limits[name]
    mid = (lo + hi) / 2
    y = lambda mm: round(665 - mm * .43, 3)
    layout.append([name, x, 665, mid, y(mid), y(lo), y(hi)])

counts = [len(events), len(uses), len(matrix), len(cells), sum(r[2] for r in cells), len(layout)]
assert counts == [36, 11, 25, 104, 26, 7], counts
assert [r[3:5] for r in derived] == [[51, 51], [73, 73], [3, 3], [134, 204], [34, 104]]
registry = (out.parent / "02-原始资料/00-来源登记.md").read_text(encoding="utf-8-sig")
assert set(sources) <= set(re.findall(r"^\| (S\d+) \|", registry, re.M))
transforms = re.findall(r'class="rifle" data-mm="(\d+)" transform="translate\((\d+) (\d+)\) rotate\(-90\) scale\(([\d.]+)\)', art)
for (mm, x, y0, scale), row in zip(transforms, layout, strict=True):
    assert [int(x), int(y0), int(mm)] == row[1:4]
    assert abs(float(scale) * 2252 - int(mm) * .43) < 1e-6
assert len(links) == 46 and len(sources) == 28 and len(objects) == 33
put("输入快照", "文件 SHA256_LF", sorted(files.items()))
put("L1事件", "事件 位置 层级 起始 结束 精度 日期性质 标题 图文 限制", events)
put("L1事件来源", "事件 顺位 来源 URL", links)
put("L1矩阵对象", "事件 对象", objects)
put("L1使用实例", "事件 型号 单位 地点 环境 场合 图文 限制", uses)
put("L1全长", "型号 类型 口径 下界毫米 上界毫米 资料类型 定位", lengths)
put("派生统计表", "指标 被减项 减项 下界 上界 单位 解释", derived)
put("L2年份矩阵", "对象 年 有收录 关联数", [r[:4] for r in cells])
put("L3同尺定位", "型号 中心X 基线Y 图示毫米 图示顶Y 下界顶Y 上界顶Y", layout)
print("events, links, sources, urls, marks, cells:", len(events), len(links), len(sources),
      len(set(sources.values())), len(objects), len(cells))
