# 中国历代皇帝历史年鉴

编年为主，编目辅助。主类 03 时间轴型，副标签 15 编年编目复合型。在位时长和政权更替组织条带。按朝代和皇帝可查任期与疆域变化，构成辅助编目。

黄色阶梯条让连续、并立以及形态变化可见，细密网格削弱人名可读性。

优先修改。增加分段年份导航，简化次网格，给条带宽度与长度分别配读图示例。

[作品出处](https://www.informationisbeautifulawards.com/showcase/5553-historical-almanac-of-chinese-emperors)。作品参赛说明。分行起点需按图例和朝代分别判读。

## 中文 JSON

```json
{
  "schema_version": "1.0",
  "task_type": "visual_style_cloning",
  "locale": "zh-CN",
  "style_profile": {
    "systems": {
      "style_identity": {
        "locked": [
          "编年长卷"
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "近白黑字正黄"
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "无场景照明"
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "纵向多行分段"
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "长短及宽度按图例"
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "阶梯色带与刻度"
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "细灰格与硬黄边"
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "克制排印"
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "细注密集留阅读入口"
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "平面纸白"
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "换成有时长与第二指标的资料"
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "政权名和区间起点"
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "长条与短条形成节奏"
        ],
        "adaptive": []
      }
    }
  },
  "theme": null
}
```

## English JSON

```json
{
  "schema_version": "1.0",
  "task_type": "visual_style_cloning",
  "locale": "en-US",
  "style_profile": {
    "systems": {
      "style_identity": {
        "locked": [
          "Chronological scroll"
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "Near-white black and clear yellow"
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "Flat lighting"
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "Stacked timeline segments"
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "Length and width follow legend"
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "Stepped bands and ticks"
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "Fine gray grid and hard yellow edges"
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "Restrained typesetting"
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "Dense notes with clear entry points"
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "Plain off-white"
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "Adapt to durations and a second measure"
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "Regime names and interval starts"
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "Rhythm from long and short bands"
        ],
        "adaptive": []
      }
    }
  },
  "theme": null
}
```

## 中文简易提示词

以【主题】制作信息图。近白底；明黄阶梯条带；细灰竖格；黑色政权名；右上标题与双单位图例。只用已核实资料。

## 中文自然语言提示词

请将【主题】转化为可阅读的信息图。近白底；明黄阶梯条带；细灰竖格；黑色政权名；右上标题与双单位图例。先确立主阅读任务，再配置标签、图例、引线和来源。采用经核实的数据，给缩小后的文字保留足够对比与字号。增加分段年份导航，简化次网格，给条带宽度与长度分别配读图示例。

风格规则依据图面提取，尚未验证生成效果。
