# To Me, My X-Men

Quantumult X 与 Shadowrocket 的去广告规则目录。每个应用单独订阅，可独立停用。

目前提供多邻国去广告、导入测试和 duoer 测试数据重写。导入测试只拦截 `http://example.com/ads/banner.js` 及其查询参数，不需要 HTTPS 解密。首次推送到公开仓库的 `main` 分支后，远程链接才可用。

| 资源 | Quantumult X | Shadowrocket |
| --- | --- | --- |
| 多邻国去广告 | [一键导入](https://quantumult.app/x/open-app/add-resource?remote-resource=%7B%22rewrite_remote%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2FCreolophus%2FtoMeMyXMen%2Fmain%2FQuantumultX%2FDuolingo_adblock.conf%2C%20tag%3D%E5%A4%9A%E9%82%BB%E5%9B%BD%E5%8E%BB%E5%B9%BF%E5%91%8A%40Creo%2C%20update-interval%3D86400%2C%20opt-parser%3Dfalse%2C%20enabled%3Dtrue%22%5D%7D) · [原文件](https://raw.githubusercontent.com/Creolophus/toMeMyXMen/main/QuantumultX/Duolingo_adblock.conf) | [模块地址](https://raw.githubusercontent.com/Creolophus/toMeMyXMen/main/Shadowrocket/Duolingo_adblock.sgmodule) |
| duoer | [一键导入](https://quantumult.app/x/open-app/add-resource?remote-resource=%7B%22rewrite_remote%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2FCreolophus%2FtoMeMyXMen%2Fmain%2FQuantumultX%2Fduoer.conf%2C%20tag%3Dduoer@Creo%2C%20update-interval%3D86400%2C%20opt-parser%3Dfalse%2C%20enabled%3Dtrue%22%5D%7D) · [原文件](https://raw.githubusercontent.com/Creolophus/toMeMyXMen/main/QuantumultX/duoer.conf) | [模块地址](https://raw.githubusercontent.com/Creolophus/toMeMyXMen/main/Shadowrocket/duoer.sgmodule) |

## 在手机上安装

**QuanX** 点击「一键导入」并确认添加远程重写。默认启用，每 24 小时检查更新。若未跳转，可复制「原文件」链接，手动添加到重写资源。

**小火箭** 长按「模块地址」复制链接，在「配置 → 模块」中点「+」添加。

### 多邻国去广告

仅拦截插屏视频和两个推广接口，可独立启用。两端均需开启 HTTPS 解密并信任对应证书。小火箭也可在 Safari 打开以下安装链接。

```text
shadowrocket://install?module=https://raw.githubusercontent.com/Creolophus/toMeMyXMen/main/Shadowrocket/Duolingo_adblock.sgmodule
```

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
