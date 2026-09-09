"""Compatibility entry point for the full-reader checks."""
from pathlib import Path
import runpy
runpy.run_path(str(Path(__file__).with_name("check_full.py")),run_name="__main__")
