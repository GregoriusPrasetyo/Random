#!/usr/bin/env python3

from yt_dlp import YoutubeDL

url = input("Please input video url: ")

ydl_opts = {
    'writesubtitles': True,       # Download manual subtitles
    'writeautomaticsub': True,  # Download auto-generated subtitles (optional)
    'subtitlesformat': 'srt', # specify subtitle format
    'subtitleslangs': ['en', 'id'], # List of language codes
    'skipdownload': True,         # Download only subtitles
    'output': '%(title)s.%(ext)s', # Output filename template
    'quiet':True,
    'no_warnings':True,

}

with YoutubeDL(ydl_opts) as ydl:
     ydl.download([url])
