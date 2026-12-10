#!/usr/bin/env python3
"""Build this course with the site's shared industry-docs renderer."""
import pathlib
import runpy
import sys

sys.argv = [str(pathlib.Path(__file__).resolve().parent.parent / 'build.py'), 'php-java-spec-migration']
runpy.run_path(sys.argv[0], run_name='__main__')
