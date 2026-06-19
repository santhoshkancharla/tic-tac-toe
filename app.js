let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector("#resetButton");
let newButton = document.querySelector("#newButton");
let msg = document.querySelector(".msg");
let msgs = document.querySelector("#msgs");
let turn = true;
let winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
const resetGame = () => {
    turn = true;
    boxes.forEach(box => {
        box.innerText = "";
        box.disabled = false;
    });
    msg.classList.add("hide");
};

boxes.forEach(box => { 
    box.addEventListener("click", ()  =>{
        console.log("Box clicked");
        if(turn){
            box.innerText="O";
            turn = false;
        }else{
            box.innerText="X";
            turn = true;
        }
        box.disabled=true;

        checkwinner();
    });
});
const disableBoxes = () => {
    boxes.forEach(box => {
        box.disabled = true;
    });
};
const showwinner = (winner) => {
    msgs.innerText = `Winner: ${winner}`;
    msg.classList.remove("hide");
    disableBoxes();
};
 const checkwinner = () => {
    for(let pattern of winPatterns){
        let a = boxes[pattern[0]].innerText;
        let b = boxes[pattern[1]].innerText;
        let c = boxes[pattern[2]].innerText;
if(a!=""&&b!=""&&c!=""){
    if(a==b && b==c){
        console.log("Winner found!"+" "+pattern[0]);
        showwinner(a);}
    }
}
 };
 resetButton.addEventListener("click", resetGame);
newButton.addEventListener("click", resetGame);
    
        

