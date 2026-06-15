const levels = [

{
target:"tech",
text:"Зберіть лише електроніку",

items:[
{id:1,name:"Ноутбук",category:"tech"},
{id:2,name:"Яблуко",category:"food"},
{id:3,name:"Навушники",category:"tech"},
{id:4,name:"Хліб",category:"food"},
{id:5,name:"Смартфон",category:"tech"},
{id:6,name:"Сир",category:"food"}
]

},

{
target:"food",
text:"Зберіть лише їжу",

items:[
{id:1,name:"Піца",category:"food"},
{id:2,name:"Монітор",category:"tech"},
{id:3,name:"Сік",category:"food"},
{id:4,name:"Клавіатура",category:"tech"},
{id:5,name:"Бургер",category:"food"},
{id:6,name:"Телефон",category:"tech"}
]

},

{
target:"clothes",
text:"Зберіть лише одяг",

items:[
{id:1,name:"Куртка",category:"clothes"},
{id:2,name:"Футболка",category:"clothes"},
{id:3,name:"Телевізор",category:"tech"},
{id:4,name:"Кросівки",category:"clothes"},
{id:5,name:"Банан",category:"food"},
{id:6,name:"Штани",category:"clothes"}
]

}

];

let level = 0;
let score = 0;

function render() {

$("#items").empty();

$("#task")
.text(
levels[level].text
);

$("#basket")
.find(".item")
.remove();

levels[level]
.items
.forEach(item=>{

$("#items")
.append(`

<div
class="item"
draggable="true"
data-category="${item.category}">

${item.name}

</div>

`);

});

}

render();

$(document).on(
"dragstart",
".item",
function(e){

e.originalEvent
.dataTransfer
.setData(
"element",
$(this).text()
);

}
);

$("#basket").on(
"dragover",
function(e){

e.preventDefault();

}
);

$("#basket").on(
"drop",
function(e){

e.preventDefault();

const name =
e.originalEvent
.dataTransfer
.getData(
"element"
);

const item =
$(".item")
.filter(function(){

return $(this)
.text()
===name;

});

$("#basket")
.append(
item
);

}
);

$("#check").on(
"click",
function(){

let ok = true;

$("#basket .item")
.each(function(){

if(
$(this)
.data(
"category"
)
!==levels[level]
.target
){

ok = false;

}

});

if(
$("#basket .item")
.length===0
){

alert(
"Кошик порожній"
);

return;

}

if(
ok
){

score++;

$("#score")
.text(
score
);

level++;

if(
level<
levels.length
){

$("#level")
.text(
level+1
);

render();

alert(
"Правильно!"
);

}

else{

alert(
`Гру завершено

Результат:
${score}`
);

}

}

else{

alert(
"Є неправильні товари"
);

}

}
);

$("#restart").on(
"click",
function(){

score=0;

level=0;

$("#score")
.text(0);

$("#level")
.text(1);

render();

}
);