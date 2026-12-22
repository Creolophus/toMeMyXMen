# To Me, My X-Men

Quantumult X 与 Shadowrocket 的去广告规则目录。每个应用单独订阅，可独立停用。

目前提供导入测试和 duoer 测试数据重写，尚无正式去广告规则。导入测试只拦截 `http://example.com/ads/banner.js` 及其查询参数，不需要 HTTPS 解密。首次推送到公开仓库的 `main` 分支后，远程链接才可用。

| 资源 | Quantumult X | Shadowrocket |
| --- | --- | --- |
| 导入测试 | [一键导入](https://quantumult.app/x/open-app/add-resource?remote-resource=%7B%22rewrite_remote%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2FCreolophus%2FtoMeMyXMen%2Fmain%2FQuantumultX%2FExample.conf%2C%20tag%3D%E5%AF%BC%E5%85%A5%E6%B5%8B%E8%AF%95%2C%20update-interval%3D86400%2C%20opt-parser%3Dfalse%2C%20enabled%3Dtrue%22%5D%7D) · [原文件](https://raw.githubusercontent.com/Creolophus/toMeMyXMen/main/QuantumultX/Example.conf) | [模块地址](https://raw.githubusercontent.com/Creolophus/toMeMyXMen/main/Shadowrocket/Example.sgmodule) |
| duoer | [一键导入](https://quantumult.app/x/open-app/add-resource?remote-resource=%7B%22rewrite_remote%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2FCreolophus%2FtoMeMyXMen%2Fmain%2FQuantumultX%2Fduoer.conf%2C%20tag%3Dduoer%2C%20update-interval%3D86400%2C%20opt-parser%3Dfalse%2C%20enabled%3Dtrue%22%5D%7D) · [原文件](https://raw.githubusercontent.com/Creolophus/toMeMyXMen/main/QuantumultX/duoer.conf) | [模块地址](https://raw.githubusercontent.com/Creolophus/toMeMyXMen/main/Shadowrocket/duoer.sgmodule) |

## 在手机上安装

**QuanX** 点击「一键导入」并确认添加远程重写。默认启用，每 24 小时检查更新。若未跳转，可复制「原文件」链接，手动添加到重写资源。

**小火箭** 长按「模块地址」复制链接，在「配置 → 模块」中点「+」添加。也可以复制下方完整链接到 Safari 地址栏打开，确认安装测试模块。

```text
shadowrocket://install?module=https://raw.githubusercontent.com/Creolophus/toMeMyXMen/main/Shadowrocket/Example.sgmodule
```

安装后，在重写资源或模块列表中确认「导入测试」已启用。测试完成后可直接移除。浏览器可能自动升级到 HTTPS，这种请求不会命中测试规则。

### duoer 测试环境

仅在测试设备上启用。两端共用 [Scripts/duoer](Scripts/duoer/)，需要启用 HTTPS 解密并信任客户端证书。规则仅匹配 `ios-api-2.duoer.cn` 和 `goals-api.duoer.cn` 的指定接口，会修改能量、加成和学习进度请求。测试结束后停用该模块或重写资源。

小火箭安装链接

```text
shadowrocket://install?module=https://raw.githubusercontent.com/Creolophus/toMeMyXMen/main/Shadowrocket/duoer.sgmodule
```

## 维护规则

1. 复制 [QuanX 示例](QuantumultX/Example.conf) 和 [小火箭示例](Shadowrocket/Example.sgmodule)，用同一个英文文件名，分别保留原后缀。
2. 修改两份配置的名称和规则。需要 JavaScript 时，按应用放入 [Scripts](Scripts/)，使用 GitHub Raw 地址引用。
3. 在仓库根目录运行下面的命令，把第一行加入上表，把小火箭安装链接放在对应的安装说明里。将示例参数换成新文件名和显示名称。

```sh
python3 tools/import_links.py Example 导入测试
```

发布时同时提交两份配置、相关脚本和 README。已发布的文件尽量保持路径不变，避免旧订阅失效。
