# 图3 小说中的食物｜分类与 VSCF 风格档案

## 分类及依据

基础逻辑：编目型（初判；辅助按出版年排序）。02 表现类型：01 混合型；辅助文字列表型、时间轴型。

作品以每本小说为单元比较其食物与营养属性，按书名、作者及食物类别建立条目；出版年份从早到晚排列提供辅助顺序，但主要阅读任务不是同一过程的连续变化。若重排作品，逐本食物记录仍成立。

## 证据限制

图称收集 49 部小说、食物类别、营养与热量；书目来源和食物口径未逐项核对。能量为每 100 克，不能直接当作实际份量；图底合计、血糖负荷线条的计算方法需原表确认。 本档依据用户提供的单张图片，作者、授权和迁移出图效果均待核。

## 中文 JSON

```json
{
  "schema_version": "1.0",
  "task_type": "visual_style_cloning",
  "locale": "zh-CN",
  "style_profile": {
    "id": "four-case-3",
    "version": 1,
    "name": "小说中的食物",
    "systems": {
      "style_identity": {
        "locked": [
          "浅灰白底的文学与食物编辑式信息图。"
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "蓝、酒红、橙、黄和深绿作类别编码，食物插画沿用柔和色调。"
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "平面均匀显示，无统一实景光照。"
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "顶部左侧为图例，画面以多行等宽书目小单元阵列展开。"
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "各书目单元尺度统一，小型插画位于文字和符号组合之上。"
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "手绘感食物插画与圆、菱形、虚线弧线和细字结合。"
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "插画轮廓较细；符号边缘清晰，弧线为细虚线。"
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "食物插画概括可识别，数据符号和图例精确对齐。"
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "整体条目密集，小单元间留有规律空白。"
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "图面呈现彩色插画与平面数据符号；真实手绘或印刷媒介待核。"
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "每个单元由食物、作者书名、年份和相应数据符号组成。"
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "图例和首排插画引导入图，书目标题与符号为次级锚点。"
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "具象食物插画与抽象几何编码对照，重复模块与内容差异并存。"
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
    "id": "four-case-3",
    "version": 1,
    "name": "小说中的食物",
    "systems": {
      "style_identity": {
        "locked": [
          "Light grey-white literary food infographic in an editorial style."
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "Blue, burgundy, orange, yellow and dark green encode categories with muted food illustrations."
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "Even flat presentation without a consistent depicted scene light."
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "Legend at upper left, followed by an aligned multirow array of book units."
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "Equal-sized units, with small illustrations above text and symbols."
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "Food illustrations combine with circles, diamonds, dotted arcs and fine typography."
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "Fine illustration outlines, crisp symbols and dotted arcs."
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "Recognizable simplified food images with carefully aligned marks and legends."
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "Many units with consistent whitespace between them."
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "Colored illustration and flat data marks; physical medium unconfirmed."
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "Each unit combines food, author, title, year and associated data symbols."
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "Legend and top-row illustrations lead; book labels and data marks follow."
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "Contrast representational food images with abstract marks and repeated units with varied content."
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

为{{主题}}制作信息图：浅灰白底的文学与食物编辑式信息图。；蓝、酒红、橙、黄和深绿作类别编码，食物插画沿用柔和色调。；平面均匀显示，无统一实景光照。；顶部左侧为图例，画面以多行等宽书目小单元阵列展开。；各书目单元尺度统一，小型插画位于文字和符号组合之上。；手绘感食物插画与圆、菱形、虚线弧线和细字结合。；插画轮廓较细；符号边缘清晰，弧线为细虚线。；食物插画概括可识别，数据符号和图例精确对齐。；整体条目密集，小单元间留有规律空白。；图面呈现彩色插画与平面数据符号；真实手绘或印刷媒介待核。；每个单元由食物、作者书名、年份和相应数据符号组成。；图例和首排插画引导入图，书目标题与符号为次级锚点。；具象食物插画与抽象几何编码对照，重复模块与内容差异并存。。图形尺寸和关系按真实数据校准，保留图例与来源；不虚构数值或遮挡标签。

## 中文自然语言提示词

围绕{{主题}}设计数据编辑图。浅灰白底的文学与食物编辑式信息图。 蓝、酒红、橙、黄和深绿作类别编码，食物插画沿用柔和色调。 平面均匀显示，无统一实景光照。 顶部左侧为图例，画面以多行等宽书目小单元阵列展开。 各书目单元尺度统一，小型插画位于文字和符号组合之上。 手绘感食物插画与圆、菱形、虚线弧线和细字结合。 插画轮廓较细；符号边缘清晰，弧线为细虚线。 食物插画概括可识别，数据符号和图例精确对齐。 整体条目密集，小单元间留有规律空白。 图面呈现彩色插画与平面数据符号；真实手绘或印刷媒介待核。 每个单元由食物、作者书名、年份和相应数据符号组成。 图例和首排插画引导入图，书目标题与符号为次级锚点。 具象食物插画与抽象几何编码对照，重复模块与内容差异并存。 在保留上述视觉关系的同时，按新主题数据重新计算编码，清晰标注单位、时间和来源。缺乏依据时不推断比例或填充数字。
