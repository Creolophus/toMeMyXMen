"""Print a Markdown subscription row and a copyable Shadowrocket URL."""
import argparse
import json
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
RAW = "https://raw.githubusercontent.com/Creolophus/toMeMyXMen/main/"

parser = argparse.ArgumentParser(description="为已有的两份配置生成 GitHub README 导入链接")
parser.add_argument("name", help="两份配置共用的英文文件名，不含后缀")
parser.add_argument("title", help="显示名称")
args = parser.parse_args()
if not args.name.isascii() or not args.name.replace("-", "").replace("_", "").isalnum():
    parser.error("文件名请使用英文字母、数字、连字符或下划线")
if not args.title.strip() or any(c in args.title for c in ",|\r\n"):
    parser.error("名称不能为空或包含英文逗号、竖线、换行")


def resource(folder, suffix):
    path = Path(folder) / (args.name + suffix)
    if not (ROOT / path).is_file():
        parser.error(f"找不到 {path}")
    return RAW + path.as_posix()


qx = resource("QuantumultX", ".conf")
sr = resource("Shadowrocket", ".sgmodule")
entry = f"{qx}, tag={args.title}, update-interval=86400, opt-parser=false, enabled=true"
payload = json.dumps({"rewrite_remote": [entry]}, ensure_ascii=False, separators=(",", ":"))
install = "https://quantumult.app/x/open-app/add-resource?remote-resource=" + quote(payload, safe="")
print(f"| {args.title} | [一键导入]({install}) · [原文件]({qx}) | [模块地址]({sr}) |")
print()
print("```text")
print("shadowrocket://install?module=" + sr)
print("```")
