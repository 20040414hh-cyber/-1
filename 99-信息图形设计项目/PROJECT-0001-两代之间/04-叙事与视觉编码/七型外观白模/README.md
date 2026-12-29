# 两代之间｜七型外观白模

PROJECT-0001 · 2026-12-29 · 阶段02 · 项目说明 v0.17 · 展示白模 v1

[项目说明](../../00-项目说明.md) · [照片登记](../../02-原始资料/01-九型图片登记.md) · [模型封面登记](../../02-原始资料/02-三维外观参考登记.md) · [七区外观](../../01-调研与内容分析/05-两型外观七区对照.md) · [画法参考](../../01-调研与内容分析/10-枪械插画参考.md)

![两代制式步枪外观白模总览](七型总览.png)

本次为信息图试排建立七件展示模型。95 系列四型，191 系列三型。03 式和 88 式继续作为关联对照，不并入两个家族。QBU-191 是辅助图版，主图仍为 QBZ-95 与 QBZ-191。项目仍在阶段02，本轮是图形试验。

## 取舍依据

七张展示照片与四张模型封面供观察，不同渠道不直接拼接。用户提供的 REF-01 只借用按主次组织视图的做法。所有形体以白色外观重新概括，未导入第三方几何、贴图或原照。

| 型号 | 试排分组 | 参考页 | 观察与限制 |
| --- | --- | --- | --- |
| QBZ-95 | 标准型 | [IMG-01](https://commons.wikimedia.org/wiki/File:QBZ95_automatic_rifle_20170902.jpg) · [VIS-01](https://sketchfab.com/3d-models/qbz-95-low-poly-64897225cfcd4d58955abae594b2919c) | 提把下保留长开口，弧形弹匣位于握把后方。侧面起伏按展照概括。 |
| QBZ-95-1 | 改进型 | [IMG-02](https://commons.wikimedia.org/wiki/File:QBZ-95-1_automatic_rifle_20220203.jpg) | 保留高提把与后置弹匣，前下方轮廓改为小护圈。背面按示意处理。 |
| QBZ-95B | 短型 | [IMG-03](https://commons.wikimedia.org/wiki/File:QBZ95B_short_assault_rifles_20170902.jpg) | 前部缩短，提把前缘与较粗的前端轮廓相接。展照为斜视，前部比例待复核。 |
| QBZ-95B-1 | 改进短型 | [IMG-04](https://commons.wikimedia.org/wiki/File:95B-1_short_assault_rifle_20220203.jpg) | 沿用展品文件题名，采用小护圈与短前部。完整型号名和侧面细节仍待展签复核。 |
| QBZ-191 | 标准型 | [IMG-07](https://commons.wikimedia.org/wiki/File:QBZ191zhuhai.jpg) · [VIS-02](https://sketchfab.com/3d-models/qbz-191-low-poly-ecea4d9c90a345c0b2c50a7850f65ffc) | 低平上缘、三角开口和前置弹匣。展照前端截断，整体轮廓结合模型封面判断。 |
| QBZ-192 | 短型 | [IMG-08](https://commons.wikimedia.org/wiki/File:QBZ-192_extended_stock.jpg) · [VIS-04](https://sketchfab.com/3d-models/qbz192-f8cf2f3cb82e482689b848ec5feefd3e) | 沿用三角开口，前段较短。照片仅用于观察轮廓，原帖授权仍待核。 |
| QBU-191 | 精准型 | [IMG-09](https://commons.wikimedia.org/wiki/File:QBU191_20250921.jpg) · [VIS-05](https://sketchfab.com/3d-models/qbu191-7b25638809db493eb65a88145d3b94cc) | 按展照表现长前部、瞄具和展开的支架。照片与模型封面的枪托有差异，此处选展照样式。 |

## 查看和复现

- 本地交付包《两代之间_七型白模.zip》包括 7 个 GLB、7 个 OBJ、14 张透明 PNG、可离线切换型号的查看页、双轴页首试排、总览和署名。优先打开七型白模.html。实时视图需支持 WebGL 与 DecompressionStream 的浏览器。
- 仓库保留[造型源文件](白模.cjs)、[使用和署名](使用与来源.txt)以及总览。用 Node.js 与 three@0.160.1，在装有这一依赖的目录中执行 `node 白模.cjs 新目录名` 可导出相同的 GLB 与 OBJ。程序要求使用尚未存在的目录，避免覆盖旧版本。预渲染图使用正交相机，侧视用于图版，斜视用于检查体积。
- 每个文件为一件合并展示网格。各模型独立归一化到相同画框，无统一实物标尺。未见的另一侧、厚度、表面起伏和附件均有简化，外形之间可能存在交叠。没有内部构造、实物尺寸、运动或装配关系。
- 7 个 GLB 通过 glTF Validator，错误与警告均为零。逐件核对浏览器载入与导出、两种视角的透明边界，并试排两款标准型。文件验证不代表实物外形验收。后续以同侧展照复核短型前部与精准型展品差异，补图像权利来源，保留历史资料补查项。
