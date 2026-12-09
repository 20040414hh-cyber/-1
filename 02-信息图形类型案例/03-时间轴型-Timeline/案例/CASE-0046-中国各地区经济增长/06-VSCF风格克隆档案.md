# 图2 中国各地区经济增长｜分类与 VSCF 风格档案

## 分类及依据

基础逻辑：编年型。02 表现类型：03 时间轴型；辅助比较型、混合型。

每个省份的三角序列按 1996 至 2015 推进，时间改变会破坏增长演变与跨年比较。省份和八个经济区域用于分组比较；地图提供地理归属而非主图空间坐标。

## 证据限制

图示为特定历史时期数据；部分 2015 年香港数据按图注为预测，不能当作当年最终值或当前数据。原始统计口径与逐点数值未核验。 本档依据用户提供的单张图片，作者、授权和迁移出图效果均待核。

## 中文 JSON

```json
{
  "schema_version": "1.0",
  "task_type": "visual_style_cloning",
  "locale": "zh-CN",
  "style_profile": {
    "id": "four-case-2",
    "version": 1,
    "name": "中国各地区经济增长",
    "systems": {
      "style_identity": {
        "locked": [
          "白底经济数据新闻，采用连续三角序列。"
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "低饱和黄、橙、绿、蓝、棕和灰对应地区，黑色强调特定最低值。"
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "平面均匀，无明显立体光影。"
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "左上标题、地图和图例；大区域内多条向右上延伸的平行三角轨道。"
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "轨道数量多而细；标题和地图较小，整体纵向长幅。"
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "用尖三角、细灰辅助线、数字和曲线标注构成轨道。"
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "三角边缘清晰；细辅助线较浅，黑色强调点醒目。"
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "图形和标签细密，重要年份与重点节点更突出。"
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "主图高密度多轨并列，周边留白用于图例和说明。"
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "平面色块与细线，无法确认具体印刷媒介。"
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "地区年份与增长率为主体，地图仅辅助分组。"
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "左上标题和密集上升轨迹为主，地图与黑色标记为辅。"
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "大量彩色细轨迹与白底对照，黑色局部标记突显差异。"
        ],
        "adaptive": []
      }
    },
    "negative_prompt": [
      "避免捏造数据、漏掉图例或改变数据比例",
      "避免遮挡标签、使用未证实的空间关系"
    ]
  },
  "theme": null,
  "adaptation": [],
  "format": {
    "aspect_ratio": null,
    "output_type": "single_image"
  }
}
```

## English JSON

```json
{
  "schema_version": "1.0",
  "task_type": "visual_style_cloning",
  "locale": "en",
  "style_profile": {
    "id": "four-case-2",
    "version": 1,
    "name": "中国各地区经济增长",
    "systems": {
      "style_identity": {
        "locked": [
          "White editorial economic visualization built from sequential triangles."
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "Muted yellow, orange, green, blue, brown and grey encode regions; black highlights selected lows."
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "Flat even rendering without prominent depth or scene lighting."
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "Title, map and legend at upper left; many parallel triangular tracks rise across the page."
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "Numerous fine tracks dominate a tall format; title and map are smaller."
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "Pointed triangles, fine grey guides, labels and curved annotations."
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "Crisp triangle boundaries, light guides and distinct black highlights."
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "Fine marks and labels with selected years and points emphasized."
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "Dense parallel tracks with open margins for explanations."
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "Flat color and fine lines; physical print medium unconfirmed."
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "Regional years and growth rates are central; map supports grouping."
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "Title and rising tracks lead, followed by map and black highlights."
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "Many colored tracks contrast against white; black marks distinguish selected values."
        ],
        "adaptive": []
      }
    },
    "negative_prompt": [
      "Do not invent data, omit legends or alter calibrated scales",
      "Avoid obscured labels or unsupported spatial relationships"
    ]
  },
  "theme": null,
  "adaptation": [],
  "format": {
    "aspect_ratio": null,
    "output_type": "single_image"
  }
}
```

## 中文简易提示词

为{{主题}}制作信息图：白底经济数据新闻，采用连续三角序列。；低饱和黄、橙、绿、蓝、棕和灰对应地区，黑色强调特定最低值。；平面均匀，无明显立体光影。；左上标题、地图和图例；大区域内多条向右上延伸的平行三角轨道。；轨道数量多而细；标题和地图较小，整体纵向长幅。；用尖三角、细灰辅助线、数字和曲线标注构成轨道。；三角边缘清晰；细辅助线较浅，黑色强调点醒目。；图形和标签细密，重要年份与重点节点更突出。；主图高密度多轨并列，周边留白用于图例和说明。；平面色块与细线，无法确认具体印刷媒介。；地区年份与增长率为主体，地图仅辅助分组。；左上标题和密集上升轨迹为主，地图与黑色标记为辅。；大量彩色细轨迹与白底对照，黑色局部标记突显差异。。图形尺寸和关系按真实数据校准，保留图例与来源；不虚构数值或遮挡标签。

## 中文自然语言提示词

围绕{{主题}}设计数据编辑图。白底经济数据新闻，采用连续三角序列。 低饱和黄、橙、绿、蓝、棕和灰对应地区，黑色强调特定最低值。 平面均匀，无明显立体光影。 左上标题、地图和图例；大区域内多条向右上延伸的平行三角轨道。 轨道数量多而细；标题和地图较小，整体纵向长幅。 用尖三角、细灰辅助线、数字和曲线标注构成轨道。 三角边缘清晰；细辅助线较浅，黑色强调点醒目。 图形和标签细密，重要年份与重点节点更突出。 主图高密度多轨并列，周边留白用于图例和说明。 平面色块与细线，无法确认具体印刷媒介。 地区年份与增长率为主体，地图仅辅助分组。 左上标题和密集上升轨迹为主，地图与黑色标记为辅。 大量彩色细轨迹与白底对照，黑色局部标记突显差异。 在保留上述视觉关系的同时，按新主题数据重新计算编码，清晰标注单位、时间和来源。缺乏依据时不推断比例或填充数字。
