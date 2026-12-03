#!/usr/bin/env python3   

import os
from yt_dlp import YoutubeDL

def download_single_mp3(video_url, output_dir):
    ydl_opts = {
        'format': 'bestaudio/best',
        'outtmpl': os.path.join(output_dir, '%(title)s.%(ext)s'),
        'postprocessors': [{
            'key': 'FFmpegExtractAudio',
            'preferredcodec': 'mp3',
            'preferredquality': '320',
        }],
        'quiet': True,
        'no_warnings': True,

    }
    try:
        with YoutubeDL(ydl_opts) as ydl:
            print(f"Downloading: {video_url}")
            ydl.download([video_url])
            print(f"Finished: {video_url}\n")
    except Exception as e:
        print(f"Error: {video_url} - {e}\n")

def download_mp4(video_url, output_dir):
    ydl_opts = {
        'format': 'bestvideo+bestaudio/best',
        'merge_output_format': 'mp4',
        'outtmpl': os.path.join(output_dir, '%(title)s.%(ext)s'),
        'quiet': True,
        'no_warnings': True,
        

    }
    try:
        with YoutubeDL(ydl_opts) as ydl:
            print(f"Downloading: {video_url}")
            ydl.download([video_url])
            print(f"Finished: {video_url}\n")
    except Exception as e:
        print(f"Error: {video_url} - {e}\n")


def main():
    print(""" \n\n  
db    db d888888b        d88888b d8888b. d88888b d88888b 
`8b  d8' `~~88~~'        88'     88  `8D 88'     88'     
 `8bd8'     88           88ooo   88oobY' 88ooooo 88ooooo 
   88       88    C8888D 88~~~   88`8b   88~~~~~ 88~~~~~ 
   88       88           88      88 `88. 88.     88.     
   YP       YP           YP      88   YD Y88888P Y88888P                                                                                                                                                                                                                                                                                                       
          \n\n""")

    output_dir = input("Silahkan ketik nama folder (kosongkan jika ingin mengunduh di folder ini): ").strip()
    output_dir = os.path.expanduser(output_dir or os.getcwd())

    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    print("\n1: Download dengan format .mp3\n2: Download dengan format .mp4\n\n")
    x = int(input("Ketik nomor pilihan format download: "))
    if x == 1:
        print("\nMasukkan link video satu per satu. Untuk mengakhiri sesi, kosongkan kolom lalu tekan tombol Enter.")
        while True:
            link = input("Video URL: ").strip()
            if not link:
                break
            download_single_mp3(link, output_dir)
    elif x == 2:
        print("\nMasukkan link video satu per satu. Untuk mengakhiri sesi, kosongkan kolom lalu tekan tomobl Enter.")
        while True:
            link = input("Video URL: ").strip()
            if not link:
                break
            download_mp4(link, output_dir)
    else: 
        print(RuntimeError)
        print("terjadi kesalahan. Silahkan coba lagi.")

if __name__ == "__main__":
    main()
