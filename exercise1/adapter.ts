interface MediaPlayer {
  play(file: string): void;
}

class MP3Player implements MediaPlayer {
  play(file: string) { console.log("Playing MP3:", file); }
}

class AdvancedPlayer {
  playMP4(file: string) { console.log("Playing MP4:", file); }
}

class MediaAdapter implements MediaPlayer {
  private adv = new AdvancedPlayer();
  play(file: string) { this.adv.playMP4(file); }
}

const mp3: MediaPlayer = new MP3Player();
const mp4: MediaPlayer = new MediaAdapter();
mp3.play("song.mp3");
mp4.play("movie.mp4");
