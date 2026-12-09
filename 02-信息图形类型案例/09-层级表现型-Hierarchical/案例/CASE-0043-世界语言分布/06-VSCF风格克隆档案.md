# 世界语言：分类与风格档案

主逻辑：编目型（语言类别组织）。辅助：层级包含（语言内细分国家）、地理区域；02主标签：层级表现型，辅助混合型、比较型。

粗黑线把整体分为语言类别，每种语言内部按国家或地区分块；去掉语言分类将破坏主要比较。世界地图及颜色解释地域，但主体不是地理坐标地图；国家是各语言的子项，形成嵌套包含。

## 来源与限制

画面署名 SCMP Graphic: Alberto Lucas López；作者身份及原始发布待核。标注的语言、国家母语人数和地区划分是图中历史资料，不作为现况。面积是否严格与人数成比例需原始数据核算。

## 图面观察

图示至少 7102 种语言、23 种超过 5000 万母语者的语言、总计 41 亿母语者；图中文字的统计时间及分母待核。底部还列学习人数与国家语言数量，不能混作母语人数。

## 中文 JSON

```json
{
  "schema_version": "1.0",
  "task_type": "visual_style_cloning",
  "locale": "zh-CN",
  "style_profile": {
    "id": "editorial-languages",
    "version": 1,
    "name": "世界语言",
    "systems": {
      "style_identity": {
        "locked": [
          "白底报刊式数据编辑插画，黑色文字与几何图形为主。"
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "低饱和区域分类色：米白、浅黄、珊瑚、淡蓝、薄荷绿与灰，按图例赋值。"
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "平面均匀照明，无明显投影与镜面光。"
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "大衬线标题在上，主圆形嵌套图居中占画面主体，右上地图，下方多组统计。"
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "主圆尺度远大于旁侧辅助图；语言区块与国家子块存在明显层级。"
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "大块几何填色、弧线分割、细线和严谨数字排版。"
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "外层语言边界以粗黑线强调，子区边界细灰线。"
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "大型标题与关键数字清楚；小区域保留标签和必要注释。"
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "主体数据密集，图表外围留白；小单元通过外置注释辅助。"
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "平面矢量式色块与细线，不推断具体印刷工艺。"
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "主体为抽象语言与国家嵌套单元；地图是辅助情境。"
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "第一焦点是大标题与主圆，次焦点是地图、图例和底部统计。"
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "粗黑边界对比细灰分割，数据密集主图对比留白及细线辅助图。"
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
    "id": "editorial-languages",
    "version": 1,
    "name": "世界语言",
    "systems": {
      "style_identity": {
        "locked": [
          "White editorial data graphic with black type and geometric forms."
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "Muted regional colors including ivory, pale yellow, coral, pale blue, mint and grey, tied to a legend."
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "Even flat presentation without prominent shadows."
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "Large serif heading above a dominant circular nested graphic, regional map at upper right, supporting charts below."
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "The primary circle dominates; language regions and country subregions have distinct scale."
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "Flat geometric fills, curved partitions, fine lines and disciplined numeric typography."
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "Thick black language boundaries contrast with thin grey subdivision lines."
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "Keep the title and key numbers legible, with labels and notes for small regions."
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "Dense central data with open margins and external notes for small cells."
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "Flat vector-like fills and fine lines; print process not established."
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "Abstract language and country regions form the subject, with a secondary geographic map."
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "Title and main circle lead, followed by map, legend and lower supporting charts."
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "Contrast thick black boundaries against fine grey lines and dense data against whitespace."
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

为{{主题}}制作信息图：白底报刊式数据编辑插画，黑色文字与几何图形为主。；低饱和区域分类色：米白、浅黄、珊瑚、淡蓝、薄荷绿与灰，按图例赋值。；平面均匀照明，无明显投影与镜面光。；大衬线标题在上，主圆形嵌套图居中占画面主体，右上地图，下方多组统计。；主圆尺度远大于旁侧辅助图；语言区块与国家子块存在明显层级。；大块几何填色、弧线分割、细线和严谨数字排版。；外层语言边界以粗黑线强调，子区边界细灰线。；大型标题与关键数字清楚；小区域保留标签和必要注释。；主体数据密集，图表外围留白；小单元通过外置注释辅助。；平面矢量式色块与细线，不推断具体印刷工艺。；主体为抽象语言与国家嵌套单元；地图是辅助情境。；第一焦点是大标题与主圆，次焦点是地图、图例和底部统计。；粗黑边界对比细灰分割，数据密集主图对比留白及细线辅助图。。图表必须依据真实数据计算，标明口径、单位、时间、图例与来源，避免遮挡与虚构。

## 自然语言提示词

以{{主题}}组织一张数据编辑图。白底报刊式数据编辑插画，黑色文字与几何图形为主。 低饱和区域分类色：米白、浅黄、珊瑚、淡蓝、薄荷绿与灰，按图例赋值。 平面均匀照明，无明显投影与镜面光。 大衬线标题在上，主圆形嵌套图居中占画面主体，右上地图，下方多组统计。 主圆尺度远大于旁侧辅助图；语言区块与国家子块存在明显层级。 大块几何填色、弧线分割、细线和严谨数字排版。 外层语言边界以粗黑线强调，子区边界细灰线。 大型标题与关键数字清楚；小区域保留标签和必要注释。 主体数据密集，图表外围留白；小单元通过外置注释辅助。 平面矢量式色块与细线，不推断具体印刷工艺。 主体为抽象语言与国家嵌套单元；地图是辅助情境。 第一焦点是大标题与主圆，次焦点是地图、图例和底部统计。 粗黑边界对比细灰分割，数据密集主图对比留白及细线辅助图。 视觉风格服从数据表达：字段、比例、图例、可读性均按新主题核对；缺少数据时留空，不生成未经证实的数值。

本档基于单张图片，主题迁移和出图效果尚未验证。
