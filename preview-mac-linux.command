#!/bin/bash
# Double-click this file (or run it from a terminal) to preview the site
# locally with captions and everything else working correctly.
cd "$(dirname "$0")"
echo "Starting local preview at http://localhost:8000 ..."
echo "Press Ctrl+C in this window to stop the preview."
( sleep 1 && python3 -c "import webbrowser; webbrowser.open('http://localhost:8000')" ) &
python3 -m http.server 8000
