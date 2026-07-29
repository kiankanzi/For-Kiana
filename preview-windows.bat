@echo off
REM Double-click this file to preview the site locally with captions
REM and everything else working correctly.
cd /d "%~dp0"
echo Starting local preview at http://localhost:8000 ...
echo Press Ctrl+C in this window to stop the preview.
start http://localhost:8000
python -m http.server 8000
