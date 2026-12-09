# 图4 梵高书信与词语｜分类与 VSCF 风格档案

## 分类及依据

基础逻辑：编年型。02 表现类型：01 混合型；辅助时间轴型、地标型。

横向以 1873—1890 的年份组织信件和词语变化，调换年份会破坏书信活动与人生事件的先后；城市及类别为辅助维度。顶部城市节点是类别关系位置，不足以判定为按地理坐标绘制的地图。

## 证据限制

图例说明信件、字数、词类和城市的编码；节点位置是否具有地理比例、连线的统计口径及词语提取方法需原始资料。生平事件、原图作者与数据未经逐项核验。 本档依据用户提供的单张图片，作者、授权和迁移出图效果均待核。

## 中文 JSON

```json
{
  "schema_version": "1.0",
  "task_type": "visual_style_cloning",
  "locale": "zh-CN",
  "style_profile": {
    "id": "four-case-4",
    "version": 1,
    "name": "梵高书信与词语",
    "systems": {
      "style_identity": {
        "locked": [
          "浅蓝与浅灰绿背景的艺术史数据编辑风格。"
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "顶部冷蓝城市节点，年度圆以黄土色为主，词类用黄绿、深绿、灰和棕红分色。"
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "平面均匀显示，不推断真实光源。"
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "横向年份带分开上下区域：上方城市节点与弧线，下方按年份排列词语点列。"
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "节点尺度随数据变化，年份平行分列，图例置于左右。"
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "细蓝弧线、彩色圆点和竖柱结合可见绘画笔触肌理。"
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "数据线和圆点边界相对清晰，背景与说明文字较轻。"
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "城市名称、年份与图例可辨，圆内纹理柔和。"
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "上部有城市和大量交叉线，下部词类点列局部密集。"
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "圆形填充呈绘画笔触效果；真实材质与图像来源待核。"
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "年份、城市及词语类别是主体，绘画纹理作为主题表现。"
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "年份序列、彩色点列与较大城市节点构成视觉锚点。"
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "冷暖分区与蓝黄对比，细弧线连接稀疏城市与密集点列。"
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
    "id": "four-case-4",
    "version": 1,
    "name": "梵高书信与词语",
    "systems": {
      "style_identity": {
        "locked": [
          "Pale blue and grey-green art-history data editorial style."
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "Cool blue city nodes, ochre annual circles, and yellow-green, dark green, grey and brown-red term categories."
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "Flat even presentation without an inferred physical light source."
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "A horizontal year band divides upper city nodes and arcs from lower yearly term columns."
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "Node sizes vary with data; years form parallel columns with side legends."
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "Fine blue arcs, colored points and bars with visible painterly texture."
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "Data lines and circle boundaries stay relatively clear against softer background text."
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "City names, years and legends are legible with softened texture inside circles."
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "Upper city connections and lower term columns form distinct dense areas."
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "Circle fills suggest brushwork; actual material and image source are unconfirmed."
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "Years, cities and term categories are central; painterly texture supports the theme."
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "Year sequence, colored term columns and large city nodes anchor attention."
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "Contrast cool and warm regions, blue and ochre, and sparse nodes with dense term columns."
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

为{{主题}}制作信息图：浅蓝与浅灰绿背景的艺术史数据编辑风格。；顶部冷蓝城市节点，年度圆以黄土色为主，词类用黄绿、深绿、灰和棕红分色。；平面均匀显示，不推断真实光源。；横向年份带分开上下区域：上方城市节点与弧线，下方按年份排列词语点列。；节点尺度随数据变化，年份平行分列，图例置于左右。；细蓝弧线、彩色圆点和竖柱结合可见绘画笔触肌理。；数据线和圆点边界相对清晰，背景与说明文字较轻。；城市名称、年份与图例可辨，圆内纹理柔和。；上部有城市和大量交叉线，下部词类点列局部密集。；圆形填充呈绘画笔触效果；真实材质与图像来源待核。；年份、城市及词语类别是主体，绘画纹理作为主题表现。；年份序列、彩色点列与较大城市节点构成视觉锚点。；冷暖分区与蓝黄对比，细弧线连接稀疏城市与密集点列。。图形尺寸和关系按真实数据校准，保留图例与来源；不虚构数值或遮挡标签。

## 中文自然语言提示词

围绕{{主题}}设计数据编辑图。浅蓝与浅灰绿背景的艺术史数据编辑风格。 顶部冷蓝城市节点，年度圆以黄土色为主，词类用黄绿、深绿、灰和棕红分色。 平面均匀显示，不推断真实光源。 横向年份带分开上下区域：上方城市节点与弧线，下方按年份排列词语点列。 节点尺度随数据变化，年份平行分列，图例置于左右。 细蓝弧线、彩色圆点和竖柱结合可见绘画笔触肌理。 数据线和圆点边界相对清晰，背景与说明文字较轻。 城市名称、年份与图例可辨，圆内纹理柔和。 上部有城市和大量交叉线，下部词类点列局部密集。 圆形填充呈绘画笔触效果；真实材质与图像来源待核。 年份、城市及词语类别是主体，绘画纹理作为主题表现。 年份序列、彩色点列与较大城市节点构成视觉锚点。 冷暖分区与蓝黄对比，细弧线连接稀疏城市与密集点列。 在保留上述视觉关系的同时，按新主题数据重新计算编码，清晰标注单位、时间和来源。缺乏依据时不推断比例或填充数字。
