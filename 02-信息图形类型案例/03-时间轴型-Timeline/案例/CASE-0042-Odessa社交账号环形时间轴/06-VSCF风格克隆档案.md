# Odessa 社交数据图：风格提取与分类

参考：用户提供的单张图片；原作者、原始发布地址、底层数据与授权待核。本档为单图推断，跨主题一致性和出图尚未验证。

## 分类及依据

主基础逻辑：编年型。环顶标识首帖，沿环的节点和粉丝里程碑按日期推进；若打乱顺序，六个月的增长历程便失去意义。形式标签：时间轴型、混合型；图表方式：环形时间轴与大小气泡、图例和底部摘要。照片/视频等类别是辅助维度，不构成主分类。层级、字母索引和地理关系未见主导证据。

## 观察与数据边界

图面可辨总关注者 7402、总帖数 213，底部另标 194 与 19，颜色大致对应照片和视频；具体口径需原数据确认。图例还列出 views 和 big features；这些标记是否与每个帖子一一对应、时间角度是否严格线性、面积还是直径映射点赞数，不能仅凭截图确认。图中数字是历史画面信息，不代表当前账号数据。

## 13 项控制与复用依据

- **style_identity**：白底编辑式信息可视化，精细圆点、细线与淡色照片结合，整体轻盈平面。
- **color_system**：白底与黑灰标题；薄荷绿表示照片、紫色表示视频、玫红表示 views、黄绿表示 big features；为类别提供图例。
- **lighting_system**：整体明亮均匀，非戏剧性光影；照片维持低对比、单色着色。
- **composition_system**：竖版：顶部粗体大标题与细副标题，上方两侧图例；中央大圆形时间轨迹，中心主体；底部横向摘要。
- **scale_system**：主圆环占中部大部分宽度；外围圆点多小少大，中心主体小于圆环，顶部标题醒目。
- **painting_language**：几何圆、微细虚线和简洁无衬线排版搭配低对比主体照片，无厚重笔触。
- **edge_hierarchy**：标题边缘锐利；圆形以清晰几何边界和低透明度叠合，照片软化且轮廓可辨。
- **finish_control**：重点数据图形与图例整洁清晰，主体照片以单色处理、保留识别所需细节。
- **information_density**：圆环上的节点局部密集但中间与四周留白充足；说明以短注释和引线连接局部节点。
- **material_system**：数字平面画面，半透明叠色与柔化单色照片；不假定纸张或印刷工艺。
- **subject_system**：中心使用与主题相关的可辨识小型主视觉；外围用统一圆形表达同类记录。
- **anchor_system**：标题先提示主题；圆环与中央主体形成视觉核心；里程碑和底部摘要作次级锚点。
- **tension_system**：深色大标题与浅色数据圆点、密集轨迹与宽白空间、少量大圆与大量小圆形成对比。

## 中文 JSON

