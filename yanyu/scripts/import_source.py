"""Reproducible import of read-only local APK extraction; never contacts the game."""
from pathlib import Path
import argparse
import os
import subprocess

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--extraction', type=Path, default=Path('/Users/woosssoow/Documents/ChatGPT/MT 项目/output'))
args = parser.parse_args()
base = args.extraction / 'whale64_bytecode_lj'
files = sorted((base/'src/app/story').rglob('*.lua.luac'))
files += [base/f'src/app/excel/{n}.lua.luac' for n in ['char_data', 'item', 'map', 'task_branch']]
dest=ROOT/'source'
dest.mkdir(exist_ok=True)
(dest/'manifest.txt').write_text('\n'.join(map(str,files))+'\n',encoding='utf-8')
env=os.environ.copy()
env['LUA_PATH']=str(args.extraction/'tools/LuaJIT/src/?.lua')+';;'
subprocess.run([str(args.extraction/'tools/LuaJIT/src/luajit'),str(ROOT/'scripts/decode_tables.lua'),str(dest/'manifest.txt'),str(dest/'tables.jsonl'),str(dest/'rejected.txt')],env=env,check=True)
