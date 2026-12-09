# 诺贝尔奖与学历：分类与风格档案

主逻辑：编年型（获奖年份与年龄变化），编目型为重要辅助；02主标签：混合型，时间轴型及比较型为辅助。

各学科散点按获奖年份与年龄布置，阅读任务包含随时间变化；若打乱年份，年龄趋势的先后失效。奖项类别并列分组、机构流向与城市摘要是重要辅助组织。其编目性也较强，主次为图面初判。

## 来源与限制

图中简介写 1901–1912，但坐标轴延伸至 2012；两者冲突，不能擅自判断哪一个正确。作者、原始数据、筛选范围及大学归属关系待核；相关个案陈述未逐条验证。

## 图面观察

图中说明每个点代表获奖者，以获奖年份和年龄定位，颜色区分奖项类别，空心圈标示女性；另有学历分布、大学连接和城市条形摘要。文本所指年份与坐标轴终点冲突。

## 中文 JSON

```json
{
  "schema_version": "1.0",
  "task_type": "visual_style_cloning",
  "locale": "zh-CN",
  "style_profile": {
    "id": "editorial-nobels",
    "version": 1,
    "name": "诺贝尔奖与学历",
    "systems": {
      "style_identity": {
        "locked": [
          "暖米色背景的数据新闻编辑风格，以斜向坐标和图文结合。"
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "多组柔和但可区分的红、蓝绿、绿色、黄、紫和橙，深色文字。"
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "平面均匀显示，无实景光线与明显阴影。"
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "左上标题与导读；大尺度斜向平行数据带横贯画面；右上连接带，底部补充条形和注释。"
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "主数据带占最大面积；标题和摘要作为次级区域，单个点远小于整个网格。"
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "透明散点、细网格、细线与宽窄变化的关联带并置。"
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "统计基线和分组边界较清楚，网格细淡，标注与点保持可辨。"
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "标题采用醒目的衬线字；数据点、标注和图例精细。"
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "密集点群沿平行轨道排列，四周预留说明空间。"
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "平面数据图形与暖色底，纸张质地和印刷工艺不能由截图确定。"
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "以抽象点线、分组色及图表为主体；不依赖写实人物。"
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "左上标题和大斜向图形成主要锚点，大学连接及底部注释为次级。"
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "密集斜向数据带与暖色留白对照，多色类别与黑色参照线对照。"
        ],
        "adaptive": []
      }
    },
    "negative_prompt": [
      "避免编造数据、漏掉图例、未核实比例关系",
      "避免过度纹理遮挡文字"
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
    "id": "editorial-nobels",
    "version": 1,
    "name": "诺贝尔奖与学历",
    "systems": {
      "style_identity": {
        "locked": [
          "Warm ivory editorial data journalism with diagonal coordinates and text."
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "Distinct muted red, teal, green, yellow, purple and orange categories with dark type."
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "Flat even presentation with no depicted scene lighting."
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "Upper-left title and guide, dominant diagonal parallel data bands, upper-right connections, lower summaries and notes."
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "The data bands dominate; title and summaries are secondary and individual points are small."
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "Combine translucent points, fine grids, thin lines and variable-width connection bands."
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "Strong baselines and group boundaries with subtle grids and legible marks."
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "Prominent serif headline with detailed labels, points and legends."
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "Dense points follow parallel lanes with surrounding space for explanations."
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "Flat data graphics on a warm ground; physical print process is unconfirmed."
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "Abstract points, lines and categorical colors are the subject rather than realistic portraits."
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "Upper-left title and diagonal plot lead, followed by institutional connections and notes."
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "Contrast dense diagonal bands with open warm space and categorical colors with black reference lines."
        ],
        "adaptive": []
      }
    },
    "negative_prompt": [
      "Do not invent data, omit legends or use unverified scale relationships",
      "Avoid heavy texture that obscures text"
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

为{{主题}}制作信息图：暖米色背景的数据新闻编辑风格，以斜向坐标和图文结合。；多组柔和但可区分的红、蓝绿、绿色、黄、紫和橙，深色文字。；平面均匀显示，无实景光线与明显阴影。；左上标题与导读；大尺度斜向平行数据带横贯画面；右上连接带，底部补充条形和注释。；主数据带占最大面积；标题和摘要作为次级区域，单个点远小于整个网格。；透明散点、细网格、细线与宽窄变化的关联带并置。；统计基线和分组边界较清楚，网格细淡，标注与点保持可辨。；标题采用醒目的衬线字；数据点、标注和图例精细。；密集点群沿平行轨道排列，四周预留说明空间。；平面数据图形与暖色底，纸张质地和印刷工艺不能由截图确定。；以抽象点线、分组色及图表为主体；不依赖写实人物。；左上标题和大斜向图形成主要锚点，大学连接及底部注释为次级。；密集斜向数据带与暖色留白对照，多色类别与黑色参照线对照。。图表必须依据真实数据计算，标明口径、单位、时间、图例与来源，避免遮挡与虚构。

## 自然语言提示词

以{{主题}}组织一张数据编辑图。暖米色背景的数据新闻编辑风格，以斜向坐标和图文结合。 多组柔和但可区分的红、蓝绿、绿色、黄、紫和橙，深色文字。 平面均匀显示，无实景光线与明显阴影。 左上标题与导读；大尺度斜向平行数据带横贯画面；右上连接带，底部补充条形和注释。 主数据带占最大面积；标题和摘要作为次级区域，单个点远小于整个网格。 透明散点、细网格、细线与宽窄变化的关联带并置。 统计基线和分组边界较清楚，网格细淡，标注与点保持可辨。 标题采用醒目的衬线字；数据点、标注和图例精细。 密集点群沿平行轨道排列，四周预留说明空间。 平面数据图形与暖色底，纸张质地和印刷工艺不能由截图确定。 以抽象点线、分组色及图表为主体；不依赖写实人物。 左上标题和大斜向图形成主要锚点，大学连接及底部注释为次级。 密集斜向数据带与暖色留白对照，多色类别与黑色参照线对照。 视觉风格服从数据表达：字段、比例、图例、可读性均按新主题核对；缺少数据时留空，不生成未经证实的数值。

本档基于单张图片，主题迁移和出图效果尚未验证。
