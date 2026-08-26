# 外观随机器 Pro — AppearanceRemixerPro

一个 InDesign UXP Demo：从当前选中的“源对象”读取可复用的外观属性，然后批量应用到另外多个选区对象；同时支持对源对象的外观进行随机化，再把随机结果复用到目标对象。

## 核心交互

1. **读取当前外观**：选择一个对象作为源对象，点击“读取外观”。
2. **复用到目标**：保持源对象之外的多个对象处于选中状态，点击“应用到选区”。
3. **随机改变**：点击“Remix”随机改变源对象的常用外观参数，并立即显示变化摘要。
4. **Remix + 应用**：随机生成一套外观后，直接应用到当前多选对象。
5. **安全策略**：只写入 Demo 明确支持的外观字段；不改变对象的位置、尺寸、内容或层级。

## 支持的外观字段

- fillColor
- fillTint
- strokeColor
- strokeWeight
- strokeTint
- fillTransparency
- strokeTransparency
- blendMode（如果当前对象/API 支持）

> InDesign 对不同 pageItem 类型暴露的属性并不完全一致，因此 Demo 会逐字段检测并跳过不支持的属性，而不是因为一个字段失败而终止整个批处理。

## 插件命名

`ARR-094_外观随机器Pro-AppearanceRemixerPro`

`plugin id com.hehao.094.appearanceremixerpro / panel.094`
