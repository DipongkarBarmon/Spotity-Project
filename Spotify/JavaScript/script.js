
const SongsURL="http://127.0.0.1:5500/songs/";

async function getSong() {
    let response=await fetch(SongsURL);
    //console.log(response); 
    let data=await response.text();
    //console.log(data);
    let div=document.createElement("div");
    div.innerHTML=data;
    let as=div.getElementsByTagName("a");
    let songs=[];
    for(let idx=0;idx<as.length;idx++){
        let element=as[idx];
        if(element.href.endsWith(".mp3")){
           songs.push(element.href.split("/songs/")[1]);
        }
    }
    return songs
   // console.log(songs);
}
async function main() {
    const songs=await getSong();
    console.log(songs)
     let songUl = document.querySelector(".songlist ul");
    for (const song of songs){
       songUl.innerHTML=songUl.innerHTML+`
          <li>
            <div class="music-info">
                <div class="music">
                    <img src="image/music.svg" alt="" class="invert">
                </div>
                <div class="info">
                    <div class="songName">${song}</div>
                    <div class="Artist-name">Dipongkar</div>
                </div>
            </div>
            <div class="play1">
                <div>play now</div>
                <div class="play-image">
                    <img src="image/play-button.png" alt="" class="invert">
                </div>
            </div>
        </li>
       `
    }
    var audio = new Audio(songs[5]);
    audio.play();   
}
main()