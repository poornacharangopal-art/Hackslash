document.getElementById("start").addEventListener("click",function(){
    document.getElementById("start").style.display="none";
    let a=10;
    let i=setInterval( function(){
    document.getElementById("wel").innerText=a;
    a--;
    if(a<0){
        document.getElementById("wel").innerText="LET'S PLAY";
        clearInterval(i);
    }
    },1000);
    setTimeout( function(){
    document.getElementById("wel").innerText="PLAYER'S-1 Turn";
    },12000);
    let game=document.createElement("div");
    game.id="game";
     for(let i=0;i<42;i++){
        let box=document.createElement("div");
        box.className="box";
        let button=document.createElement("button");
        button.className="bttn";
        button.dataset.index=i;
        box.appendChild(button);
        game.appendChild(box);
    }
    document.getElementById("container").appendChild(game);
})
setTimeout(function(){
let player1=new Array();
let player2=new Array();
let turn=0;
document.addEventListener("click",function(e){
    if(!e.target.classList.contains("bttn"))return ;
    if(e.target.disabled)return;
    let val=Number(e.target.dataset.index);
    if(turn%2==0){
        e.target.style.backgroundColor="green";
        player1.push(val);
        document.getElementById("wel").innerText = "PLAYER-2'S turn";
    }
    else{
        e.target.style.backgroundColor="red";
        player2.push(val);
        document.getElementById("wel").innerText = "PLAYER-1'S turn";
    }
    e.target.disabled=true;
    turn++;
    if(turn>=7){
        player1.sort((a,b)=>a-b);
        player2.sort((a,b)=>a-b);
        let set1=new Set(player1);
        let set2=new Set(player2);
        for(let i=0;i<player1.length;i++){
            let n=player1[i];
             let col = n % 7;
            if(col<=3&&set1.has(n+1)&&set1.has(n+2)&&set1.has(n+3)){
                alert("player1's win");
            }
            if(set1.has(n+7)&&set1.has(n+14)&&set1.has(n+21)){
                alert("player1's win");
            }
            if(col <= 3 &&set1.has(n+8)&&set1.has(n+16)&&set1.has(n+24)){
                alert("player1's win");
            }
            if(col>=3 &&set1.has(n+6) && set1.has(n+12) && set1.has(n+18)){
               alert("player1's win");
            }
        }
        for(let i=0;i<player2.length;i++){
            let n=player2[i];
            let col=n%7;
            if(col<=3&&set2.has(n+1)&&set2.has(n+2)&&set2.has(n+3)){
                alert("player2's win");
            }
            if(set2.has(n+7)&&set2.has(n+14)&&set2.has(n+21)){
                alert("player2's win");
            }
            if(col<=3&&set2.has(n+8)&&set2.has(n+16)&&set2.has(n+24)){
                alert("player2's win");
            }
            if(col>=3&&set2.has(n+6) && set2.has(n+12) && set2.has(n+18)){
              alert("player2's win");
            }

        }
    }
})
},14000);