```json
{
  "schema_version": "1.0",
  "task_type": "visual_style_cloning",
  "locale": "zh-CN",
  "style_profile": {
    "id": "radial-social-odessa",
    "version": 1,
    "name": "轻盈环形社交数据编辑风格",
    "systems": {
      "style_identity": {
        "locked": [
          "白底编辑式信息可视化，精细圆点、细线与淡色照片结合，整体轻盈平面。"
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "白底与黑灰标题；薄荷绿表示照片、紫色表示视频、玫红表示 views、黄绿表示 big features；为类别提供图例。"
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "整体明亮均匀，非戏剧性光影；照片维持低对比、单色着色。"
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "竖版：顶部粗体大标题与细副标题，上方两侧图例；中央大圆形时间轨迹，中心主体；底部横向摘要。"
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "主圆环占中部大部分宽度；外围圆点多小少大，中心主体小于圆环，顶部标题醒目。"
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "几何圆、微细虚线和简洁无衬线排版搭配低对比主体照片，无厚重笔触。"
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "标题边缘锐利；圆形以清晰几何边界和低透明度叠合，照片软化且轮廓可辨。"
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "重点数据图形与图例整洁清晰，主体照片以单色处理、保留识别所需细节。"
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "圆环上的节点局部密集但中间与四周留白充足；说明以短注释和引线连接局部节点。"
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "数字平面画面，半透明叠色与柔化单色照片；不假定纸张或印刷工艺。"
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "中心使用与主题相关的可辨识小型主视觉；外围用统一圆形表达同类记录。"
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "标题先提示主题；圆环与中央主体形成视觉核心；里程碑和底部摘要作次级锚点。"
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "深色大标题与浅色数据圆点、密集轨迹与宽白空间、少量大圆与大量小圆形成对比。"
        ],
        "adaptive": []
      }
    },
    "negative_prompt": [
      "避免深色背景和高饱和大面积填充",
      "避免透视三维、强阴影和厚重纹理",
      "避免省略图例、时间方向或让文字遮挡数据",
      "避免用未校准的圆面积或臆造数据"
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
    "id": "radial-social-odessa",
    "version": 1,
    "name": "Light radial social-data editorial",
    "systems": {
      "style_identity": {
        "locked": [
          "Bright editorial data visualization on white, combining fine circles, lines and tinted photography."
        ],
        "adaptive": []
      },
      "color_system": {
        "locked": [
          "White ground and dark title; mint for photos, purple for videos, pink for views, yellow-green for big features, with a legend."
        ],
        "adaptive": []
      },
      "lighting_system": {
        "locked": [
          "Even bright presentation without dramatic shadows; keep photos low contrast and monochromatically tinted."
        ],
        "adaptive": []
      },
      "composition_system": {
        "locked": [
          "Portrait layout: large bold title and thin subtitle, upper legends, central circular timeline around a subject, bottom horizontal summary."
        ],
        "adaptive": []
      },
      "scale_system": {
        "locked": [
          "The main ring occupies most of the central width; many small circles and a few large ones surround a smaller central subject."
        ],
        "adaptive": []
      },
      "painting_language": {
        "locked": [
          "Geometric circles, fine dotted lines and restrained sans-serif type with low-contrast subject photography."
        ],
        "adaptive": []
      },
      "edge_hierarchy": {
        "locked": [
          "Crisp title; precise translucent circular boundaries; softened but recognizable photo silhouette."
        ],
        "adaptive": []
      },
      "finish_control": {
        "locked": [
          "Keep information marks and legends clean; retain enough detail to recognize the tinted central subject."
        ],
        "adaptive": []
      },
      "information_density": {
        "locked": [
          "Locally dense marks on the ring with open center and margins; short annotations connect to selected nodes with fine leaders."
        ],
        "adaptive": []
      },
      "material_system": {
        "locked": [
          "Digital flat rendering with translucent overlaps and softly tinted photographs; do not assume a paper or print process."
        ],
        "adaptive": []
      },
      "subject_system": {
        "locked": [
          "Place a recognizable theme-related subject at the center; use consistent circles for records around it."
        ],
        "adaptive": []
      },
      "anchor_system": {
        "locked": [
          "Lead with the title, then the circular chart and center subject; milestones and bottom summary are secondary anchors."
        ],
        "adaptive": []
      },
      "tension_system": {
        "locked": [
          "Contrast dark large title with light marks, dense path with white space, and a few large circles with many small ones."
        ],
        "adaptive": []
      }
    },
    "negative_prompt": [
      "Avoid dark backgrounds and large areas of saturated color",
      "Avoid perspective 3D, strong shadows and heavy texture",
      "Do not omit legends or time direction or obscure data with text",
      "Do not use uncalibrated circle area or invent data"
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

以{{主题}}制作竖版白底编辑式信息图：顶部黑色粗体标题和细副标题，上方放图例；主体为由薄荷绿、紫、玫红和黄绿半透明圆点组成的环形时间轨迹，中心放与主题相关的浅色单色主体，细虚线和引线连接少量里程碑，底部横向排列摘要；保留大面积留白、轻微重叠、干净无衬线字体。数据类别与配色按主题调整并配清晰图例；核对时间方向和气泡面积，不生成虚构数字。避免深色背景、厚纹理、强阴影、三维透视及遮挡文字。

## 中文自然语言提示词

为{{主题}}建立一张竖版信息图。画面以白色为底，顶部用深色粗体标题与细副标题说明内容，中央以一圈疏密有节奏的半透明圆点承载按时间排列的数据；圆环中间放置经过浅色单色处理的主题形象。用薄荷绿作为主要数据色，紫色、玫红和黄绿用于区分辅助类别，通过图例解释颜色。用细虚线、细引线和短注释标出少数关键节点，底部汇集经过核实的摘要。保持圆环内外的宽白空间、几何标记的清晰边界和低对比照片质感。时间顺序、标记大小、图例和数据必须匹配真实资料；没有可靠数据时留空，不凭画面风格编造数字。

两版 JSON 对应同一风格 ID 和 13 项控制；无指定新主题时 theme 为 null，不包含主题适配分支。
