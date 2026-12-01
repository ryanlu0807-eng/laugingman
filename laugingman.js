const SQuare_COUNT =3;
const TIMER_Speed = 100;
const SPEED =2;

const firstSquare = document.querySelector("#square");

firstSquare.style.left = "225px"; //width/2 - boxwidth/2
firstSquare.style.top = "175px";

firstSquare.addEventListener("click", ()=>{
    alert("OMG YOU CLICKED ME");
});
let box= document.querySelector('#box');
for(let i =0; i<SQuare_COUNT;i++){
    let square = document.createElement('img');
    square.src="laughing_man.jpg"
    square.alt="Catch the laughing man";
    square.className = "square";
    square.style.left= "225px";
    square.style.top = "175px";
    box.appendChild(square);
}
Array.from(box.children).forEach(
    (Element) =>{
        let dx = SPEED *(Math.random()*2-1);
        let dy = SPEED *(Math.random()*2-1);
        let x = parseInt(Element.style.left);
        let y = parseInt(Element.style.top);
        setInterval(()=>{
            if(x<-0 || x>=450) {
                dx *=1;
            }
            if(y<=0 || y>= 350) {
                dy*=1;
            }
            x= x+dx;
            y= y+dy;
            Element.style.left=x+"px";
            Element.style.top = y+"px";
        },TIMER_SPEED);

        }
    );
