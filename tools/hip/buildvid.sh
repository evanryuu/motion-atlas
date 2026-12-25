set -e
python audio.py
for i in 0 1 2 3 4 5 6; do echo "file 's$i.mp4'"; done > clips.txt
printf '0\n1\n2\n3\n4\n5\n6\n'|xargs -P 3 -n1 bash -c 'node encode.js "$0"| ffmpeg -hide_banner -loglevel error -y -f rawvideo -pix_fmt rgba -s:v 720x1000 -r 20 -i - -an -vcodec libx264 -threads 2 -preset veryfast -crf 19 -pix_fmt yuv420p -movflags +faststart -g 40 s"$0".mp4'
ffmpeg -loglevel error -y -f concat -safe 0 -i clips.txt -i bell.wav -c:v copy -c:a aac -b:a 96k -movflags +faststart 右髋训练跟练.mp4
for pair in 1:10 2:32 4:65 5:129; do i=${pair%:*}; ffmpeg -y -loglevel error -i s$i.mp4 -ss ${pair#*:} -i bell.wav -c:v copy -c:a aac -b:a 96k -shortest -movflags +faststart m$i.mp4; done
ls -lh *.mp4
